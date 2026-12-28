import type { HomePageData } from "@/types/content";

/**
 * Edit all Home page sections here.
 * Every section maps directly to its component inside components/sections/.
 */
export const homeData: HomePageData = {
  hero: {
    watermark: "PROSIRA",
    sideLabel: "DIGITAL\nTRADE ECOSYSTEM\nSERVICES",
    // eyebrow: "PROSIRA ADTECH PVT. LTD.",
    headline: "TRADE, REIMAGINED.",
    subheadline: "Make Every Trade Connection Count.",
    paragraphs: [
      "Prosira Adtech Pvt. Ltd. is building a connected digital ecosystem that empowers importers, exporters, manufacturers, suppliers and global businesses to discover opportunities, build relationships and grow beyond borders.",
      "We bring together technology, digital platforms and business networks to make global trade more accessible, connected and efficient.",
    ],
    primaryCta: { label: "Discover", href: "/services#what-we-do" },
    secondaryCta: { label: "Explore Our System", href: "#ecosystem" },
    metaRowLabel: "CORE PILLARS",
    metaColumns: [
      ["DIGITAL TRADE", "IMPORTERS & EXPORTERS", "MANUFACTURERS"],
      ["GLOBAL CONNECTIVITY", "EXIM TECHNOLOGY", "BUSINESS NETWORKS"],
    ],
  },

  philosophy: {
    eyebrow: "OUR POINT OF VIEW",
    headlineLeft: ["TRADE MOVES", "FORWARD"],
    headlineRight: ["WHEN BUSINESS", "MOVES TOGETHER"],
    title: "Trade Moves Forward When Business Moves Together.",
    paragraphs: [
      "Global trade is more than buying and selling. It is about building relationships, discovering opportunities and connecting businesses across markets.",
      "At Prosira Adtech, we believe technology can simplify these connections and create new possibilities for businesses worldwide.",
      "Our vision is to build a digital-first trade ecosystem where businesses can connect, collaborate and grow without boundaries.",
    ],
    bearings: [
      {
        cardinal: "N",
        angle: 90,
        label: "EAST · MARKETS",
        title: "Global Discovery",
        summary: "Connecting buyers, sellers, and suppliers across emerging and established corridors.",
      },
      {
        cardinal: "E",
        angle: 0,
        label: "NORTH · VISION",
        title: "Digital-First Ecosystem",
        summary: "Building a borderless digital trade environment for modern EXIM growth.",
      },
      {
        cardinal: "S",
        angle: 270,
        label: "WEST · TECH",
        title: "Simplified Connections",
        summary: "Applying technology to remove friction and unlock smarter trade workflows.",
      },
      
      {
        cardinal: "W",
        angle: 180,
        label: "SOUTH · TRUST",
        title: "Lasting Relationships",
        summary: "Trade grows stronger when businesses form transparent, long-term partnerships.",
      },
      
    ],
  },

  ecosystem: {
    displayTitle: ["OUR", "ECOSYSTEM"],
    watermarkYear: "2027",
    code: "BRG",
    eyebrow: "THE CONNECTED EXIM ECOSYSTEM",
    headline: "ONE VISION.",
    subheadline: "MULTIPLE WAYS TO CONNECT.",
    description:
      "We are developing an integrated ecosystem of digital platforms and business networking solutions designed to bring the global EXIM community closer.",
    footnote:
      "Four interconnected initiatives designed to serve discovery, exhibitions, networking, and digital innovation across global trade.",
    platforms: [
      {
        index: "01",
        id: "doexim",
        name: "doexim.com",
        subtitle: "Digital Trade Marketplace",
        shortTitle: "DIGITAL TRADE\nMARKETPLACE",
        description:
          "A digital platform designed to connect buyers, sellers, manufacturers, suppliers and businesses through product discovery and business opportunities.",
        angleDeg: 0,
        code: "DXM · 01",
        highlights: ["Product Discovery", "Verified Business Presence", "Cross-Border Opportunities"],
        href: "/ecosystem#doexim",
      },
      {
        index: "02",
        id: "doexim-expo",
        name: "doexim expo",
        subtitle: "Business Exhibition Platform",
        shortTitle: "BUSINESS EXHIBITION\nPLATFORM",
        description:
          "A B2B exhibition and networking initiative focused on bringing businesses together, showcasing products and creating meaningful trade connections.",
        angleDeg: 90,
        code: "EXP · 02",
        highlights: ["B2B Showcases", "Direct Trade Meetings", "Curated Pavilions"],
        href: "/ecosystem#doexim-expo",
      },
      {
        index: "03",
        id: "doexim-network",
        name: "doexim network",
        subtitle: "Global Business Network",
        shortTitle: "GLOBAL BUSINESS\nNETWORK",
        description:
          "A business networking platform designed to connect the EXIM community, encourage collaboration and support long-term business relationships.",
        angleDeg: 180,
        code: "NET · 03",
        highlights: ["EXIM Community", "Partner Collaboration", "Long-Term Trade Ties"],
        href: "/ecosystem#doexim-network",
      },
      {
        index: "04",
        id: "prosira-tech",
        name: "prosira tech",
        subtitle: "Digital Innovation",
        shortTitle: "DIGITAL\nINNOVATION",
        description:
          "Technology-driven solutions focused on digital transformation, business connectivity and smarter EXIM workflows.",
        angleDeg: 270,
        code: "PRC · 04",
        highlights: ["Digital Transformation", "Connected Workflows", "Scalable Trade Tech"],
        href: "/ecosystem#prosira-tech",
      },
    ],
  },

  whatWeDo: {
    eyebrow: "WHAT WE ENABLE",
    headline: "Technology With Trade at Its Core.",
    description:
      "We combine digital innovation and business understanding to create solutions for the evolving global trade landscape.",
    items: [
      {
        index: "01",
        title: "Global Business Connectivity",
        description:
          "Helping businesses discover relevant partners, suppliers, buyers and opportunities.",
        icon: "globe",
        tag: "CONNECTIVITY",
      },
      {
        index: "02",
        title: "Digital Trade Platforms",
        description:
          "Developing digital environments that make business discovery and interaction easier.",
        icon: "layers",
        tag: "PLATFORMS",
      },
      {
        index: "03",
        title: "EXIM Business Networking",
        description:
          "Creating opportunities for importers, exporters and industry professionals to connect and collaborate.",
        icon: "network",
        tag: "NETWORKING",
      },
      {
        index: "04",
        title: "Technology & Digital Innovation",
        description:
          "Building technology-driven experiences that support business processes and digital growth.",
        icon: "cpu",
        tag: "INNOVATION",
      },
      {
        index: "05",
        title: "Business Visibility & Discovery",
        description:
          "Helping businesses present their products, services and capabilities to a wider business audience.",
        icon: "compass",
        tag: "VISIBILITY",
      },
      {
        index: "06",
        title: "Trade Ecosystem Development",
        description:
          "Connecting platforms, people and business opportunities through an integrated digital approach.",
        icon: "gitBranch",
        tag: "ECOSYSTEM",
      },
    ],
  },

  approach: {
    eyebrow: "OUR APPROACH",
    headline: "Connecting Businesses. Creating Possibilities.",
    description:
      "A clear four-stage journey engineered to move businesses from initial market discovery to sustainable cross-border growth.",
    steps: [
      {
        index: "01",
        title: "DISCOVER",
        description: "Explore new markets, products, suppliers and business opportunities.",
        bearing: "HDG 000°",
        coord: "STAGE I",
      },
      {
        index: "02",
        title: "CONNECT",
        description: "Build meaningful relationships with buyers, sellers and industry professionals.",
        bearing: "HDG 090°",
        coord: "STAGE II",
      },
      {
        index: "03",
        title: "COLLABORATE",
        description: "Bring businesses together through digital platforms and networking opportunities.",
        bearing: "HDG 180°",
        coord: "STAGE III",
      },
      {
        index: "04",
        title: "GROW",
        description: "Create new possibilities for business expansion and long-term growth.",
        bearing: "HDG 270°",
        coord: "STAGE IV",
      },
    ],
  },

  whyProsira: {
    eyebrow: "WHY PROSIRA ADTECH",
    headline: "A Digital-First Vision for Global Trade.",
    watermark: "PROSIRA",
    code: "STD",
    pillars: [
      {
        index: "01",
        title: "EXIM-Focused Approach",
        description:
          "Our business vision revolves around the import-export industry and its evolving digital requirements.",
        tag: "DOMAIN",
      },
      {
        index: "02",
        title: "Technology-Driven Thinking",
        description:
          "We believe in using digital innovation to create more connected business experiences.",
        tag: "TECH",
      },
      {
        index: "03",
        title: "Integrated Ecosystem",
        description:
          "Our platforms and initiatives are designed to complement each other and serve different trade requirements.",
        tag: "SYNERGY",
      },
      {
        index: "04",
        title: "Global Business Perspective",
        description:
          "We aim to connect businesses, opportunities and communities across geographical boundaries.",
        tag: "GLOBAL",
      },
      {
        index: "05",
        title: "Innovation & Collaboration",
        description:
          "We focus on building meaningful digital experiences through technology and business collaboration.",
        tag: "ALLIANCE",
      },
    ],
  },

  finalCta: {
    eyebrow: "LET'S MOVE GLOBAL TRADE FORWARD.",
    headline: "Your Next Business Connection Starts Here.",
    subheadline: "Global Trade, Connected.",
    paragraphs: [
      "Whether you are an importer, exporter, manufacturer, supplier or business professional, discover how the Prosira ecosystem can help you connect with the evolving world of global trade.",
      "Let's create meaningful connections and explore new business possibilities together.",
    ],
    primaryCta: { label: "Connect With Prosira", href: "/contact" },
    secondaryCta: { label: "Explore Our Platforms", href: "/ecosystem" },
  },
};
