"use client";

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
          Certifications & learning
        </p>

        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-text-primary md:text-4xl">
          Always learning. Always growing.
        </h2>

        <p className="mt-4 font-body text-base leading-relaxed text-text-secondary">
          A collection of certifications and learning experiences
          that continue to shape my knowledge, professional practice
          and approach to building meaningful solutions.
        </p>
      </motion.div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {CERTIFICATES_AND_LEARNING.map((certificate, index) => (
          <motion.article
            key={certificate.title}
            initial={
              shouldReduceMotion ? false : { opacity: 0, y: 18 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.45,
              delay: shouldReduceMotion ? 0 : index * 0.07,
            }}
            className="group overflow-hidden rounded-2xl border border-border bg-surface/30 transition-colors duration-300 hover:border-primary/40"
          >
            <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden border-b border-border bg-surface-secondary">
              <div className="flex flex-col items-center gap-3 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-background text-primary transition-transform duration-300 group-hover:-translate-y-1">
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

                <div>
                  <p className="text-sm font-semibold text-text-primary">
                    Certificate preview
                  </p>
                  <p className="mt-1 text-xs text-text-secondary">
                    Image will be added
                  </p>
                </div>
              </div>

              <span className="absolute right-4 top-4 rounded-full border border-border bg-background/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-text-secondary">
                Preview pending
              </span>
            </div>

            <div className="p-5 md:p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                {certificate.category}
              </p>

              <h3 className="mt-3 font-display text-lg font-bold leading-snug text-text-primary">
                {certificate.title}
              </h3>

              <p className="mt-2 text-sm font-medium text-text-secondary">
                {certificate.issuer}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                {certificate.description}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}