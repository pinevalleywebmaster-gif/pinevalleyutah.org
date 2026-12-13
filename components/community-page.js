import Link from "next/link";
import { PageIntro } from "./page-intro";

function CommunityNavigation({ currentBucket, destinations }) {
  return (
    <aside className="page-menu" aria-label="Community services">
      <p className="eyebrow">Explore Pine Valley</p>
      {destinations.map((bucket) => (
        <Link
          key={bucket.slug}
          href={`/${bucket.slug}/`}
          aria-current={bucket.slug === currentBucket ? "page" : undefined}
        >
          {bucket.title}
        </Link>
      ))}
    </aside>
  );
}

export function CommunityPage({ page, destinations, children }) {
  return (
    <>
      <PageIntro eyebrow={page.category} title={page.title} description={page.description}>
        <Link href="/#community">← Community services</Link>
      </PageIntro>
      <div className="detail-layout">
        <CommunityNavigation currentBucket={page.slug} destinations={destinations} />
        <div>{children}</div>
      </div>
    </>
  );
}
