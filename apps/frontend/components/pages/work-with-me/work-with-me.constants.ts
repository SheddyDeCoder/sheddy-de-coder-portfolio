
import type { FixedPriceServiceKey } from "./work-with-me.config";

export const POSITIONING = {
  heading: "Build Useful Digital Products. Grow Your Digital Presence.",
  body: "I work with founders, startups, businesses, and personal brands to turn ideas and business challenges into practical digital solutions. From product development and professional websites to search visibility and workflow automation, I help make technology useful and businesses easier to discover.",
} as const;

export const BUILD_GROW = {
  build: {
    label: "BUILD",
    heading: "Turn ideas and business challenges into digital solutions.",
    description:
      "From professional websites and landing pages to applications, MVPs, and custom digital products, I help shape ideas, design user experiences, and build solutions around real needs.",
  },
  grow: {
    label: "GROW",
    heading: "Make your brand and business easier to discover.",
    description:
      "Through technical SEO, search optimization, digital positioning, and GEO/AI visibility foundations, I help businesses improve how they appear in search, communicate their value, and earn trust online.",
  },
} as const;

export const PRIMARY_SERVICE = {
  name: "Product Development",
  note: "For founders and teams turning ideas, business challenges, or opportunities into useful digital products.",
} as const;

export interface FixedPriceService {
  key: FixedPriceServiceKey;
  title: string;
  description: string;
  priceLabel: string;
}

export const FIXED_PRICE_SERVICES: FixedPriceService[] = [
  {
    key: "productDevelopment",
    title: "Product Development",
    description:
      "Take a product idea from concept to implementation through product strategy, design, development, and launch.",
    priceLabel: "₦1m+ / $1,000+",
  },
  {
    key: "webDevelopment",
    title: "Web Development",
    description:
      "Build professional, responsive websites and web applications that communicate your value and support your business goals.",
    priceLabel: "₦500k+ / $500+",
  },
  {
    key: "seoSearchVisibility",
    title: "SEO & Search Visibility",
    description:
      "Improve your website's discoverability through technical SEO, search optimization, indexing, and visibility strategy.",
    priceLabel: "₦150k+ / $150+",
  },
  {
    key: "personalBrandWebsites",
    title: "Personal Brand Websites",
    description:
      "Create a professional digital home that presents your expertise, experience, projects, and services while making it easier for people to connect with you.",
    priceLabel: "₦350k+ / $350+",
  },
  {
    key: "landingPages",
    title: "Landing Pages",
    description:
      "Build focused landing pages that communicate your offer, reach the right audience, and guide visitors toward a clear action.",
    priceLabel: "₦150k+ / $150+",
  },
] as const;

export const SERVICE_PROCESS = [
  "Idea",
  "Research",
  "Product Strategy",
  "Product Design",
  "Implementation",
  "SEO",
  "Visibility",
] as const;

export const WHO_I_WORK_WITH = [
  "Founders",
  "Startups",
  "Businesses",
  "Personal Brands",
  "Organizations",
] as const;

export const WHO_I_WORK_WITH_NOTE =
  "Based in Nigeria. Available for remote collaboration worldwide.";

export const SUPPORTING_CAPABILITIES = [
  "Product Strategy",
  "Product Design",
  "Technical Consulting",
  "AI & Automation",
  "Workflow Automation",
  "Brand Positioning",
  "Media & Creative Support",
  "Church Technology",
] as const;

export const TOOLS_INVENTORY = {
  "Product & Development": [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
  ],
  "Data & Backend": [
    "Supabase",
    "PostgreSQL",
    "Prisma",
  ],
  "Design & Creative": [
    "Figma",
    "Canva",
    "CapCut",
  ],
  "SEO & Analytics": [
    "Google Search Console",
    "Google Analytics",
    "Google Ads",
    "Google Business Profile",
    "Bing Webmaster Tools",
    "Google Ad Manager",
  ],
} as const;

export const MENTORSHIP = {
  heading: "Mentorship",
  description:
    "Application-based mentorship and educational collaborations, with free or paid arrangements depending on the scope and circumstances.",
  ctaLabel: "Apply for Mentorship",
} as const;
