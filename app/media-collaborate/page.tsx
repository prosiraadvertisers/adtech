import type { Metadata } from "next";
import { ConnectPageClient } from "@/components/pages/ConnectPageClient";

export const metadata: Metadata = {
  title: "Media & Collaborate",
  description:
    "Contact Prosira Adtech for media inquiries, partnerships and collaboration opportunities.",
  openGraph: {
    title: "Media & Collaborate | Prosira Adtech",
    description:
      "Connect with Prosira for media inquiries, partnerships and collaborations.",
  },
};

export default function MediaCollaboratePage() {
  return <ConnectPageClient kind="media" />;
}
