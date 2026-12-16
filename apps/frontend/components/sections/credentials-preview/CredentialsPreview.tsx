import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CERTIFICATES_AND_LEARNING } from "@/components/pages/about/about.constants";

const FEATURED_CREDENTIAL_TITLES = [
  "Google Ads Search Certification",
  "Founder Dojo Entrepreneurship Certificate",
  "Departmental President",
  "SkillUp Imo Graduation",
] as const;

const FEATURED_CREDENTIALS = CERTIFICATES_AND_LEARNING.filter(
  (item) =>
    (FEATURED_CREDENTIAL_TITLES as readonly string[]).includes(item.title),
);

export function CredentialsPreview() {
  return (
    <section
      aria-labelledby="credentials-preview-heading"
      className="mx-auto max-w-6xl px-6 py-14 md:py-20"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
            Credentials & Recognition
          </p>

          <h2
            id="credentials-preview-heading"
            className="font-display text-3xl font-bold text-text-primary md:text-4xl"
          >
            Learning, growth and milestones.
          </h2>

          <p className="mt-3 text-sm leading-7 text-text-secondary md:text-base">
            A few milestones from my professional learning, entrepreneurship
            journey and leadership experience.
          </p>
        </div>

        <Link
          href="/about"
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-opacity hover:opacity-80"
        >
          View All Credentials
          <ArrowUpRight size={17} />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURED_CREDENTIALS.map((item) => (
          <article
            key={item.title}
            className="group overflow-hidden rounded-2xl border border-border bg-surface/30 transition-colors duration-300 hover:border-primary/40"
          >
            <a
              href={item.url || item.image}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${item.title}`}
              className="block"
            >
              <div className="relative aspect-[4/3] overflow-hidden border-b border-border bg-surface-secondary">
                <Image
                  src={item.image}
                  alt={`${item.title} - ${item.category}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-5">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-primary">
                  {item.category}
                </p>

                <h3 className="mt-2 font-display text-base font-bold leading-snug text-text-primary">
                  {item.title}
                </h3>

                {item.issuer && (
                  <p className="mt-2 text-sm text-text-secondary">
                    {item.issuer}
                  </p>
                )}
              </div>
            </a>
          </article>
        ))}
      </div>

      <div className="mt-8 text-center md:hidden">
        <Link
          href="/about"
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
        >
          Explore All Credentials
          <ArrowUpRight size={17} />
        </Link>
      </div>
    </section>
  );
}