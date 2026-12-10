
"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  SOCIAL_MEDIA_EXPERIENCE,
  SOCIAL_MEDIA_RESPONSIBILITIES,
  MEDIA_AV_EXPERIENCE,
} from "./about.constants";

export function ProfessionalExperience() {
  const shouldReduceMotion = useReducedMotion();

  const capabilities = [
    {
      number: "01",
      title: "Digital Growth & Brand Communications",
      description:
        "Helping organizations and businesses strengthen their digital presence through strategic content, audience engagement, brand communication and organic growth.",
      items: SOCIAL_MEDIA_RESPONSIBILITIES,
    },
    {
      number: "02",
      title: "Media & Technical Production",
      description:
        "Supporting events, presentations and media operations through visual production, live streaming and practical audiovisual technology.",
      items: MEDIA_AV_EXPERIENCE,
    },
  ];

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
          Beyond product development
        </p>

        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-text-primary md:text-4xl">
          Where technology meets communication.
        </h2>

        <p className="mt-4 font-body text-base leading-relaxed text-text-secondary">
          My experience extends beyond building digital products.
          I've worked across digital communications, brand growth
          and technical media production — connecting technology
          with the people and organizations it serves.
        </p>
      </motion.div>

      <div className="mt-12">
        <div className="max-w-xl">
          <h3 className="font-display text-lg font-semibold text-text-primary">
            Organizations & Engagements
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-text-secondary">
            Selected organizations, communities and independent client
            engagements I've contributed to.
          </p>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SOCIAL_MEDIA_EXPERIENCE.map((entry, index) => (
            <motion.div
              key={entry.org}
              initial={
                shouldReduceMotion ? false : { opacity: 0, y: 16 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: shouldReduceMotion ? 0 : index * 0.05,
              }}
              className="rounded-xl border border-border bg-surface/40 p-4 transition-colors duration-300 hover:border-primary/40"
            >
              <p className="text-sm font-semibold leading-relaxed text-text-primary">
                {entry.org}
              </p>

              {"note" in entry && entry.note && (
                <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                  {entry.note}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {capabilities.map((category, index) => (
          <motion.article
            key={category.number}
            initial={
              shouldReduceMotion ? false : { opacity: 0, y: 20 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: shouldReduceMotion ? 0 : index * 0.1,
            }}
            className="rounded-2xl border border-border bg-surface/30 p-6 md:p-7"
          >
            <p className="font-display text-sm font-semibold text-primary">
              {category.number}
            </p>

            <h3 className="mt-3 font-display text-xl font-bold text-text-primary">
              {category.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-text-secondary">
              {category.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {category.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-border px-3 py-1.5 text-xs font-medium text-text-secondary"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
