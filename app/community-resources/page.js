import { CommunityPage } from "../../components/community-page";
import { DocumentSection } from "../../components/document-section";
import { ResourceList } from "../../components/resource-list";
import { getCommunityEvents } from "../../lib/community-events";
import { getOtherDocuments, groupDocumentsByDriveFolder } from "../../lib/documents";
import { communityBuckets, resourceLinks } from "../site-content";

export const metadata = {
  title: "Community Resources",
  description: "Helpful links for Pine Valley history, recreation, and local water data.",
};

const page = communityBuckets.find((item) => item.slug === "community-resources");

const campgroundUrl = "https://www.recreation.gov/camping/campgrounds/232244";

export default function CommunityResourcesPage() {
  const flyers = getCommunityEvents().flatMap((event) => event.flyers);
  const documents = groupDocumentsByDriveFolder(getOtherDocuments(flyers));

  return (
    <CommunityPage page={page} destinations={communityBuckets}>
      <section className="detail-section">
        <h2>Useful links</h2>
        <ResourceList resources={resourceLinks} className="resource-grid" />
        <div className="recreation-promo">
          <a
            className="recreation-banner-link"
            href={campgroundUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Open Pine Valley Campground on Recreation.gov"
          >
            <img
              src="/assets/recreation-gov-banner.png"
              alt="Recreation.gov"
              loading="lazy"
            />
          </a>
          <a
            className="recreation-promo-text"
            href={campgroundUrl}
            target="_blank"
            rel="noreferrer"
          >
            Pine Valley campground on Recreation.gov <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
      <DocumentSection id="other-documents" title="Other Documents" documents={documents} />
    </CommunityPage>
  );
}
