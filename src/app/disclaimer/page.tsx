import type { Metadata } from "next";
import { PolicyPage } from "@/components/PolicyPage";
import { notices } from "@/lib/content";

export const metadata: Metadata = { title: "Disclaimer" };

export default function DisclaimerPage() {
  return (
    <PolicyPage
      title="Disclaimer"
      intro="What our sessions are, and what they are not."
      sections={[
        { heading: "We do not give medical advice", body: <p>{notices.practice}</p> },
        {
          heading: "Guidance, not guarantees",
          body: (
            <p>
              A birth chart, numerology, tarot, palm, face or psychic reading offers a view of your nature and of the
              choices in front of you. It cannot promise what will happen. No reading here predicts death, illness or the
              sex of an unborn child.
            </p>
          ),
        },
        {
          heading: "Healing and aura sessions",
          body: <p>{notices.healing} We never ask anyone to stop or delay medical care.</p>,
        },
        {
          heading: "Counselling by psychologists",
          body: <p>{notices.counselling} The practitioners here offer spiritual guidance, and do not treat psychological conditions.</p>,
        },
        { heading: "Adults only", body: <p>{notices.adults}</p> },
        { heading: "In an emergency", body: <p>{notices.helpline}</p> },
      ]}
    />
  );
}
