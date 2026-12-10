"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ABOUT_HERO } from "./about.constants";

export function AboutHero() {
  const shouldReduceMotion = useReducedMotion();

  const reveal = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 18,
    },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <section className="pb-16 md:pb-20">
      <motion.div
        initial={shouldReduceMotion ? false : "hidden"}
        animate="visible"
        variants={reveal}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <p className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          {ABOUT_HERO.eyebrow}
        </p>

        <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
          Building technology.
          <span className="mt-1 block text-primary">
            Creating impact.
          </span>
        </h1>

        <p className="mt-6 max-w-2xl font-body text-lg font-medium leading-relaxed text-text-primary">
          I'm Shedrack Nliam, professionally known as Sheddy De Coder.
          A technology founder, product builder and digital solutions
          strategist.
        </p>

        <p className="mt-4 max-w-2xl font-body text-base leading-8 text-text-secondary">
          I build digital products, solve practical problems and help
          businesses grow through technology. I lead TechMindsVerse,
          an emerging ecosystem connecting people, ideas and technology.
        </p>
      </motion.div>

      <div className="mt-12 space-y-10">
        {[
          ABOUT_HERO.whoAmI,
          ABOUT_HERO.whyIBuild,
          ABOUT_HERO.whereAmIGoing,
        ].map((chapter, index) => (
          <motion.article
            key={chapter.question}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: shouldReduceMotion ? 0 : index * 0.08,
            }}
            className="border-t border-border pt-6"
          >
            <p className="font-display text-sm font-semibold uppercase tracking-wide text-primary">
              0{index + 1} / {chapter.question}
            </p>

            <p className="mt-4 max-w-2xl font-body text-base leading-8 text-text-secondary">
              {chapter.answer}
            </p>
          </motion.article>
        ))}
      </div>

      <motion.blockquote
        initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mt-12 border-l-2 border-primary py-2 pl-6"
      >
        <p className="font-display text-xl font-medium leading-relaxed text-text-primary md:text-2xl">
          {ABOUT_HERO.philosophyQuote}
        </p>
      </motion.blockquote>
    </section>
  );
}
