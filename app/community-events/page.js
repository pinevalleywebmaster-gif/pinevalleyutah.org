import { CommunityPage } from "../../components/community-page";
import { CommunityEventList } from "../../components/community-event-list";
import { getCommunityEvents } from "../../lib/community-events";
import { communityBuckets } from "../site-content";

export const metadata = {
  title: "Community Activities",
  description: "Community activities, holiday flags, and ways to take part.",
};

const page = communityBuckets.find((item) => item.slug === "community-events");

export default function CommunityEventsPage() {
  const events = getCommunityEvents();

  return (
    <CommunityPage page={page} destinations={communityBuckets}>
      {events.length > 0 && (
        <section className="detail-section">
          <h2>Community activities</h2>
          <p>Preview event flyers and browse photos from each event.</p>
          <CommunityEventList events={events} />
        </section>
      )}
    </CommunityPage>
  );
}
