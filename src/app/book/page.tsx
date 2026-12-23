import type { Metadata } from "next";
import { BookingLoader } from "@/components/booking/BookingLoader";

export const metadata: Metadata = {
  title: "Book a session",
  description: "Choose who you would like to speak with, a session and a time. The price is fixed and shown before you pay.",
};

export default function BookPage() {
  return <BookingLoader />;
}
