"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { CERTIFICATES_AND_LEARNING } from "./about.constants";

export function CertificatesAndLearning() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="w-full max-w-none px-0 py-12 md:py-16">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
          Credentials & recognition
        </p>

        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-text-primary md:text-4xl">
          Learning, leadership and milestones.
        </h2>

        <p className="mt-4 font-body text-base leading-relaxed text-text-secondary">
          A collection of professional certifications, educational
          experiences, leadership recognition, mentorship and speaking
          engagements that reflect my continuous growth and contribution.
        </p>
      </motion.div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {CERTIFICATES_AND_LEARNING.map((item, index) => (
          <motion.article
            key={item.title}
            initial={
              shouldReduceMotion ? false : { opacity: 0, y: 18 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.45,
              delay: shouldReduceMotion ? 0 : index * 0.06,
            }}
            className="group overflow-hidden rounded-2xl border border-border bg-surface/30 transition-colors duration-300 hover:border-primary/40"
          >
            {/* IMAGE / FLYER */}
            <div className="relative aspect-[4/3] overflow-hidden border-b border-border bg-surface-secondary">
              {item.image ? (
                <Image
                  src={item.image}
                  alt={`${item.title} - ${item.category}`}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-background text-primary">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-7 w-7"
                      aria-hidden="true"
                    >
                      <path
                        d="M12 3.5L14.6 8.8L20.5 9.6L16.25 13.7L17.25 19.5L12 16.75L6.75 19.5L7.75 13.7L3.5 9.6L9.4 8.8L12 3.5Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>

                  <p className="text-xs font-medium text-text-secondary">
                    Image will be added
                  </p>
                </div>
              )}

              <span className="absolute left-4 top-4 rounded-full border border-border bg-background/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-text-secondary">
                {item.category}
              </span>
            </div>

            {/* DETAILS */}
            <div className="p-5 md:p-6">
              <h3 className="font-display text-lg font-bold leading-snug text-text-primary">
                {item.title}
              </h3>

              {item.issuer && (
                <p className="mt-2 text-sm font-medium text-text-secondary">
                  {item.issuer}
                </p>
              )}

              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                {item.description}
              </p>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
                {item.date ? (
                  <span className="text-xs text-text-secondary">
                    {item.date}
                  </span>
                ) : (
                  <span />
                )}

                {item.url || item.image ? (
                  <a
                    href={item.url || item.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-primary transition-colors hover:text-text-primary"
                  >
                    {item.url ? item.linkLabel : "View Image"}

                    <span aria-hidden="true">↗</span>
                  </a>
                ) : null}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}