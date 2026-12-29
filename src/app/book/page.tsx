import type { Metadata } from "next";
import { BookingLoader } from "@/components/booking/BookingLoader";

export const metadata: Metadata = {
  title: "Book a session",
  description: "Choose who you would like to speak with, a session and a time. The price is fixed and shown before you pay.",
};

export default function BookPage() {
  return (
    <>
      <p className="border-y border-gold-300/20 bg-gold-300/5 px-5 py-2.5 text-center text-sm text-gold-200">
        Booking preview only. Use sample details. No appointment or payment will be made.
      </p>
      <BookingLoader />
    </>
  );
}
