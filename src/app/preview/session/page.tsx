import type { Metadata } from "next";
import { SessionRoom } from "@/components/preview/SessionRoom";

export const metadata: Metadata = { title: "Session room (preview)" };

export default function SessionPreviewPage() {
  return <SessionRoom />;
}
