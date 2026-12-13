import "./globals.css";
import Link from "next/link";
import { HomeOnly } from "../components/home-only";
import { PrimaryNavigation } from "../components/primary-navigation";
import { navigation, resourceLinks, webmasterEmail } from "./site-content";

// Set to a message to display a site-wide notice.
const siteNotice = null;

export const metadata = {
  title: {
    default: "Pine Valley Utah",
    template: "%s | Pine Valley Utah",
  },
  description: "Official community information and public resources for Pine Valley, Utah.",
};

function AnnouncementBar() {
  return (
    <div className="announcement">
      <div className="content-width">
        <span>PVLAD: second Wednesday at 6:00 pm · PVSSD: second Wednesday at 7:00 pm</span>
        <Link href="/pvssd/#meetings">Meeting details →</Link>
      </div>
    </div>
  );
}

function SiteHeader() {
  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">Skip to content</a>
      {siteNotice && (
        <aside className="site-notice" aria-label="Site notice">
          <p className="content-width">{siteNotice}</p>
        </aside>
      )}
      <HomeOnly>
        <AnnouncementBar />
      </HomeOnly>
      <div className="brand-wrap">
        <Link className="brand" href="/">Pine Valley Utah</Link>
        <HomeOnly><p>Community information and public resources</p></HomeOnly>
      </div>
      <PrimaryNavigation links={navigation} />
    </header>
  );
}

function FooterResources() {
  return (
    <div>
      <strong>Community resources</strong>
      <ul>
        {resourceLinks.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FooterContact() {
  return (
    <div>
      <strong>Contact</strong>
      <p>
        <a href={`mailto:${webmasterEmail}`}>
          Website questions &amp; suggestions
        </a>
      </p>
      <a href="/pvssd/">District contacts →</a>
    </div>
  );
}

function SiteFooter() {
  return (
    <footer>
      <div className="content-width">
        <div className="footer-grid">
          <div>
            <strong className="footer-brand">Pine Valley Utah</strong>
          </div>
          <FooterResources />
          <FooterContact />
        </div>
        <p>
          All trademarks and copyrights are held by their respective owners.
          Materials not otherwise credited are public domain or © 2000–2026,
          PVSSD Board of Trustees.
        </p>
      </div>
    </footer>
  );
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main id="main-content" className="content-width">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
