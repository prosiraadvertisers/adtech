import type { CtaAction } from "@/types/content";

export interface WorkPhoto {
  id: number;
  url: string;
}

export interface WorkYouTubeLink {
  title: string;
  url: string;
}

export interface WorkResults {
  satisfaction?: string;
  impact?: string;
  media?: string;
  social?: string;
}

export interface WorkItem {
  id: number;
  eventName: string;
  clientName: string;
  eventDate: string;
  venue: string;
  category: string;
  stalls: string;
  description: string;
  photos?: WorkPhoto[];
  video?: string;
  poster?: string;
  highlights: string[];
  results: WorkResults;
  youtubeLinks?: WorkYouTubeLink[];
}

/**
 * ============================================================================
 * REAL "OUR WORK" EVENT & EXPO DATA (ALL 15 CARDS)
 * Save matching images & videos directly inside public/event/...
 * using the exact paths listed in each card below.
 * ============================================================================
 */
export const workEvents: WorkItem[] = [
  {
    id: 4,
    eventName: "Great Home and Land Expo 2017",
    clientName: "InHouse",
    eventDate: "March 3-5, 2017",
    venue: "Shivgorksh Maidan Katraj Kondhwa Road, Katraj",
    stalls: "30+",
    category: "Property Exhibition",
    description:
      "Held during the challenging business climate following demonetization and the implementation of GST reforms, the 2017 Property Exhibition emerged as a resilient platform for the real estate industry. Despite market uncertainty, the event successfully brought together developers, investors, and serious homebuyers, creating opportunities for direct engagement and transparent discussions around evolving regulations and investment strategies.",
    photos: [
      { id: 1, url: "/event/gh17/gh171.webp" },
      { id: 4, url: "/event/gh17/gh174.webp" },
      { id: 5, url: "/event/gh17/gh175.webp" },
      { id: 6, url: "/event/gh17/gh176.webp" },
      { id: 7, url: "/event/gh17/gh177.webp" },
    ],
    highlights: [
      "Supported by SKD Group",
      "Grand Inauguration by Shrenik Karnawat",
      "Celebrity Presence – Prarthna Behere",
      "Leading Real Estate Brands",
    ],
    results: {
      satisfaction: "100%",
      impact: "6500+",
      media: "35+ Media",
      social: "1.5M+ Reach",
    },
  },
  {
    id: 8,
    eventName: "Blessing Tree",
    clientName: "InHouse",
    eventDate: "October 25 to 29, 2017",
    venue: "Ganesh Kala krida manch Swargate",
    stalls: "100+",
    category: "Spiritual Expo",
    description:
      "Blessing Tree 2017 was a unique spiritual and wellness exhibition that brought together renowned astrologers, numerologists, tarot readers, palm readers, and holistic practitioners under one roof. The event created a vibrant platform for visitors to explore spiritual guidance, positive energy products, and alternative healing practices. The expo featured personalized consultations, spiritual merchandise, and interactive sessions focused on self-discovery, mindfulness, and holistic living, successfully establishing itself as a distinctive gathering for the spiritual and metaphysical community.",
    photos: [
      { id: 1, url: "/event/bt/bt.jpeg" },
      { id: 2, url: "/event/bt/bt2.jpeg" },
      { id: 3, url: "/event/bt/bt3.jpeg" },
    ],
    highlights: [
      "Renowned Spiritual Experts",
      "Personalized Consultations",
      "Holistic & Wellness Expo",
      "Interactive Healing Sessions",
    ],
    results: {
      satisfaction: "200%",
      impact: "45000+",
      media: "30+ Media",
      social: "5M Reach",
    },
  },
  {
    id: 3,
    eventName: "Great Home and Land Expo 2018",
    clientName: "InHouse",
    eventDate: "Jan 5 to 8, 2018",
    venue: "Shivgorksh Maidan Katraj Kondhwa Road, Katraj",
    stalls: "200+",
    category: "Property Exhibition",
    description:
      "Following the successful 2017 edition held during a challenging market phase, the 2nd edition of the Property Exhibition was organized in 2018, building on renewed industry confidence and positive buyer sentiment. The event witnessed stronger participation from leading developers, increased footfall, and a wider showcase of residential and commercial projects aligned with the evolving regulatory environment.",
    photos: [
      { id: 4, url: "/event/gh18/gh184.webp" },
      { id: 2, url: "/event/gh18/gh182.webp" },
      { id: 3, url: "/event/gh18/gh183.webp" },
      { id: 5, url: "/event/gh18/gh185.webp" },
      { id: 6, url: "/event/gh18/gh186.webp" },
      { id: 7, url: "/event/gh18/gh187.webp" },
    ],
    highlights: [
      "Sponsored by Ceratec Group",
      "Inaugurated by Aanand Agarwal",
      "Celebrity Guest – Prajakta Mali",
      "Top Real Estate Participation",
    ],
    results: {
      satisfaction: "100%",
      impact: "8500+",
      media: "45+ Media",
      social: "2M+ Reach",
    },
  },
  {
    id: 5,
    eventName: "CBRE Propfest 2019",
    clientName: "CBRE",
    eventDate: "OCT 4 to 6, 2019",
    venue:
      "East- Hotel Hyatt Regency -Viman Nagar and West- Hotel Taj Vivanta-Hinjewadi",
    stalls: "60+",
    category: "Property Exhibition",
    description:
      "CBRE Propfest showcased a diverse range of exclusive, affordable, and luxurious homes from leading residential developers across East and West Pune. The event brought together top projects under one platform, offering homebuyers and investors an opportunity to explore premium residences, discover attractive deals, and connect directly with trusted developers across Pune’s rapidly growing residential corridors.",
    photos: [
      { id: 1, url: "/event/cbre/cbre1.webp" },
      { id: 4, url: "/event/cbre/cbre4.JPG" },
      { id: 2, url: "/event/cbre/cbre2.webp" },
      { id: 3, url: "/event/cbre/cbre3.webp" },
      { id: 5, url: "/event/cbre/cbre5.webp" },
    ],
    highlights: [
      "Leading Pune Developers",
      "Luxury & Affordable Homes",
      "Exclusive Property Deals",
      "East & West Pune Projects",
    ],
    results: {
      satisfaction: "100%",
      impact: "1200+",
      media: "40+",
      social: "3M+ Reach",
    },
  },
  {
    id: 2,
    eventName: "Udyog Dindi By Saturday Club",
    clientName: "Saturday Club Global Trust",
    eventDate: "18th Nov 2019",
    venue: "JW Marriott Hotel Pune",
    stalls: "45+",
    category: "Business Conclave",
    description:
      "UDYOG DINDI – Business Conclave Pune, brought together Maharashtra’s dynamic entrepreneurs, business owners, manufacturers, service providers, and startups on a powerful networking platform. The event featured experiential learning sessions from renowned speakers and self-made industry leaders, offering valuable business insights and growth strategies. With participation from over 800 entrepreneurs and organizations across the state, the conclave enabled meaningful connections, potential collaborations, and opportunities for business tie-ups, mergers, and strategic partnerships, making it a high-impact milestone for the regional business ecosystem.",
    photos: [
      { id: 1, url: "/event/saturday/sat1.webp" },
      { id: 2, url: "/event/saturday/sat2.webp" },
      { id: 3, url: "/event/saturday/sat3.webp" },
    ],
    highlights: [
      "800+ Participants",
      "Entrepreneurs & Startups",
      "Business Owners Network",
      "Across Maharashtra",
    ],
    results: {
      satisfaction: "100%",
      impact: "2500+ Total Visitors",
      media: "NA",
      social: "NA",
    },
  },
  {
    id: 1,
    eventName: "Sanam Concert",
    clientName: "Fuel Nation",
    eventDate: "9th Feb 2020",
    venue: "Sunny's World Pune",
    stalls: "NA",
    category: "Music Concert",
    description:
      "FUEL–SANAM Fundraising Musical Concert 2020 is a special fundraising event hosted by FUEL (Friends Union for Energising Lives), where India’s leading band SANAM performed to support the education of girl children of Army Jawans while celebrating the success of FUEL Aptitude Champions.",
    photos: [
      { id: 1, url: "/event/sanam/1.webp" },
      { id: 2, url: "/event/sanam/2.webp" },
      { id: 3, url: "/event/sanam/3.webp" },
    ],
    highlights: [
      "Live by Band SANAM",
      "Education for Army Jawans’ Daughters",
      "FUEL Fundraising Event",
      "Celebrating Aptitude Champions",
    ],
    results: {
      satisfaction: "100%",
      impact: "3000+ visitors",
      media: "10+ Media Mentions",
      social: "1M Reach",
    },
  },
  {
    id: 12,
    eventName: "Success Party",
    clientName: "Varad Property Solutions Pvt Ltd",
    eventDate: "7th April 2022",
    venue: "JW Marriott Hotel Pune",
    stalls: "NA",
    category: "Channel Partner Meet",
    description:
      "Following the successful execution of the first edition of the Varad Property Festival, we strategically initiated plans for the second edition with a stronger vision and expanded industry participation. As a key step toward this growth, we organized an exclusive Channel Partner Meet to strengthen relationships, extend new collaboration opportunities, and align our partners with the upcoming edition’s roadmap. The meet served as a platform to share event success insights, discuss market strategies, and build a more powerful sales and distribution network ahead of the next festival.",
    photos: [
      { id: 2, url: "/event/sucess/s2.webp" },
      { id: 4, url: "/event/sucess/s4.webp" },
      { id: 5, url: "/event/sucess/s5.webp" },
    ],
    highlights: [
      "Top Booking Achievers Awarded",
      "1st Edition Recognition",
      "Outstanding Sales Performance",
      "Builders & Channel Partners Honored",
    ],
    results: {
      satisfaction: "100%",
      impact: "2000+ Visitors",
      media: "NA",
      social: "NA",
    },
  },
  {
    id: 11,
    eventName: "Channel Partner Summit",
    clientName: "Varad Property Solutions Pvt Ltd",
    eventDate: "7th April 2023",
    venue: "JW Marriott Hotel Pune",
    stalls: "NA",
    category: "Channel Partner Meet",
    description:
      "Following the successful execution of the first edition of the Varad Property Festival, we strategically initiated plans for the second edition with a stronger vision and expanded industry participation. As a key step toward this growth, we organized an exclusive Channel Partner Meet to strengthen relationships, extend new collaboration opportunities, and align our partners with the upcoming edition’s roadmap. The meet served as a platform to share event success insights, discuss market strategies, and build a more powerful sales and distribution network ahead of the next festival.",
    photos: [
      { id: 1, url: "/event/cp/cp1.webp" },
      { id: 2, url: "/event/cp/cp2.webp" },
      { id: 3, url: "/event/cp/cp3.webp" },
      { id: 4, url: "/event/cp/cp4.webp" },
      { id: 5, url: "/event/cp/cp5.webp" },
      { id: 6, url: "/event/cp/cp6.webp" },
    ],
    highlights: [
      "Top Booking Achievers Awarded",
      "1st Edition Recognition",
      "Outstanding Sales Performance",
      "Builders & Channel Partners Honored",
    ],
    results: {
      satisfaction: "100%",
      impact: "2000+ Visitors",
      media: "NA",
      social: "NA",
    },
  },
  {
    id: 7,
    eventName: "Chandramukhi",
    clientName: "Varad Property Solutions Pvt Ltd",
    eventDate: "29th April 2022",
    venue: "Kothrud City Pride",
    stalls: "NA",
    category: "Movie Premier",
    description:
      "Premium real estate summit with top developers and investors.",
    photos: [
      { id: 1, url: "/event/chandra/chnd.webp" },
      { id: 2, url: "/event/chandra/chnad2.webp" },
      { id: 3, url: "/event/chandra/chnad3.webp" },
      { id: 4, url: "/event/chandra/chnad4.webp" },
      { id: 5, url: "/event/chandra/chnad5.webp" },
      { id: 6, url: "/event/chandra/chnad6.webp" },
    ],
    highlights: [
      "Star-Studded Movie Premiere",
      "Presence of Amruta Khanvilkar",
      "Celebrity Guest – Aditya Kothare",
      "Grand Media & Glamour Evening",
    ],
    results: {
      satisfaction: "100%",
      impact: "500+ Visitors",
      media: "NA",
      social: "NA",
    },
  },
  {
    id: 6,
    eventName: "Varad Property Festival 2022",
    clientName: "Varad Property Solutions Pvt Ltd",
    eventDate: "March 11 to 12 2022",
    venue: "Shubharambh Lawns, Pune",
    stalls: "50+",
    category: "Property Exhibition",
    description:
      "At the Varad Property Festival, we introduced a first-of-its-kind revenue model to the market. Instead of traditional exhibition fees, builders were invited to showcase their projects at our property expo and pay a brokerage only after successful sales bookings — up to 5% per transaction. This performance-driven approach created strong builder participation and buyer engagement. With the dedicated on-ground team of our client, Varad Property Solutions Pvt. Ltd., the festival successfully achieved 100+ confirmed property bookings, establishing the event as a results-focused real estate sales platform.",
    photos: [
      { id: 5, url: "/event/varad/varad55.webp" },
      { id: 2, url: "/event/varad/varad2.webp" },
      { id: 3, url: "/event/varad/varad3.webp" },
      { id: 4, url: "/event/varad/varad44.webp" },
      { id: 6, url: "/event/varad/varad66.webp" },
      { id: 7, url: "/event/varad/varad77.webp" },
    ],
    highlights: [
      "Leading Real Estate Brands",
      "Celebrity Guest – Sai Tamhankar",
      "Dignitaries Murlidhar Mohol & Medha Kulkarni",
      "Varad Properties Director Presence",
    ],
    results: {
      satisfaction: "200%",
      impact: "6500+ Visitors",
      media: "60+ Media Coverages",
      social: "2M+ Reach",
    },
  },
  {
    id: 9,
    eventName: "Varad Property Festival 2023",
    clientName: "Varad Property Solutions Pvt Ltd",
    eventDate: "15th & 16th Oct 2023",
    venue: "Pandit Farm Pune",
    stalls: "60+",
    category: "Property Exhibition",
    description:
      "Following the successful execution of the first edition of the Varad Property Festival, we strategically launched the second edition to build on the strong market response and proven performance-based model. The continued collaboration with builders and the growing trust of homebuyers enabled us to scale participation, enhance buyer engagement, and further position the festival as a high-conversion real estate exhibition platform driven by measurable sales outcomes.",
    photos: [
      { id: 1, url: "/event/varad/varad4.webp" },
      { id: 4, url: "/event/varad/varad33.webp" },
      { id: 5, url: "/event/varad/varad88.webp" },
      { id: 6, url: "/event/varad/varad99.webp" },
      { id: 7, url: "/event/varad/varad876.webp" },
      { id: 8, url: "/event/varad/varad123.webp" },
      { id: 9, url: "/event/varad/varad345.webp" },
      { id: 10, url: "/event/varad/varad657.webp" },
      { id: 11, url: "/event/varad/varad456.jpeg" },
      { id: 12, url: "/event/varad/varad234.jpeg" },
      { id: 13, url: "/event/varad/varad323.jpeg" },
      { id: 14, url: "/event/varad/varad656.jpeg" },
      { id: 15, url: "/event/varad/varad789.jpeg" },
      { id: 16, url: "/event/varad/varad890.jpeg" },
    ],
    highlights: [
      "2nd Successful Edition",
      "Reputed Real Estate Brands",
      "High Buyer Footfall",
      "Strong Booking Momentum",
    ],
    youtubeLinks: [
      {
        title: "Pune Real Estate Conclave",
        url: "https://www.youtube.com/live/jFY71GoXruY?si=CM09oj1jeo7mYYa0",
      },
      {
        title: "Event Walkthrough",
        url: "https://youtu.be/iOX5E1bmUg0?si=u4-UOExMDanVyJb8",
      },
      {
        title: "Smita Patil and Makrand Adkar's Speech",
        url: "https://youtu.be/qPGrMBXUO2g?si=JbL9fexdWZJKd6uv",
      },
      {
        title: "Chandrakant Patil's Speech",
        url: "https://youtu.be/CBPaBGakrKw?si=p7NPHeCXFrkS5sGU",
      },
      {
        title: "Murlidhar Mohol's Speech",
        url: "https://youtu.be/rwIXlTDAmDI?si=lTNV5BNqp1LIraHp",
      },
      {
        title: "Mahesh Landge's Speech",
        url: "https://youtu.be/WuCsfsVT4yk?si=VWXhs9iJki1HVG7Q",
      },
    ],
    results: {
      satisfaction: "100%",
      impact: "4500+ Visitors",
      media: "60+ Media Coverages",
      social: "2M+ Reach",
    },
  },
  {
    id: 10,
    eventName: "Varad Property Festival 2022",
    clientName: "Varad Property Solutions Pvt Ltd",
    eventDate: "15th & 16th oct 2022",
    venue: "Center Pune- Pandit Farm & West Pune - The Orchid Hotel",
    stalls: "85+",
    category: "Property Exhibition",
    description:
      "Building on the success of the third Grand Property Expo across Central Pune and West Pune, we introduced a new addition — the Real Estate Conclave — designed as a thought-leadership platform to discuss Pune’s urban growth, infrastructure development, investment potential, and future real estate trends. The conclave brought together developers, industry experts, and key stakeholders, creating a knowledge-driven environment that complemented the exhibition while strengthening credibility, networking opportunities, and market insights for all participants.",
    photos: [
      { id: 1, url: "/event/varad/varad611.jpeg" },
      { id: 2, url: "/event/varad/varad544.jpeg" },
      { id: 3, url: "/event/varad/varad533.jpeg" },
      { id: 4, url: "/event/varad/varad522.jpeg" },
      { id: 5, url: "/event/varad/varad511.jpeg" },
    ],
    highlights: [
      "Key Policymakers & Industry Leaders",
      "Shri Chandrakantdada Patil Presence",
      "MLAs & Civic Dignitaries Attended",
      "Infrastructure & Real Estate Dialogue",
    ],
    results: {
      satisfaction: "100%",
      impact: "8500+ Visitors",
      media: "60+ Media Mentions",
      social: "3M+ Social Reach",
    },
  },
  {
    id: 15,
    eventName: "Varad Property Festival 2022",
    clientName: "Varad Property Solutions Pvt Ltd",
    eventDate: "11th, 12th & 13th oct 2022",
    venue: "Shubharambh Lawns, Pune",
    stalls: "85+",
    category: "Property Exhibition",
    description:
      "Building on the success of the 2nd Grand Property Expo across Central Pune and West Pune, we introduced a new addition — the Real Estate Conclave — designed as a thought-leadership platform to discuss Pune’s urban growth, infrastructure development, investment potential, and future real estate trends. The conclave brought together developers, industry experts, and key stakeholders, creating a knowledge-driven environment that complemented the exhibition while strengthening credibility, networking opportunities, and market insights for all participants.",
    photos: [
      { id: 1, url: "/event/varad/varad711.jpeg" },
      { id: 2, url: "/event/varad/varad788.jpeg" },
      { id: 3, url: "/event/varad/varad755.jpeg" },
      { id: 4, url: "/event/varad/varad744.jpeg" },
      { id: 5, url: "/event/varad/varad733.jpeg" },
      { id: 6, url: "/event/varad/varad722.jpeg" },
      { id: 7, url: "/event/varad/varad799.jpeg" },
    ],
    highlights: [
      "Key Policymakers & Industry Leaders",
      "Shri Chandrakantdada Patil Presence",
      "MLAs & Civic Dignitaries Attended",
      "Infrastructure & Real Estate Dialogue",
    ],
    results: {
      satisfaction: "100%",
      impact: "8500+ Visitors",
      media: "60+ Media Mentions",
      social: "3M+ Social Reach",
    },
  },
  {
    id: 13,
    eventName: "Darshan Raval Concert",
    clientName: "Purple Corp",
    eventDate: "10th May 2026",
    venue: "Pandit Farm, Pune",
    stalls: "NA",
    category: "Music Concert",
    description:
      "A spectacular live concert experience featuring Darshan Raval, bringing music, energy, and a memorable audience atmosphere to one of Pune’s prominent event venues.",
    video: "/event/darshan-raval/darshan-raval-1.mp4",
    poster: "/event/darshan-raval/darshan-raval-poster.webp",
    highlights: [
      "Live Performance by Darshan Raval",
      "High-Energy Concert Experience",
      "Crowd Engagement & Stage Production",
      "Hosted at Pandit Farm, Pune",
    ],
    results: {
      satisfaction: "100%",
      impact: "10-11K+ Visitors",
      media: "NA",
      social: "NA",
    },
  },
  {
    id: 14,
    eventName: "Sonu Nigam Concert",
    clientName: "Ghabad-Kund",
    eventDate: "09th May 2026",
    venue: "Pandit Farm, Pune",
    stalls: "NA",
    category: "Music Concert",
    description:
      "A grand musical evening featuring Sonu Nigam, designed to deliver a premium concert experience with soulful performances, audience connection, and memorable event execution.",
    video: "/event/sonu-nigam/sonu-nigam-1.mp4",
    poster: "/event/sonu-nigam/sonu-nigam-poster.webp",
    highlights: [
      "Live Performance by Sonu Nigam",
      "Premium Musical Experience",
      "Strong Audience Connect",
      "Hosted at Pandit Farm, Pune",
    ],
    results: {
      satisfaction: "100%",
      impact: "7-8K+ visitors",
      media: "NA",
      social: "NA",
    },
  },
];

export interface OurWorkPageData {
  eyebrow: string;
  code: string;
  watermark: string;
  headline: string;
  intro: string;
  cta: {
    eyebrow: string;
    headline: string;
    description: string;
    primaryCta: CtaAction;
    secondaryCta: CtaAction;
  };
  events: WorkItem[];
}

export const ourWorkData: OurWorkPageData = {
  eyebrow: "OUR WORK",
  code: "WRK",
  watermark: "LEGACY",
  headline: "Event & Expo Portfolio.",
  intro:
    "Formerly known as Great Media, now Prosira Adtech Pvt Ltd. Over the years, we have produced impactful exhibitions, property expos, business conclaves, and large-scale live experiences that bring brands and audiences together. Explore the milestones that built our foundation for connected global trade.",
  cta: {
    eyebrow: "PLAN WITH PROSIRA",
    headline: "Ready to Create Your Next Event?",
    description:
      "Let us design and execute high-impact exhibitions, conclaves, and trade experiences that bring your vision to life and build lasting business connections.",
    primaryCta: { label: "Plan Your Event", href: "/contact" },
    secondaryCta: { label: "Explore Our Ecosystem", href: "/ecosystem" },
  },
  events: workEvents,
};
