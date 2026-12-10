"""Export files from a shared Google Drive folder tree into public/documents."""

from __future__ import annotations

import io
import json
import os
import re
import sys
import shutil
import subprocess
import tempfile
import time
from urllib.parse import quote
from pathlib import Path

ROOT_FOLDER_ID = os.environ.get("GOOGLE_DRIVE_FOLDER_ID", "13cYAubJBTUmxaBG4ED8RuQMQvNW9cBHF")
OUTPUT_ROOT = Path("public/documents")
HERITAGE_ARCHIVE = Path("archive/pvhac-documents")
SCOPES = ["https://www.googleapis.com/auth/drive.readonly"]
GOOGLE_EXPORTS = {
    "application/vnd.google-apps.document": ("application/pdf", ".pdf"),
    "application/vnd.google-apps.spreadsheet": ("application/pdf", ".pdf"),
    "application/vnd.google-apps.presentation": ("application/pdf", ".pdf"),
    "application/vnd.google-apps.drawing": ("application/pdf", ".pdf"),
}
FOLDER_MIME = "application/vnd.google-apps.folder"
WORD_MIMES = {
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.template",
    "application/vnd.ms-word.document.macroEnabled.12",
}
IMAGE_MIMES = {"image/jpeg", "image/png", "image/gif", "image/tiff", "image/bmp", "image/webp"}
DOWNLOAD_RETRIES = 5


def load_local_env():
    """Load simple KEY=value entries from the repo-root .env without overriding shell env."""
    env_file = Path(".env")
    if not env_file.is_file():
        return
    for line in env_file.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        key = key.strip()
        value = value.strip()
        if len(value) >= 2 and value[0] == value[-1] and value[0] in ("\"", "'"):
            value = value[1:-1]
        if key:
            os.environ.setdefault(key, value)


def safe_name(name: str) -> str:
    """Keep human-readable names while excluding path separators and unsafe characters."""
    name = re.sub(r"[<>:\"/\\|?*\x00-\x1f]", "-", name).strip(" .")
    return name or "untitled"


def make_service():
    from google.oauth2 import service_account
    from googleapiclient.discovery import build

    credentials_file = os.environ.get("GOOGLE_SERVICE_ACCOUNT_FILE")
    raw_credentials = os.environ.get("GOOGLE_SERVICE_ACCOUNT_JSON")
    if credentials_file:
        credentials_path = Path(credentials_file).expanduser()
        if not credentials_path.is_absolute():
            credentials_path = Path.cwd() / credentials_path
        credentials = service_account.Credentials.from_service_account_file(
            credentials_path, scopes=SCOPES
        )
    elif raw_credentials:
        credentials = service_account.Credentials.from_service_account_info(json.loads(raw_credentials), scopes=SCOPES)
    else:
        raise RuntimeError(
            "Set GOOGLE_SERVICE_ACCOUNT_FILE in .env for local runs or configure "
            "the GOOGLE_SERVICE_ACCOUNT_JSON GitHub Actions secret."
        )
    return build("drive", "v3", credentials=credentials, cache_discovery=False)


def list_children(service, folder_id: str):
    page_token = None
    while True:
        response = service.files().list(
            q=f"'{folder_id}' in parents and trashed = false",
            pageSize=1000,
            pageToken=page_token,
            orderBy="name",
            fields="nextPageToken, files(id,name,mimeType,modifiedTime,createdTime,webViewLink)",
            supportsAllDrives=True,
            includeItemsFromAllDrives=True,
        ).execute()
        yield from response.get("files", [])
        page_token = response.get("nextPageToken")
        if not page_token:
            break


def download_file(service, file_id: str, destination: Path, mime_type: str):
    from googleapiclient.http import MediaIoBaseDownload
    from googleapiclient.errors import HttpError

    if mime_type in GOOGLE_EXPORTS:
        export_mime, extension = GOOGLE_EXPORTS[mime_type]
        request = service.files().export_media(fileId=file_id, mimeType=export_mime)
        destination = destination.with_suffix(extension)
    else:
        request = service.files().get_media(fileId=file_id, supportsAllDrives=True)

    destination.parent.mkdir(parents=True, exist_ok=True)
    for attempt in range(DOWNLOAD_RETRIES):
        try:
            with io.FileIO(destination, "wb") as buffer:
                downloader = MediaIoBaseDownload(buffer, request)
                done = False
                while not done:
                    _, done = downloader.next_chunk()
            return
        except HttpError as error:
            status = getattr(error.resp, "status", None)
            if status not in (408, 429, 500, 502, 503, 504) or attempt == DOWNLOAD_RETRIES - 1:
                destination.unlink(missing_ok=True)
                raise
            destination.unlink(missing_ok=True)
            delay = min(2 ** attempt, 16)
            print(
                f"Transient Google Drive HTTP {status} downloading {file_id}; "
                f"retrying in {delay}s ({attempt + 1}/{DOWNLOAD_RETRIES - 1})",
                file=sys.stderr,
            )
            time.sleep(delay)


def convert_office_file(source: Path, destination: Path):
    """Convert a downloaded Office document with headless LibreOffice."""
    destination.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="libreoffice-profile-") as temporary_profile:
        profile = Path(temporary_profile)
        try:
            subprocess.run(
                ["libreoffice", f"-env:UserInstallation={profile.as_uri()}", "--headless", "--convert-to", "pdf", "--outdir", str(destination.parent), str(source)],
                check=True,
                capture_output=True,
                text=True,
            )
        except (OSError, subprocess.CalledProcessError) as error:
            raise RuntimeError(f"Could not convert Office document {source.name} to PDF: {error}") from error
    generated = destination.parent / f"{source.stem}.pdf"
    if not generated.exists():
        raise RuntimeError(f"LibreOffice did not create the expected PDF for {source.name}")
    if generated != destination:
        generated.replace(destination)


