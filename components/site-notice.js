// Set this to null to hide the banner, or replace the text for a new notice.
const siteNotice = "There may have been some confusion about tomorrow night‘s Pine Valley Special Service District meeting. To clarify, it will begin at 7 PM.";

export function SiteNotice() {
  if (!siteNotice) return null;

  return (
    <aside className="site-notice" aria-label="Site notice">
      <p className="content-width">{siteNotice}</p>
    </aside>
  );
}
