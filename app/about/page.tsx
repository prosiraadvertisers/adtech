import type { Metadata } from "next";
import { aboutData } from "@/data/about";
import { AboutPageClient } from "@/components/pages/AboutPageClient";

export const metadata: Metadata = {
  title: "About Us",
  description: aboutData.intro,
};

export default function AboutPage() {
  return <AboutPageClient initialData={aboutData} />;
}
