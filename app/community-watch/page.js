import { CommunityPage } from "../../components/community-page";
import { topicFolders } from "../../data/documents";
import { getDocuments } from "../../lib/documents";
import { communityBuckets } from "../site-content";

export const metadata = {
  title: "Community Watch",
  description: "Program information, community updates, and meeting notices.",
};

const page = communityBuckets.find((item) => item.slug === "community-watch");

export default function CommunityWatchPage() {
  const policy = getDocuments(topicFolders.pvlad)
    .find((document) => document.relativePath.endsWith("/Community Watch - Public.pdf"));
  return (
    <CommunityPage page={page} destinations={communityBuckets}>
      <section className="detail-section">
        <h2>What is Community Watch?</h2>
        <p>Programs similar to Community Watch have been around for many years. It is a program that enlists community members to work with local law enforcement to reduce crime. Residents protect their neighborhood by observing and reporting suspicious or unusual activities.</p>
      </section>
      <section className="detail-section">
        <h2>Benefits of Community Watch</h2>
        <p>Many communities with active programs have experienced substantial decreases in burglary and vandalism. Neighborhood Watch also:</p>
        <ul>
          <li>Creates greater awareness of crime</li>
          <li>Increases reporting of crime and suspicious activities</li>
          <li>Serves as a warning to criminals</li>
          <li>Promotes neighborliness</li>
          <li>Provides residents with information about crime patterns and trends</li>
          <li>Helps increase arrests and convictions by making eyewitnesses available</li>
        </ul>
      </section>
      <section className="detail-section">
        <h2>Neighborhood blocks</h2>
        <p>Pine Valley is divided into four blocks, each with block captains who are a first contact in their area when there is a problem or emergency.</p>
        <ul>
          <li>Block 1: Tom Nielsen, 760-415-2063; Bob Bailey, 435-599-2360 (<a href="https://drive.google.com/file/d/1gWKAAPPIv6NkUdxoBHF3x92KlxjWzhHD/view?usp=sharing">Block 1 map</a>)</li>
          <li>Block 2: Brad Esposito, 702-830-2662; Mike Stucki, 435-668-5453 (<a href="https://drive.google.com/file/d/1ccRE4Z3u-HnZfgxqNiPLoqp_LVyPt_f0/view?usp=sharing">Block 2 map</a>)</li>
          <li>Block 3: Earl Snow, 435-862-7161; Allen Cannon, 949-322-9558 (<a href="https://drive.google.com/file/d/1sefxe_MduYOYXUhizbLQoWLckjDfdWOO/view?usp=sharing">Block 3 map</a>)</li>
          <li>Block 4: Layne Christensen, 435-669-4423; Scott Cragun, 435-619-0960 (<a href="https://drive.google.com/file/d/1XdZ9sgkixcsAgOFWXtqsJnzXfDPbSyzH/view?usp=sharing">Block 4 map</a>)</li>
        </ul>
        <p>Community Watch director: Gene Phillips, <a href="tel:+17023758005">702-375-8005</a>.</p>
        <p><a href="https://drive.google.com/file/d/1EWmLpL7hM-eA2wy-Z0-LZadPhzdvZ5XM/view?usp=sharing">View the Pine Valley block areas map</a></p>
      </section>
      <section className="detail-section">
        <h2>Sign up and emergency communication</h2>
        <p>Sign-up information is kept confidential. <a href="https://drive.google.com/file/d/1YnfViJk6FiwPr510G-f2J3V-kdUYc4hx/view?usp=sharing">Open the Community Watch sign-up sheet</a>.</p>
        <p>In an emergency, a Call to Action may be announced on Nextdoor. Residents can turn on their radios and tune to their block channel for more information. Block captains share updates with the program director and their blocks. The community also uses 96.1 FM at 4:00 pm local time for Call to Action updates.</p>
        <ul>
          <li>Block 1: GMRS channel 15, 462.5500 MHz</li>
          <li>Block 2: GMRS channel 16, 462.5750 MHz</li>
          <li>Block 3: GMRS channel 17, 462.6000 MHz</li>
          <li>Block 4: GMRS channel 18, 462.6250 MHz</li>
        </ul>
        <p>Medical or safety emergencies: <a href="tel:911">911</a>. Sheriff dispatch non-emergency: <a href="tel:+14356345730">435-634-5730</a>.</p>
        {policy && <p><a href={policy.href}>Read the PVLAD Community Watch policy (PDF)</a></p>}
      </section>
    </CommunityPage>
  );
}
