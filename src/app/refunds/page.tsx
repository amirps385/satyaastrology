import type { Metadata } from "next";
import { PolicyPage } from "@/components/PolicyPage";

export const metadata: Metadata = { title: "Refunds and cancelling" };

export default function RefundsPage() {
  return (
    <PolicyPage
      title="Refunds and cancelling"
      intro="You see these terms again, with exact times, before you pay."
      sections={[
        {
          heading: "If you cancel",
          body: (
            <>
              <p>Up to 24 hours before your session: a full refund, or a new time, as you prefer.</p>
              <p>Inside 24 hours: you can move the session once, at no extra cost. It cannot be refunded.</p>
            </>
          ),
        },
        {
          heading: "If we cancel",
          body: <p>You choose a full refund or a new time.</p>,
        },
        {
          heading: "If someone is late",
          body: (
            <>
              <p>If your practitioner is more than 10 minutes late, you choose a full refund or a new time.</p>
              <p>If you are more than 15 minutes late, the session counts as used.</p>
            </>
          ),
        },
        {
          heading: "How refunds are paid",
          body: <p>A refund goes back to the way you paid. Banks usually take 5 to 7 working days to show it.</p>,
        },
      ]}
    />
  );
}
