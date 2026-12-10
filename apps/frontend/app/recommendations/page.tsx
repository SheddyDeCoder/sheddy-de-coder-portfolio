
import type { Metadata } from "next";
import { RecommendationForm } from "@/components/sections/trust-social-proof/RecommendationForm";

export const metadata: Metadata = {
  title: "Write a Recommendation | Shedrack Nliam",
  description:
    "Share your experience working, collaborating, or connecting with Shedrack Nliam (Sheddy De Coder).",
  alternates: {
    canonical: "/recommendations",
  },
  openGraph: {
    title: "Write a Recommendation | Sheddy De Coder",
    description:
      "Share your experience with Shedrack Nliam.",
    url: "/recommendations",
    type: "website",
  },
};

export default function RecommendationsPage() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 py-16 md:py-24">
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
          Your Experience Matters
        </p>

        <h1 className="font-display text-3xl font-bold text-text-primary md:text-5xl">
          Share Your Experience
        </h1>

        <p className="mt-5 text-sm leading-7 text-text-secondary md:text-base">
          Have we worked together, collaborated, connected through a
          community, or shared an experience? I'd appreciate hearing your
          perspective. Your recommendation will be reviewed before it appears
          publicly.
        </p>
      </div>

      <RecommendationForm />
    </main>
  );
}