def convert_image_file(source: Path, destination: Path):
    """Convert an image into a one-page PDF using Pillow."""
    from PIL import Image

    destination.parent.mkdir(parents=True, exist_ok=True)
    with Image.open(source) as image:
        if image.mode not in ("RGB", "L"):
            image = image.convert("RGB")
        image.save(destination, "PDF", resolution=150.0)


def walk(service, output_root: Path, folder_id: str, relative_dir: Path, seen_paths: set[Path], manifest: list[dict], event_added_time: str | None = None):
    children = list(list_children(service, folder_id))
    if relative_dir.name.casefold() == "photos" or (relative_dir.name.casefold() == "flyers" and not children):
        (output_root / relative_dir / ".gitkeep").parent.mkdir(parents=True, exist_ok=True)
        (output_root / relative_dir / ".gitkeep").touch()

    for item in children:
        name = safe_name(item["name"])
        if item["mimeType"] == FOLDER_MIME:
            child_dir = relative_dir / name
            (output_root / child_dir).mkdir(parents=True, exist_ok=True)
            child_event_added_time = item.get("createdTime") if relative_dir.name.casefold() == "community events" else event_added_time
            walk(service, output_root, item["id"], child_dir, seen_paths, manifest, child_event_added_time)
            continue

        mime_type = item["mimeType"]
        supported_upload = mime_type in WORD_MIMES or mime_type in IMAGE_MIMES
        if mime_type not in GOOGLE_EXPORTS and mime_type != "application/pdf" and not supported_upload:
            print(f"Skipping unsupported file: {item['name']} ({mime_type})")
            continue

        in_event_photos = "community events" in {part.casefold() for part in relative_dir.parts} and "photos" in {part.casefold() for part in relative_dir.parts}
        keep_photo_image = in_event_photos and mime_type in IMAGE_MIMES
        output_name = safe_name(Path(name).name) if keep_photo_image else f"{safe_name(Path(name).stem)}.pdf"
        output = output_root / relative_dir / output_name
        if output in seen_paths:
            output = output.with_name(f"{output.stem} [{safe_name(item['id'])}]{output.suffix}")
            if output in seen_paths:
                raise RuntimeError(f"Drive file ID collision at output path: {output}")
        seen_paths.add(output)
        if keep_photo_image:
            download_file(service, item["id"], output, mime_type)
        elif mime_type in WORD_MIMES or mime_type in IMAGE_MIMES:
            temporary_source = output.with_name(f"{output.stem}{Path(name).suffix}")
            download_file(service, item["id"], temporary_source, mime_type)
            try:
                if mime_type in WORD_MIMES:
                    convert_office_file(temporary_source, output)
                else:
                    convert_image_file(temporary_source, output)
            finally:
                temporary_source.unlink(missing_ok=True)
        else:
            download_file(service, item["id"], output, mime_type)
        print(f"Exported {item['name']} -> {output}")
        manifest.append({
            "title": Path(output.name).stem.replace("-", " ").replace("_", " "),
            "relativePath": output.relative_to(output_root).as_posix(),
            "href": "/documents/" + "/".join(quote(part) for part in output.relative_to(output_root).parts),
            "sourceId": item["id"],
            "sourceName": item["name"],
            "sourcePath": (relative_dir / name).as_posix(),
            **({"eventAddedTime": event_added_time} if event_added_time else {}),
            **({"type": "image"} if keep_photo_image else {}),
        })


def generate_community_flyer_previews(output_root: Path):
    """Render the first page of each event flyer PDF beside the original PDF."""
    events_root = output_root / "Community Events"
    if not events_root.is_dir():
        return
    for source in events_root.glob("*/Flyers/**/*.pdf"):
        output_prefix = source.with_suffix("")
        try:
            subprocess.run(
                ["pdftoppm", "-f", "1", "-singlefile", "-png", "-r", "120", str(source), str(output_prefix)],
                check=True,
                capture_output=True,
                text=True,
            )
        except (OSError, subprocess.CalledProcessError) as error:
            raise RuntimeError(f"Could not render flyer preview for {source.name}: {error}") from error


def main():
    service = make_service()
    OUTPUT_ROOT.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="drive-pdfs-") as temporary_dir:
        staged_root = Path(temporary_dir) / "documents"
        staged_root.mkdir()
        seen_paths: set[Path] = set()
        manifest: list[dict] = []
        walk(service, staged_root, ROOT_FOLDER_ID, Path(), seen_paths, manifest)
        for folder in ("Pine Valley Heritage Center", "PVHAC Meeting Minutes"):
            for archived_pdf in (HERITAGE_ARCHIVE / folder).rglob("*.pdf"):
                destination = staged_root / archived_pdf.relative_to(HERITAGE_ARCHIVE)
                if not destination.exists():
                    destination.parent.mkdir(parents=True, exist_ok=True)
                    shutil.copy2(archived_pdf, destination)
        generate_community_flyer_previews(staged_root)
        (staged_root / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
        (staged_root / "README.md").write_text(
            "PDF exports from the public Google Drive document repository. Folder structure mirrors Google Drive.\n",
            encoding="utf-8",
        )
        if OUTPUT_ROOT.exists():
            shutil.rmtree(OUTPUT_ROOT)
        shutil.copytree(staged_root, OUTPUT_ROOT)


if __name__ == "__main__":
    try:
        load_local_env()
        ROOT_FOLDER_ID = os.environ.get("GOOGLE_DRIVE_FOLDER_ID", ROOT_FOLDER_ID)
        main()
    except Exception as error:
        print(f"Drive PDF export failed: {error}", file=sys.stderr)
        raise
