
import Link from "next/link";

export function RecommendationSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-14 md:py-20">
      <div className="relative overflow-hidden rounded-2xl border border-border bg-surface p-8 md:p-12">
        <div className="relative z-10 max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
            Your Perspective Matters
          </p>

          <h2 className="font-display text-3xl font-bold leading-tight text-text-primary md:text-4xl">
            Have We Worked, Built or Connected Together?
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-text-secondary md:text-base">
            Whether we've collaborated on a project, worked within a team,
            connected through TechMindsVerse, or shared an experience, I'd
            appreciate hearing your perspective.
          </p>

          <Link
            href="/recommendations"
            className="mt-7 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Write a Recommendation
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -right-4 font-serif text-[15rem] leading-none text-primary/5"
        >
          “
        </span>
      </div>
    </section>
  );
}
