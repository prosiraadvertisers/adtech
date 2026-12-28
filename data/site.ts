import type { SiteConfig } from "@/types/content";

/**
 * Edit global brand navigation, footer links, and contact details here.
 */
export const siteConfig: SiteConfig = {
  companyName: "PROSIRA ADTECH PVT. LTD.",
  shortName: "PROSIRA",
  tagline: "Building Digital Connections for Global Trade.",
  description:
    "We are focused on developing digital platforms, technology solutions and business networks that connect the global EXIM ecosystem.",
  year: "2027",
  navLeft: [
    
  ],
  navRight: [
    { label: "ABOUT US", href: "/about" },
    { label: "WHAT WE DO", href: "/services" },
    { label: "OUR ECOSYSTEM", href: "/ecosystem" },
    { label: "OUR WORK", href: "/our-work" },
    
  ],
  navCta: {
    label: "CONTACT",
    href: "/contact",
  },
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Our Ecosystem", href: "/ecosystem" },
    { label: "Our Work", href: "/our-work" },
    { label: "What We Do", href: "/services" },
    { label: "Contact Us", href: "/contact" },
  ],
  platformLinks: [
    { label: "doexim.com", href: "/ecosystem#doexim" },
    {
      label: "doexim expo",
      href: "https://www.doeximexpo.com/",
      target: "_blank",
      rel: "noopener noreferrer"
    },
    { label: "doexim network", href: "/ecosystem#doexim-network" },
  ],
  contact: {
    email: "connect@prosira.in",
    phone: "7033773003",
    address: "308, Patil Plaza, Mitra Mandal Chowk, Parvati Paytha, Swargate, Pune – 411009, Maharashtra, India",
    cityCode: "IN · PNQ · 411009",
  },
  legalLinks: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms" },
  ],
  copyright: "© 2027 Prosira Adtech Pvt. Ltd. All Rights Reserved.",
};
