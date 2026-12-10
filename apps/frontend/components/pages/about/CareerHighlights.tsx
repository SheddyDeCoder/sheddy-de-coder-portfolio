
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CAREER_HIGHLIGHTS } from "./about.constants";

const ACHIEVEMENTS = [
  {
    number: "01",
    label: "Technology Entrepreneurship",
    title: "Building TechMindsVerse",
    description:
      "Founded and lead a growing technology community of 109+ members, bringing people together around learning, collaboration, innovation and meaningful technology.",
  },
  {
    number: "02",
    label: "Product Development",
    title: "Developing EIMB",
    description:
      "Leading the development of a digital banking product, working across product design, application architecture, authentication, account management, administrative workflows and transaction experiences.",
  },
  {
    number: "03",
    label: "Founder Development",
    title: "Founder Dojo Fellow",
    description:
      "Selected among 100 participants and progressed to a group of fewer than 50 during the Opportunity Dojo phase, gaining practical exposure to entrepreneurship, opportunity discovery and venture building.",
  },
  {
    number: "04",
    label: "Community & Mentorship",
    title: "Mentoring Emerging Developers",
    description:
      "Mentored three aspiring frontend developers through practical guidance, learning support and encouragement as they developed their technical skills.",
  },
];

export function CareerHighlights() {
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
          Selected achievements
        </p>

        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-text-primary md:text-4xl">
          Ideas turned into action.
        </h2>

        <p className="mt-4 text-base leading-relaxed text-text-secondary">
          A selection of initiatives, products and experiences that
          demonstrate my approach to building and creating opportunities.
        </p>
      </motion.div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {ACHIEVEMENTS.map((achievement, index) => (
          <motion.article
            key={achievement.number}
            initial={
              shouldReduceMotion ? false : { opacity: 0, y: 20 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: shouldReduceMotion ? 0 : index * 0.08,
            }}
            className="group rounded-2xl border border-border bg-surface/30 p-6 transition-colors duration-300 hover:border-primary/40 md:p-7"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-display text-sm font-semibold text-primary">
                {achievement.number}
              </span>

              <span className="text-right text-xs font-medium uppercase tracking-wide text-text-secondary">
                {achievement.label}
              </span>
            </div>

            <h3 className="mt-8 font-display text-xl font-bold text-text-primary transition-colors group-hover:text-primary">
              {achievement.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-text-secondary">
              {achievement.description}
            </p>
          </motion.article>
        ))}
      </div>

      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mt-12 rounded-2xl border-l-2 border-primary bg-surface/30 p-6 md:p-8"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          My philosophy
        </p>

        <p className="mt-3 max-w-3xl font-display text-lg font-medium leading-relaxed text-text-primary md:text-xl">
          {CAREER_HIGHLIGHTS.corePhilosophy}
        </p>
      </motion.div>
    </section>
  );
}
