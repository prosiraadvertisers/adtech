export interface NavLink {
  label: string;
  href: string;
  target?: "_blank" | "_self";
  rel?: string;
}

export interface CtaAction {
  label: string;
  href: string;
}

export interface SiteConfig {
  companyName: string;
  shortName: string;
  tagline: string;
  description: string;
  year: string;
  navLeft: NavLink[];
  navRight: NavLink[];
  navCta: CtaAction;
  quickLinks: NavLink[];
  platformLinks: NavLink[];
  contact: {
    email: string;
    phone: string;
    address: string;
    cityCode: string;
  };
  legalLinks: NavLink[];
  copyright: string;
}

export interface HeroContent {
  watermark: string;

  sideLabel: string;
  eyebrow?: string;
  // eyebrow: string;
  headline: string;
  subheadline: string;
  paragraphs: string[];
  primaryCta: CtaAction;
  secondaryCta: CtaAction;
  metaRowLabel: string;
  metaColumns: string[][];
}

export interface CompassBearing {
  cardinal: "N" | "E" | "S" | "W";
  angle: number;
  label: string;
  title: string;
  summary: string;
}

export interface PhilosophyContent {
  eyebrow: string;
  headlineLeft: string[];
  headlineRight: string[];
  title: string;
  paragraphs: string[];
  bearings: CompassBearing[];
}

export interface EcosystemPlatform {
  index: string;
  id: string;
  name: string;
  subtitle: string;
  shortTitle: string;
  description: string;
  angleDeg: number;
  code: string;
  highlights: string[];
  href: string;
}

export interface EcosystemContent {
  displayTitle: string[];
  watermarkYear: string;
  code: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  description: string;
  footnote: string;
  platforms: EcosystemPlatform[];
}

export interface CapabilityItem {
  index: string;
  title: string;
  description: string;
  icon: "globe" | "layers" | "network" | "cpu" | "compass" | "gitBranch";
  tag: string;
}

export interface WhatWeDoContent {
  eyebrow: string;
  headline: string;
  description: string;
  items: CapabilityItem[];
}

export interface ApproachStep {
  index: string;
  title: string;
  description: string;
  bearing: string;
  coord: string;
}

export interface ApproachContent {
  eyebrow: string;
  headline: string;
  description: string;
  steps: ApproachStep[];
}

export interface WhyPillar {
  index: string;
  title: string;
  description: string;
  tag: string;
}

export interface WhyProsiraContent {
  eyebrow: string;
  headline: string;
  watermark: string;
  code: string;
  pillars: WhyPillar[];
}

export interface FinalCtaContent {
  eyebrow: string;
  headline: string;
  subheadline: string;
  paragraphs: string[];
  primaryCta: CtaAction;
  secondaryCta: CtaAction;
}

export interface HomePageData {
  hero: HeroContent;
  philosophy: PhilosophyContent;
  ecosystem: EcosystemContent;
  whatWeDo: WhatWeDoContent;
  approach: ApproachContent;
  whyProsira: WhyProsiraContent;
  finalCta: FinalCtaContent;
}

export interface AboutPageData {
  eyebrow: string;
  code: string;
  watermark: string;
  headline: string;
  intro: string;
  philosophy: PhilosophyContent;
  whyProsira: WhyProsiraContent;
  visionMetrics: { value: string; label: string; sub: string }[];
  finalCta: FinalCtaContent;
}

export interface EcosystemPageData {
  eyebrow: string;
  code: string;
  watermark: string;
  headline: string;
  intro: string;
  ecosystem: EcosystemContent;
  finalCta: FinalCtaContent;
}

export interface ServicesPageData {
  eyebrow: string;
  code: string;
  watermark: string;
  headline: string;
  intro: string;
  whatWeDo: WhatWeDoContent;
  approach: ApproachContent;
  finalCta: FinalCtaContent;
}

export interface ContactPageData {
  eyebrow: string;
  code: string;
  watermark: string;
  headline: string;
  intro: string;
  email: string;
  phone: string;
  address: string;
  cityCode: string;
  businessHours: string;
  inquiryTypes: string[];
  // coordinates: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  company?: string;
  email: string;
  phone?: string;
  inquiryType: string;
  message: string;
  createdAt: string;
}

export interface LegalSection {
  index: string;
  heading: string;
  body: string[];
}

export interface LegalPageData {
  eyebrow: string;
  code: string;
  title: string;
  updatedAt: string;
  intro: string;
  sections: LegalSection[];
}
