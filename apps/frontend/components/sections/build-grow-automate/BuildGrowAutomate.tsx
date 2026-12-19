import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Search,
  Workflow,
} from "lucide-react";

const capabilities = [
  {
    title: "Build",
    description:
      "Websites, web applications and digital products that establish your online presence, serve customers and turn ideas into useful digital experiences.",
    icon: Code2,
  },
  {
    title: "Grow",
    description:
      "Search engine optimization (SEO), digital visibility and AI search visibility strategies that help people discover and trust your business online.",
    icon: Search,
  },
  {
    title: "Automate",
    description:
      "Business process automation, workflow integration and intelligent systems that reduce repetitive tasks, streamline operations and save time.",
    icon: Workflow,
  },
] as const;

export function BuildGrowAutomate() {
  return (
    <section
      aria-labelledby="build-grow-automate"
      className="mx-auto max-w-6xl px-6 py-14 md:py-20"
    >
      <div className="mb-8 max-w-2xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
          What I Help You Do
        </p>

        <h2
          id="build-grow-automate"
          className="font-display text-3xl font-bold text-text-primary md:text-4xl"
        >
          Build. Grow. Automate.
        </h2>

        <p className="mt-3 text-sm leading-7 text-text-secondary md:text-base">
          Practical technology and digital solutions to help you build,
          strengthen your online presence and operate more efficiently.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {capabilities.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-primary/40"
            >
              <Icon
                size={24}
                strokeWidth={1.8}
                aria-hidden="true"
                className="mb-6 text-primary"
              />

              <h3 className="font-display text-xl font-semibold text-text-primary">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-text-secondary">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>

      <Link
        href="/work-with-me"
        className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        Explore Services
        <ArrowUpRight size={17} aria-hidden="true" />
      </Link>
    </section>
  );
}