import type { Metadata } from "next";
import { AdminBoard } from "@/components/preview/AdminBoard";

export const metadata: Metadata = { title: "Admin (preview)" };

export default function AdminPreviewPage() {
  return <AdminBoard />;
}
