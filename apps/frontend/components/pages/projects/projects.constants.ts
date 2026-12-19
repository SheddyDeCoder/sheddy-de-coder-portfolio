import type { CaseStudy, LearningProject } from "./projects.types";

const CONFIRMED_STACK = [
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Supabase",
  "PostgreSQL",
  "Prisma",
  "Node.js",
] as const;

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "eimb",
    title: "EIMB",
    category: "featured",
    industry: "FinTech",
    status: "Completed — Educational Simulation",
    role: [
      "Founder",
      "Product Designer",
      "UI Designer",
      "Frontend Developer",
      "Backend Developer",
      "System Architect",
      "Sole Developer",
    ],
    coverImage: "/images/projects/eimb/cover.webp",
    isRealProduct: false,
    overview:
      "EIMB (Electronic Internet Mobile Bank) is an educational digital banking simulation built to demonstrate how modern banking systems work. It was created primarily as a learning and teaching tool — helping students, aspiring developers, and technology enthusiasts understand how digital banking platforms operate behind the scenes. It is not connected to real banking infrastructure and does not process real funds.",
    whyBuilt:
      "Many people use banking apps every day without understanding how authentication, transfers, account generation, saving systems, referrals, and user management work internally. Rather than simply explaining these concepts, I wanted to build a working simulation that demonstrates the complete experience — and to show future employers, founders, and collaborators my technical direction and product-thinking process.",
    problem:
      "Learning resources often explain banking systems theoretically without showing how the complete application works. Most beginners never get the opportunity to explore the architecture of a digital banking platform.",
    solution:
      "A complete banking simulation covering authentication, user onboarding, generated account numbers, internal transfers, saving plans, a referral system, a user dashboard, an admin dashboard, and core banking workflows — without connecting to real banking infrastructure.",
    challenges:
      "Implementing a secure authentication architecture and designing realistic banking workflows. Additional production features such as email verification (Resend) are still planned.",
    currentFeatures: [
      "Authentication",
      "Dashboard",
      "Account generation",
      "Saving plans",
      "Referral system",
      "Simulated debit card",
      "Transfers",
      "Admin dashboard",
    ],
    plannedFeatures: [
      "Email verification",
      "Production polish",
      "Improved security",
      "Additional banking modules",
    ],
    outcome:
      "The project demonstrates a working understanding of fintech architecture, authentication, modern frontend/backend development, and product thinking — and serves as a practical educational resource for anyone trying to understand how digital banking platforms work.",
    targetAudience: [
      "Students",
      "Developers",
      "Recruiters",
      "FinTech companies",
      "Startup founders",
      "Technical collaborators",
    ],
    technologies: [...CONFIRMED_STACK],
    repository: {
      type: "public",
      url: "https://github.com/SheddyDeCoder/eimb-platform.git",
    },
    liveUrl: null,
    relatedSlugs: ["p2p-pay"],
  },

  {
    slug: "p2p-pay",
    title: "P2P Pay",
    category: "featured",
    industry: "FinTech / Cryptocurrency",
    status: "Mock MVP Completed — Production Platform Under Research",
    role: [
      "Co-Founder",
      "Chief Technology Officer (CTO)",
      "Project Manager",
      "Frontend Contributor",
      "Product Strategy",
    ],
    gallery: [
      {
        src: "/images/projects/p2p-pay/platform-ui.webp",
        alt: "P2P Pay mock platform interface",
      },
    ],
    coverImage: "/images/projects/p2p-pay/cover.webp",
    isRealProduct: true,
    overview:
      "P2P Pay is a peer-to-peer cryptocurrency exchange platform being developed as a real startup. The version shown here is a functional mock application built to validate the product idea, demonstrate technical capability, and support future fundraising and product development. The production version — including blockchain implementation — is currently under market research and technical planning.",
    whyBuilt:
      "Before investing significant resources into blockchain development, we wanted to validate the product concept through a working prototype. The mock platform demonstrates product vision, user experience, platform architecture, technical capability, and team execution.",
    problem:
      "Peer-to-peer cryptocurrency trading remains fragmented and difficult for many users. The project aims to simplify digital asset exchange while preparing for a scalable production platform.",
    solution:
      "A mock MVP that accurately simulates the future user experience while the production blockchain infrastructure is being prepared.",
    team:
      "Developed collaboratively with members of TechMindsVerse — CEO/Business Strategy, CTO (Shedrack Nliam), a Frontend Developer, and a Backend Developer.",
    community:
      "An active Telegram community of over 2,000 members currently performs manual peer-to-peer cryptocurrency transactions — early market validation for the platform.",
    contributions: [
      "Product architecture",
      "Technical leadership",
      "Sprint planning",
      "Frontend development",
      "Team coordination",
      "Project management",
    ],
    challenges:
      "Managing development across multiple contributors while maintaining a consistent technical vision and product architecture.",
    outcome:
      "Successfully delivered a working mock application alongside supporting documentation, research, and investor materials that will guide production development.",
    roadmap: [
      "Blockchain integration",
      "Smart contracts",
      "Wallet infrastructure",
      "Escrow system",
      "Production backend",
      "Mobile applications",
      "Regulatory compliance",
    ],
    technologies: [...CONFIRMED_STACK.filter((t) => t !== "Prisma")],
    repository: {
      type: "public",
      url: "https://github.com/SheddyDeCoder/P2P-Mock-Project.git",
    },
    liveUrl: null,
    relatedSlugs: ["eimb"],
  },

  {
    slug: "techmindsverse-os",
    title: "TechMindsVerse OS",
    category: "featured",
    status: "In Production",
    role: [
      "Founder",
      "Product Designer",
      "Frontend Developer",
      "System Architect",
    ],
    gallery: [
      {
        src: "/images/projects/techmindsverse-os/client-dashboard.webp",
        alt: "TechMindsVerse OS Client Dashboard",
      },
      {
        src: "/images/projects/techmindsverse-os/academy.webp",
        alt: "TechMindsVerse OS Academy module",
      },
    ],
    coverImage: "/images/projects/techmindsverse-os/cover.webp",
    isRealProduct: true,
    overview:
      "TechMindsVerse OS is the flagship platform of TechMindsVerse. It was inspired by real problems experienced while working with clients — many wanted visibility into how their projects were progressing rather than waiting until completion. TechMindsVerse OS is designed to provide transparency, collaboration, and management across the whole TechMindsVerse ecosystem.",
    problem:
      "Clients often want to know: what stage is my project at, what's been completed, what's happening now, and what comes next? Students need visibility into their learning journey. Mentors need management tools. The community needs a central place for updates.",
    solution:
      "A centralized operating system that lets different types of users manage and monitor their own journey within the ecosystem.",
    coreModules: [
      {
        name: "Client Dashboard",
        points: [
          "Request a build",
          "Monitor project progress",
          "Track development updates",
        ],
      },
      {
        name: "Academy",
        points: [
          "Students monitor learning progress and view their dashboard",
          "Mentors manage students and track learning",
          "Admins manage the platform",
        ],
      },
      {
        name: "Community",
        points: [
          "A space for builders, founders, students, and members",
          "Updates, announcements, events, and ecosystem news",
        ],
      },
    ],
    futureVision:
      "Future AI functionality is planned to make the platform more intelligent and improve communication and user experience. This is planned, not currently implemented.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    repository: {
      type: "public",
      url: "https://github.com/Techmindsverse/techmindsverseOs.git",
    },
    liveUrl: "https://techmindsverse-os.vercel.app",
    deployment: "Deployed on Vercel",
    documentation: ["README available", "Architecture documented"],
    relatedSlugs: ["pbos", "eimb"],
  },

  {
    slug: "pbos",
    title: "Personal Brand Operating System (PBOS)",
    category: "featured",
    status: "Completed — Live Website Built",
    role: [
      "Founder",
      "Product Owner",
      "Developer",
      "Brand Strategist",
    ],
    isRealProduct: true,
    overview:
      "The Personal Brand Operating System (PBOS) is the strategic foundation behind my personal brand. Rather than building a website first, I created an extensive PBOS document that defines every major aspect of my brand — and the website you're looking at right now was built around that strategy. This project demonstrates how strategy informs implementation.",
    solution:
      "A comprehensive brand operating system covering brand identity, positioning, messaging, design tokens, visual system, brand principles, CTA strategy, content strategy, personal positioning, portfolio structure, and brand architecture — with the website serving as its live implementation.",
    plannedFeatures: [
      "Admin dashboard",
      "Editable pages",
      "Content management",
      "Additional automation",
    ],
    outcome:
      "This website — the portfolio, digital headquarters, authority platform, and source of truth you're currently browsing — is the direct result of this project.",
    documentation: ["PBOS Master Specification (PDF)"],
    repository: {
      type: "public",
      url: "https://github.com/SheddyDeCoder/sheddy-de-coder-portfolio.git",
    },
    liveUrl: null,
    relatedSlugs: ["techmindsverse-os"],
    coverImage: "/images/projects/pbos/cover.webp",
  },

  {
    slug: "techmindsverse-website",
    title: "TechMindsVerse Official Website",
    category: "startup-collaboration",
    industry: "Technology / Digital Solutions",
    status: "Completed",
    role: [
      "Founder",
      "Product Designer",
      "Frontend Developer",
    ],
    isRealProduct: true,
    overview:
      "The official public-facing website of TechMindsVerse, a technology solutions company. It communicates the company's identity, services, projects and activities while providing visitors with a central point for discovering and engaging with the organization. This is the company's marketing website, separate from TechMindsVerse OS.",
    problem:
      "A technology company needs a clear and accessible digital presence where potential customers, collaborators, community members and other stakeholders can understand its identity, discover its offerings and connect with the organization.",
    solution:
      "A responsive company website developed to establish TechMindsVerse's digital presence and provide visitors with structured information about the organization and its activities.",
    contributions: [
      "Developed the public-facing TechMindsVerse website.",
      "Translated the company's identity and positioning into a digital experience.",
      "Implemented responsive frontend interfaces.",
      "Structured the website to communicate the company's offerings and activities.",
    ],
    outcome:
      "Delivered the official TechMindsVerse website, providing the company with a dedicated public-facing digital presence.",
    technologies: null,
    repository: {
      type: null,
      url: null,
    },
    liveUrl: "https://techmindsverse-website.vercel.app",
  },

  {
    slug: "easyfinder",
    title: "EasyFinder — Backend Architecture & Payment Infrastructure Audit",
    category: "client",
    industry: "Digital Services / FinTech",
    status: "Audit Completed",
    role: [
      "Backend Architecture Auditor",
      "Payment Infrastructure Auditor",
      "API Integration Analyst",
      "Full-Stack Engineer",
    ],
    isRealProduct: true,
    overview:
      "EasyFinder is an existing PHP-based digital services platform operated by Code Info Tech. I conducted a technical investigation of its backend architecture, payment infrastructure, wallet management system, database structure and third-party API integrations. The engagement focused on understanding the existing implementation, tracing reported payment issues and identifying areas requiring technical improvement.",
    problem:
      "The platform had payment-processing and virtual account generation issues involving multiple payment providers and separate backend services. Understanding the underlying causes required investigating an unfamiliar production codebase and tracing the relationships between application workflows, APIs and database records.",
    solution:
      "Conducted a codebase-first technical investigation covering the legacy PHP application, newer API service, Monnify virtual account generation, Paystack wallet funding, PaymentPoint webhook processing, MySQL database structures and hosting configuration. Also assessed the existing API architecture for the proposed ASB Data integration.",
    contributions: [
      "Investigated the PHP backend architecture, controllers, shared classes and Composer autoloading.",
      "Traced Monnify authentication, reserved virtual account generation and KYC validation workflows.",
      "Examined Paystack transaction initialization, payment verification and wallet-crediting operations.",
      "Reviewed PaymentPoint webhook processing, transaction matching and duplicate-credit prevention.",
      "Investigated wallet balances, payment histories and transaction relationships across relevant MySQL tables.",
      "Examined API entry points, hosting configuration and the separation between the legacy website and newer API service.",
      "Assessed the existing API architecture in preparation for ASB Data integration.",
      "Documented technical findings, potential weaknesses and areas requiring correction.",
    ],
    challenges:
      "Navigating an unfamiliar production codebase, tracing payment workflows distributed across different application components and distinguishing existing implementation issues from infrastructure and configuration problems.",
    outcome:
      "Completed the initial backend investigation and documented important findings involving Monnify account generation, Paystack wallet funding, PaymentPoint webhook validation, database relationships and API infrastructure. The engagement concluded at the investigation and audit stage. Subsequent implementation, corrections and further development remained the responsibility of Code Info Tech's backend engineering team.",
    team:
      "The platform's backend implementations were handled by Code Info Tech's backend engineers. My contribution focused on technical investigation, architecture analysis, payment workflow tracing and identifying areas requiring improvement.",
    technologies: [
      "PHP",
      "MySQL",
      "REST APIs",
      "cURL",
      "JSON",
      "Composer",
      "JavaScript",
      "cPanel",
      "Monnify",
      "Paystack",
      "PaymentPoint",
    ],
    repository: {
      type: null,
      url: null,
    },
    liveUrl: null,
  },

  {
    slug: "growthgia",
    title: "GrowthGia",
    category: "startup-collaboration",
    industry: "Logistics / E-commerce Enablement",
    role: ["Frontend Developer"],
    gallery: [
      {
        src: "/images/projects/growthgia/landing-page.webp",
        alt: "GrowthGia Landing Page",
      },
      {
        src: "/images/projects/growthgia/blog-page.webp",
        alt: "GrowthGia Blog Page",
      },
    ],
    coverImage: "/images/projects/growthgia/cover.webp",
    isRealProduct: true,
    overview:
      "GrowthGia is a logistics startup focused on helping businesses sell products online through digital storefronts and unique links that simplify selling. This case study focuses on my contribution as a frontend developer, not GrowthGia's full business model — visit the official platform to learn more about GrowthGia itself.",
    contributions: [
      "Implemented UI/UX designs created by the project's UI/UX designers into responsive frontend interfaces",
      "Did not create the UI/UX designs — translated approved designs into working web pages",
    ],
    pagesBuilt: [
      "Landing / Home Page",
      "Blog Page",
      "Contact Page",
      "Merchant Page",
    ],
    team:
      "GrowthGia was developed collaboratively across multiple developers. Other frontend developers implemented the remaining pages, and the core application was built by other members of the team.",
    outcome:
      "This project demonstrates the ability to work within an existing product, collaborate with other developers, implement designs accurately, and deliver production-ready frontend interfaces.",
    technologies: null,
    repository: {
      type: "public",
      url: null,
    },
    liveUrl: "https://growthgia.com",
  },

  {
    slug: "kenlight-mercy",
    title: "Kenlight Mercy Portfolio",
    category: "client",
    status: "Completed",
    role: ["Frontend Developer"],
    gallery: [
      {
        src: "/images/projects/kenlight-mercy-portfolio/portfolio-home.webp",
        alt: "Kenlight Mercy Portfolio Home",
      },
      {
        src: "/images/projects/kenlight-mercy-portfolio/portfolio-about.webp",
        alt: "Kenlight Mercy Portfolio About",
      },
    ],
    coverImage: "/images/projects/kenlight-mercy-portfolio/cover.webp",
    isRealProduct: true,
    overview:
      "A professional portfolio website built for a client — Kenlight Mercy. This project demonstrates the ability to understand client requirements and deliver a responsive, production-ready website. Unlike the founder-led products above, this was a client deliverable focused on performance, responsiveness, and personal branding.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    repository: {
      type: "public",
      url: "https://github.com/SheddyDeCoder",
    },
    liveUrl: "https://www.kenlight.org/",
  },
];

