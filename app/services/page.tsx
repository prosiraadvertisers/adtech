import type { Metadata } from "next";
import { servicesData } from "@/data/services";
import { ServicesPageClient } from "@/components/pages/ServicesPageClient";

export const metadata: Metadata = {
  title: "What We Do",
  description: servicesData.intro,
};

export default function ServicesPage() {
  return <ServicesPageClient initialData={servicesData} />;
}
