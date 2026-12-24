import type { Metadata } from "next";
import { termsData } from "@/data/legal";
import { LegalPageClient } from "@/components/pages/LegalPageClient";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: termsData.intro,
};

export default function TermsPage() {
  return <LegalPageClient apiEndpoint="/api/legal/terms" initialData={termsData} />;
}
