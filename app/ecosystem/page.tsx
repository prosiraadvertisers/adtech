import type { Metadata } from "next";
import { ecosystemData } from "@/data/ecosystem";
import { EcosystemPageClient } from "@/components/pages/EcosystemPageClient";

export const metadata: Metadata = {
  title: "Our Ecosystem",
  description: ecosystemData.intro,
};

export default function EcosystemPage() {
  return <EcosystemPageClient initialData={ecosystemData} />;
}
