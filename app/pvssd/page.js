import { ContactList } from "../../components/contact-list";
import Link from "next/link";
import { DocumentSection } from "../../components/document-section";
import { PageIntro } from "../../components/page-intro";
import { fraudReportUrl } from "../site-content";
import { topicFolders } from "../../data/documents";
import { getDocuments, groupDocumentsByDriveFolder } from "../../lib/documents";

export const metadata = { title: "Pine Valley Special Service District" };

const treasurer = { name: "Teri Forbes", phone: "435-231-4820", email: "teri.forbes@pinevalleyutah.org" };
const contacts = [
  { label: "Robert Dalley, Chair", phone: "801-231-5321", email: "bob.dalley@pinevalleyutah.org" },
  { label: "Emily Neilson, Vice Chair", phone: "702-249-1726", email: "emily.neilson@pinevalleyutah.org" },
  { label: "Allen Cannon", phone: "949-322-9558", email: "allen.cannon@pinevalleyutah.org" },
  { label: "Steve Shakespeare", phone: "435-680-5800", email: "steve.shakespeare@pinevalleyutah.org" },
  { label: "Mark Owens", phone: "435-703-5363", email: "mark.owens@pinevalleyutah.org" },
  { ...treasurer, label: `Treasurer: ${treasurer.name}` },
  { label: "Clerk: Rick Peetz", phone: "702-748-6058", email: "rick.peetz@pinevalleyutah.org" },
  { label: "Fire Chief: Robert Hardy", phone: "435-632-6764", email: "robert.hardy@pinevalleyutah.org" },
];

function PublicMeetings() {
  return (
    <section id="meetings" className="updates-panel">
      <div>
        <p className="eyebrow">Take part</p>
        <h2>Public meetings</h2>
      </div>
      <div>
        <p>PVSSD meetings are held on the second Wednesday of each month at 7:00 pm, or immediately following the PVLAD meeting that begins at 6:00 pm. Meetings are held at the Pine Valley Fire Station, 680 East Main Street. The public is welcome in person or electronically.</p>
        <p>PVSSD meetings are open to the public. Please feel free to attend and share your thoughts on the subjects under discussion.</p>
      </div>
    </section>
  );
}

function DistrictHelp() {
  return (
    <section className="help-panel">
      <div>
        <h2>Fees &amp; annual assessments</h2>
        <p>
          Contact the district treasurer for current impact fee, annual
          assessment, and payment instructions.
        </p>
        <a href={`mailto:${treasurer.email}`}>
          Contact {treasurer.name}, Treasurer →
        </a>
      </div>
      <div>
        <h3>Looking for PVLAD?</h3>
        <p>
          The Local Administration District has its own page for contacts and
          meeting inquiries.
        </p>
        <Link href="/pvlad/">Visit the Local Administration District →</Link>
      </div>
    </section>
  );
}

export default function PvssdPage() {
  const documents = groupDocumentsByDriveFolder(getDocuments(topicFolders.pvssd));

  return (
    <>
      <PageIntro
        eyebrow="PVSSD"
        title="Pine Valley Special Service District"
        description="The PVSSD oversees the Pine Valley Fire Department."
      >
        <Link href="/#community">← Community services</Link>
      </PageIntro>
      <section className="detail-section">
        <h2>About the district</h2>
        <p>The Pine Valley Public Service District (PVSSD) is a five-person board established by Washington County to oversee the Pine Valley Fire Department. Its mission is:</p>
        <blockquote>To equip and train a volunteer fire and rescue organization in a fiscally responsible way, enabling the organization to provide safe, prompt, effective fire suppression; emergency medical services; and proactive prevention education to residents and visitors in the Pine Valley community.</blockquote>
        <p>The Fire Department’s mission statement is:</p>
        <blockquote>
          We proudly serve the changing needs of our community by providing emergency medical response, structure, and wildland safety, and support these services with:
          <ul>
            <li>Professionalism</li>
            <li>Enthusiasm</li>
            <li>Organizational integrity</li>
            <li>Pride</li>
            <li>Leadership effectiveness</li>
          </ul>
          Our people pledge a commitment to protecting lives, property, and the environment with compassion, vigilance, and dedication to excellence.
        </blockquote>
        <p>Department volunteers contributed nearly 4,000 hours of service in 2025.</p>
        <p><Link href="/fire-department/">Learn more about the Pine Valley Fire Department →</Link></p>
      </section>
      <PublicMeetings />
      <section className="detail-section">
        <h2>Current board and district contacts</h2>
        <ContactList contacts={contacts} />
        <p>PVSSD board members are appointed by the Washington County Commission for four-year terms. Members must be U.S. citizens and registered voters whose primary residence is within the Pine Valley boundaries. Board members are not compensated. For information about serving, contact the <a href="tel:+14353017000">Washington County Commission at 435-301-7000</a>.</p>
      </section>
      <section className="detail-section">
        <h2>Fire Department funding</h2>
        <p>The Fire Department is funded through annual assessment fees and one-time impact fees.</p>
        <p><a href={fraudReportUrl}>Report fraud, waste, or abuse to Washington County</a>.</p>
        <h3>Annual assessment fee</h3>
        <ul>
          <li>Residential homes: $250 per year</li>
          <li>Vacant lots: $100 per year</li>
          <li>Commercial buildings and short-term rentals: $475 per year</li>
        </ul>
        <h3>One-time impact fee</h3>
        <p>A one-time impact fee applies to new construction, additions, and outbuildings larger than 200 square feet. Square footage is calculated from the home, garage, connected covered patios, and outbuildings. These funds can only be used for Pine Valley Fire Department capital expenses.</p>
        <ul>
          <li>New homes up to 2,500 square feet: $2,500</li>
          <li>New homes larger than 2,500 square feet: $1 per square foot</li>
          <li>Additions and outbuildings over 200 square feet: $1 per square foot</li>
        </ul>
      </section>
      <DocumentSection title="PVSSD public documents" documents={documents}>
        <p>Browse district records, agendas, minutes, policies, and budget materials. The Fire Department budget is considered during public hearings in November and December.</p>
      </DocumentSection>
      <DistrictHelp />
    </>
  );
}
