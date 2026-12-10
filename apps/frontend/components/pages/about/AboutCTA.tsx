
import Link from "next/link";
import { Button } from "@sheddy/ui";
import { BOOKING_LINKS } from "@/components/shared/booking";

export function AboutCTA() {
  return (
    <section className="w-full max-w-none px-0 py-12 text-center md:py-16">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
        Let's build something meaningful
      </p>

      <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-bold tracking-tight text-text-primary md:text-4xl">
        Have an idea, a challenge or an opportunity worth exploring?
      </h2>

      <p className="mx-auto mt-5 max-w-xl font-body text-base leading-relaxed text-text-secondary">
        I work with founders, businesses and organizations to build
        digital products, strengthen online visibility and turn ideas
        into practical technology solutions. I'm also open to
        strategic partnerships and meaningful conversations.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        {BOOKING_LINKS.scheduler ? (
          <Button size="lg" asChild>
            <a
              href={BOOKING_LINKS.scheduler}
              target="_blank"
              rel="noopener noreferrer"
            >
              Schedule a Conversation
            </a>
          </Button>
        ) : (
          <Button size="lg" asChild>
            <Link href="/contact">Start a Conversation</Link>
          </Button>
        )}

        <Button asChild variant="outline" size="lg">
          <Link href="/work-with-me">Explore My Services</Link>
        </Button>
      </div>
    </section>
  );
}
