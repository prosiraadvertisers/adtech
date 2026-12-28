import type { ContactPageData } from "@/types/content";
import { siteConfig } from "./site";

export const contactData: ContactPageData = {
  eyebrow: "CONTACT US",
  code: "CNT",
  watermark: "CONNECT",
  headline: "Let's Move Global Trade Forward.",
  intro:
    "Reach out to discuss partnerships, doexim platforms, business exhibitions, or digital innovation initiatives with our Pune team.",
  email: siteConfig.contact.email,
  phone: siteConfig.contact.phone,
  address: siteConfig.contact.address,
  cityCode: siteConfig.contact.cityCode,
  businessHours: "Mon – Sat · 09:30 AM – 06:30 PM IST",
  // coordinates: "18.5018° N, 73.8636° E",
  inquiryTypes: [
    "General Inquiry",
    "doexim Marketplace",
    "doexim expo Exhibition",
    "doexim NETWORK Membership",
    "Prosira Technology Collaboration",
    "Strategic Partnership",
  ],
};
