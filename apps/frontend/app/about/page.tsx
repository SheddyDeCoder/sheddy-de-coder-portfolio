import type { Metadata } from "next";
import {
  AboutHero,
  JourneyTimeline,
  LeadershipHighlights,
  ProfessionalExperience,
  CertificatesAndLearning,
  ValuesAndCapabilities,
  CareerHighlights,
  AboutCTA,
  FounderProfileSidebar,
} from "@/components/pages/about";

export const metadata: Metadata = {
  title: "About Shedrack Nliam",
  description:
    "Discover the story of Shedrack Nliam (Sheddy De Coder), a technology founder and digital solutions strategist. Explore his journey through technology, entrepreneurship, digital media, leadership, and founding TechMindsVerse.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Shedrack Nliam | Sheddy De Coder",
    description:
      "The story, experience, and vision behind Sheddy De Coder — technology founder and digital solutions strategist.",
    url: "/about",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-12 md:py-16">
      <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-[minmax(260px,0.85fr)_minmax(0,1.6fr)] md:gap-16 lg:gap-20">
        <FounderProfileSidebar />

        <div className="min-w-0">
          <AboutHero />
          <CertificatesAndLearning />
          <JourneyTimeline />
          <LeadershipHighlights />
          <ProfessionalExperience />
         <ValuesAndCapabilities />
         <CareerHighlights />
         <AboutCTA />
        </div>
      </div>
    </main>
  );
}
