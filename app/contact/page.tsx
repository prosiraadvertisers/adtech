import type { Metadata } from "next";
import { contactData } from "@/data/contact";
import { ContactPageClient } from "@/components/pages/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact Us",
  description: contactData.intro,
};

export default function ContactPage() {
  return <ContactPageClient initialData={contactData} />;
}
