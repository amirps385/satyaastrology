import type { Metadata } from "next";
import { PolicyPage } from "@/components/PolicyPage";
import { rates, rupees } from "@/lib/content";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <PolicyPage
      title="Terms"
      intro="The main points of using Universal Aura Hub."
      sections={[
        { heading: "Who can book", body: <p>Adults aged 18 and over, paying from within India.</p> },
        {
          heading: "Prices",
          body: (
            <p>
              A session costs {rupees(rates[0].price)} for 30 minutes or {rupees(rates[1].price)} for one hour. You see the
              full price before you pay, and nothing is added at payment.
            </p>
          ),
        },
        {
          heading: "Who you are buying from",
          body: <p>Universal Aura Hub sells every session, including sessions given by practitioners it has checked and engaged.</p>,
        },
        {
          heading: "How practitioners behave",
          body: (
            <p>
              No guaranteed outcomes, no fear, no sale of gemstones, pooja or other remedies, no recording, and no advice to
              stop medical treatment.
            </p>
          ),
        },
        {
          heading: "Keeping it on the website",
          body: <p>Sessions and messages happen here. Phone numbers, email addresses and links are hidden in chat.</p>,
        },
        {
          heading: "Complaints",
          body: <p>Write to us from the contact page. We acknowledge a complaint within 48 hours and answer it within one month.</p>,
        },
      ]}
    />
  );
}
