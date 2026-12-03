
import Link from "next/link";
import { Button } from "@sheddy/ui";
import { MENTORSHIP } from "./work-with-me.constants";

export function MentorshipCTA() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12 md:py-16">
      <div className="rounded-2xl border border-border bg-surface/40 px-6 py-10 text-center md:px-12 md:py-14">
        <p className="font-body text-sm font-semibold uppercase tracking-[0.16em] text-primary">
          Learning & Collaboration
        </p>

        <h2 className="mt-3 font-display text-2xl font-bold text-text-primary md:text-3xl">
          {MENTORSHIP.heading}
        </h2>

        <p className="mx-auto mt-4 max-w-xl font-body text-base leading-7 text-text-secondary">
          I welcome opportunities to share knowledge, support emerging
          builders, and collaborate on educational initiatives.
        </p>

        <p className="mx-auto mt-3 max-w-xl font-body text-sm leading-6 text-text-secondary">
          {MENTORSHIP.description}
        </p>

        <Button asChild size="lg" className="mt-8">
          <Link href="/contact">{MENTORSHIP.ctaLabel}</Link>
        </Button>
      </div>
    </section>
  );
}
