import type { Metadata } from "next";
import { privacyData } from "@/data/legal";
import { LegalPageClient } from "@/components/pages/LegalPageClient";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: privacyData.intro,
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageClient apiEndpoint="/api/legal/privacy" initialData={privacyData} />
  );
}
