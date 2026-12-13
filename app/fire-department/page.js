import { CommunityPage } from "../../components/community-page";
import { communityBuckets } from "../site-content";

export const metadata = {
  title: "Fire Department",
  description: "Fire prevention, department updates, and volunteer information.",
};

const page = communityBuckets.find((item) => item.slug === "fire-department");

const fireDepartmentEmail = "pinevalleyfirestation@gmail.com";

export default function FireDepartmentPage() {
  return (
    <CommunityPage page={page} destinations={communityBuckets}>
      <section className="detail-section">
        <h2>Fire prevention &amp; FireWise</h2>
        <p>Contact the fire department for information about local FireWise activities and fire prevention programs.</p>
        <a href={`mailto:${fireDepartmentEmail}`}>{fireDepartmentEmail}</a>
      </section>
      <section className="detail-section">
        <h2>Volunteer with the department</h2>
        <p>For information about volunteering, contact Fire Chief Robert Hardy.</p>
        <a href={`mailto:${fireDepartmentEmail}`}>{fireDepartmentEmail}</a>
      </section>
    </CommunityPage>
  );
}
