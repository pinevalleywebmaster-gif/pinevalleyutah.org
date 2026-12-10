import fs from "node:fs";
import path from "node:path";
import { topicFolders } from "../data/documents.js";

const documentsRoot = path.join(process.cwd(), "public", "documents");
const manifestPath = path.join(documentsRoot, "manifest.json");
const displayTitleOverrides = {
  "halloween-trunk-or-treat": "Halloween Trunk or Treat",
  "pine-valley-gardening-club-october": "Pine Valley Gardening Club · October",
};

function readManifest() {
  if (!fs.existsSync(manifestPath)) return [];
  try {
    const documents = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
    return Array.isArray(documents) ? documents.map((document) => {
      const stem = path.basename(document.relativePath ?? "", ".pdf").toLocaleLowerCase();
      return { ...document, title: displayTitleOverrides[stem] ?? document.title };
    }) : [];
  } catch {
    return [];
  }
}

function readPdfFiles(directory, relativeDirectory = "") {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const relativePath = path.posix.join(relativeDirectory, entry.name);
    const absolutePath = path.join(directory, entry.name);
    if (entry.isDirectory()) return readPdfFiles(absolutePath, relativePath);
    if (!entry.isFile() || path.extname(entry.name).toLowerCase() !== ".pdf") return [];
    const stem = path.basename(entry.name, ".pdf");
    return [{
      title: displayTitleOverrides[stem.toLocaleLowerCase()] ?? stem.replace(/[-_]+/g, " "),
      relativePath,
      sourcePath: relativePath,
      href: `/documents/${relativePath.split(/[\\/]/).map(encodeURIComponent).join("/")}`,
    }];
  });
}

function allSourceDocuments() {
  const manifest = new Map(readManifest().map((document) => [document.relativePath, document]));
  return readPdfFiles(documentsRoot).map((document) => ({
    ...manifest.get(document.relativePath),
    ...document,
    title: manifest.get(document.relativePath)?.title ?? document.title,
  }));
}

function matchesFolders(document, folders) {
  const segments = document.relativePath.toLowerCase().split("/");
  return folders.some((folder) => segments.some((segment) => segment.includes(folder.toLowerCase())));
}

export function getDocuments(folders) {
  return getAllDocuments().filter((document) => matchesFolders(document, folders));
}

export function getOtherDocuments(eventFlyers) {
  const assignedHrefs = new Set(eventFlyers.map((document) => document.href));
  const assignedFolders = Object.values(topicFolders).flat();
  return getAllDocuments().filter((document) =>
    !assignedHrefs.has(document.href) && !matchesFolders(document, assignedFolders));
}

export function getAllDocuments() {
  return allSourceDocuments().sort((a, b) => (a.relativePath ?? "").localeCompare(b.relativePath ?? ""));
}

export function groupDocumentsByDriveFolder(documents) {
  const displayPath = (value) => value?.split("/")
    .map((segment) => segment
      .replace(/Other Public Documents/gi, "Additional records"))
    .join(" / ");

  return documents.map((document) => ({
    ...document,
    folderTitle: displayPath(document.relativePath.split("/").slice(0, -1).join("/")) ?? ""
  }));
}

export function mergeDocuments(...groups) {
  const merged = new Map();
  for (const document of groups.flat()) {
    const existing = merged.get(document.href);
    merged.set(document.href, existing ? { ...existing, ...document } : document);
  }
  return [...merged.values()];
}