export const LEARNING_PROJECTS: LearningProject[] = [
  {
    name: "Profile Generator",
    purpose: [
      "Practice API integration",
      "Learn fetching external data",
    ],
    repository: "https://github.com/SheddyDeCoder/profile-generator.git",
  },
  {
    name: "Daily Motiv8",
    purpose: [
      "Practice frontend logic",
      "Generate motivational quotes",
    ],
    repository: "https://github.com/SheddyDeCoder/Daily-Motiv8.git",
  },
  {
    name: "Personal Portfolio Website (Learning Project)",
    purpose: [
      "Learn complete portfolio development",
      "Practice component architecture",
      "Integrate external services",
    ],
    integrations: ["Formspree", "Slider.js"],
    repository: "https://github.com/SheddyDeCoder/Shedrack-Nliam.git",
  },
  {
    name: "DevMe",
    purpose: [
      "Small developer profile application",
      "Practice frontend development",
      "Showcase technology stack",
    ],
    repository: "https://github.com/SheddyDeCoder/DEV-ME.git",
  },
  {
    name: "Mini Blog",
    purpose: [
      "Practice blog architecture",
      "Content rendering",
      "Frontend development",
    ],
    repository: "https://github.com/SheddyDeCoder/my-blog.git",
  },
];

export const CATEGORY_LABELS: Record<string, string> = {
  featured: "Featured Products",
  "startup-collaboration": "Startup & Team Contributions",
  client: "Client Projects",
};