// Set this to null to hide the banner, or replace the text for a new notice.
const siteNotice = null;

export function SiteNotice() {
  if (!siteNotice) return null;

  return (
    <aside className="site-notice" aria-label="Site notice">
      <p className="content-width">{siteNotice}</p>
    </aside>
  );
}
