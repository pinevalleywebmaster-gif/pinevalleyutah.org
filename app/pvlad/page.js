import { ContactList } from "../../components/contact-list";
import { CommunityPage } from "../../components/community-page";
import Link from "next/link";
import { DocumentSection } from "../../components/document-section";
import { topicFolders } from "../../data/documents";
import { getDocuments, groupDocumentsByDriveFolder } from "../../lib/documents";
import { communityBuckets, fraudReportUrl } from "../site-content";

export const metadata = {
  title: "Pine Valley Local Administration District",
  description: "PVLAD’s mission, board contacts, meeting information, and public documents.",
};

const page = communityBuckets.find((item) => item.slug === "pvlad");

const contacts = [
  { label: "Frank Davie, Chair", phone: "435-668-9279", email: "frankernstdavie@gmail.com" },
  { label: "Tom Nielsen, Vice Chair", phone: "760-415-2063", email: "tom.nielsen@pinevalleyutah.org" },
  { label: "Emily Neilson", phone: "702-249-1726", email: "emily.neilson@pinevalleyutah.org" },
  { label: "Cortney Snow", phone: "435-862-8237", email: "cortney.snow@pinevalleyutah.org" },
  { label: "Brad Esposito", phone: "702-830-2662", email: "brad.esposito@pinevalleyutah.org" },
  { label: "Treasurer: Teri Forbes", phone: "435-231-4820", email: "teri.forbes@pinevalleyutah.org" },
  { label: "Clerk: Rick Peetz", phone: "702-748-6058", email: "rick.peetz@pinevalleyutah.org" },
];

export default function PvladPage() {
  const documents = groupDocumentsByDriveFolder(getDocuments(topicFolders.pvlad));

  return (
    <CommunityPage page={page} destinations={communityBuckets}>
      <section className="detail-section">
        <h2>About PVLAD</h2>
        <p>The Pine Valley Local Administration District is a five-person board established by Washington County in 2008. Its mission is:</p>
        <blockquote>To enhance the “sense of place” in the Pine Valley community by interfacing with other government agencies to improve public safety, ensure an effective volunteer Community Watch program, and monitor implementation of the Pine Valley Overlay Zone.</blockquote>
        <p>To improve public safety, the board purchased and maintains four electronic speed signs and contracts with the Washington County Sheriff’s Office for additional patrols during summer holiday weekends. Learn more about <Link href="/community-watch/">Community Watch</Link> and the <Link href="/overlay-zone/">Overlay Zone</Link>.</p>
      </section>
      <section className="detail-section">
        <h2>Meetings and public participation</h2>
        <p>The board meets on the second Wednesday of each month at 6:00 pm at the Fire Station, 680 East Main Street, Pine Valley. Public participation is encouraged in person or electronically.</p>
      </section>
      <section className="detail-section">
        <h2>Board and district contacts</h2>
        <ContactList contacts={contacts} />
        <p>All PVLAD board members are appointed by the Washington County Commission for four-year terms. Members must be U.S. citizens and registered voters whose primary residence is within the Pine Valley boundaries. Board members are not compensated. For information about serving, contact the <a href="tel:+14353017000">Washington County Commission at 435-301-7000</a>.</p>
      </section>
      <section className="detail-section">
        <h2>District records and reporting</h2>
        <p>The district is funded by an annual fee of $20 for residential homes and commercial businesses; vacant properties are not charged.</p>
        <p>Browse PVLAD agendas, minutes, policies, and procedures in the public documents below. <a href={fraudReportUrl}>Report fraud, waste, or abuse to Washington County</a>.</p>
      </section>
      <DocumentSection title="PVLAD documents" documents={documents} />
    </CommunityPage>
  );
}
