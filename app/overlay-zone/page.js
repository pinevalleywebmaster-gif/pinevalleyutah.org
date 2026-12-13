import { CommunityPage } from "../../components/community-page";
import { DocumentSection } from "../../components/document-section";
import { topicFolders } from "../../data/documents";
import { getDocuments, groupDocumentsByDriveFolder } from "../../lib/documents";
import { communityBuckets } from "../site-content";

export const metadata = {
  title: "Pine Valley Overlay Zone",
  description: "How the Pine Valley Overlay Zone protects the valley’s rural, historical, and mountain village character.",
};

const page = communityBuckets.find((item) => item.slug === "overlay-zone");

const applicantResourcesUrl = "https://drive.google.com/drive/u/0/folders/170MXN4YzhWN2e4QS-kPnzq7dY_UMtVkb?ths=true";

export default function OverlayZonePage() {
  const documents = getDocuments(topicFolders["overlay-zone"]);
  const ordinance = documents.find((document) =>
    document.relativePath.split("/").at(-1) === "Final Overlay Ordinance July 2022.pdf");

  return (
    <CommunityPage page={page} destinations={communityBuckets}>
      <section className="detail-section">
        <h2>About the Overlay Zone</h2>
        <p>The Pine Valley Overlay Zone was adopted on July 19, 2022. It was the first overlay zone approved in Washington County and was developed by Pine Valley property owners over nearly two years. The process began with a <a href="https://drive.google.com/file/d/1csIPECnuOx3WfKY3EQuOG1rBZ9NX4VvL/view">community survey</a> to identify the characteristics that define Pine Valley’s “sense of place” and should be preserved as the town grew. Community meetings followed, and drafts were shared with the community and county staff for review and input.</p>
        <p>The goal of the Pine Valley Overlay Zone is “to guide future development in a way that maintains the rural, historical and mountain village characteristics of Pine Valley and to preserve the open meadows, agricultural lands and scenic vistas.”</p>
      </section>
      <section className="detail-section">
        <h2>Review process and meetings</h2>
        <p>The Pine Valley Local Administrative District (PVLAD) serves as the Overlay Zone review and recommendation committee. Applications submitted to the Washington County Community Development Department that are governed by the Overlay Zone are referred to the PVLAD board first. The board reviews each application and provides a recommendation to the county.</p>
        <p>PVLAD meets on the second Wednesday of each month at 6:00 pm at the Pine Valley Fire Station, 680 East Main Street, Pine Valley, Utah. In-person attendance is encouraged. If needed, participants may join by phone or Zoom.</p>
        <p>To be placed on the agenda, contact Teri Forbes (Treasurer) at <a href="mailto:tforbesgroup@hotmail.com">tforbesgroup@hotmail.com</a> or 435-231-4820, or Frank Davie (Chair) at <a href="mailto:frankernstdavie@gmail.com">frankernstdavie@gmail.com</a> or 435-668-9279.</p>
      </section>
      <section className="detail-section">
        <h2>Applicant materials and resources</h2>
        <p>Applicants must complete a <a href={applicantResourcesUrl}>Project Information Sheet</a> and a site plan at least 48 hours before the public meeting. In-person attendance is encouraged so questions can be answered; phone or Zoom attendance is also available if needed.</p>
        <p><a href={applicantResourcesUrl}>View the Pine Valley Overlay Zone section of Washington County code</a>.</p>
        <p>New homes and additions also pay a one-time impact fee to the Pine Valley Fire Department. <a href={applicantResourcesUrl}>Find impact fee information and resources</a>. New residents may also find general information in the same resource folder.</p>
        {ordinance && <p><a href={ordinance.href}>Download the adopted Overlay Zone ordinance (PDF)</a></p>}
      </section>
      <DocumentSection title="Overlay Zone documents" documents={groupDocumentsByDriveFolder(documents)} />
    </CommunityPage>
  );
}
