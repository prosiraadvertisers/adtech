import type { AboutPageData } from "@/types/content";
import { homeData } from "./home";

export const aboutData: AboutPageData = {
  eyebrow: "ABOUT PROSIRA ADTECH PVT. LTD.",
  code: "ABT",
  watermark: "VISION",
  headline: "Building Digital Connections for Global Trade.",
  intro:
    "Prosira Adtech Pvt. Ltd. is focused on developing digital platforms, technology solutions and business networks that bring the global EXIM community closer together.",
  philosophy: homeData.philosophy,
  whyProsira: homeData.whyProsira,
  visionMetrics: [
    { value: "04", label: "CONNECTED PLATFORMS", sub: "Unified EXIM Ecosystem" },
    { value: "06", label: "CORE CAPABILITIES", sub: "Trade & Digital Tech" },
    { value: "360°", label: "GLOBAL PERSPECTIVE", sub: "Cross-Border Focus" },
    { value: "2026", label: "DIGITAL ROADMAP", sub: "Next-Gen Trade Network" },
  ],
  finalCta: homeData.finalCta,
};
