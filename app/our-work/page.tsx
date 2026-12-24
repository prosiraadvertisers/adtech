import type { Metadata } from "next";
import { ourWorkData } from "@/data/our-work";
import { OurWorkPageClient } from "@/components/pages/OurWorkPageClient";

export const metadata: Metadata = {
  title: "Our Work",
  description: ourWorkData.intro,
};

export default function OurWorkPage() {
  return <OurWorkPageClient initialData={ourWorkData} />;
}
