import type { Metadata } from "next";
import { PolicyPage } from "@/components/PolicyPage";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <PolicyPage
      title="Privacy"
      intro="What we keep, who can see it, and how you can remove it."
      sections={[
        {
          heading: "Sessions are not recorded",
          body: <p>Video and voice sessions are never recorded. Only the times you joined and left are kept.</p>,
        },
        {
          heading: "Chat and what you write when you book",
          body: (
            <>
              <p>These are stored securely. Only you and the practitioner you book can read them.</p>
              <p>
                The owner of this website can open them in three cases only: when you or your practitioner make a
                complaint, when the law requires it, or when there is reason to fear for someone&rsquo;s life. Each opening
                is recorded.
              </p>
            </>
          ),
        },
        {
          heading: "Birth details",
          body: (
            <p>
              We ask for your date, time and place of birth only for sessions that need a chart. Only the astrologer you
              book sees them. You can change or delete them at any time.
            </p>
          ),
        },
        {
          heading: "What we never ask for",
          body: <p>Readings and spiritual sessions ask no questions about your health, medicine or safety.</p>,
        },
        {
          heading: "Removing your information",
          body: (
            <p>
              You can ask us to delete your messages and details. We stop using them at once, and erase them fully when the
              time the law requires us to keep records has passed. Payment records are kept as tax law requires.
            </p>
          ),
        },
        {
          heading: "The AI assistant",
          body: <p>The assistant answers questions about the website only. It never sees your bookings, charts or messages.</p>,
        },
      ]}
    />
  );
}
