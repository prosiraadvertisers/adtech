import type { Metadata } from "next";
import { ConnectPageClient } from "@/components/pages/ConnectPageClient";

export const metadata: Metadata = {
  title: "Career",
  description:
    "Explore career opportunities and contact Prosira Adtech's recruitment team.",
  openGraph: {
    title: "Career | Prosira Adtech",
    description:
      "Get in touch with Prosira about career opportunities and recruitment.",
  },
};

export default function CareerPage() {
  return <ConnectPageClient kind="career" />;
}
