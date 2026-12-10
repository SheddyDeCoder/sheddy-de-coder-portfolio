
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { JOURNEY_TIMELINE } from "./about.constants";

export function JourneyTimeline() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="w-full max-w-none px-0 py-12 md:py-16">
      <div className="max-w-2xl">
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-sm font-semibold uppercase tracking-[0.18em] text-primary"
        >
          The journey
        </motion.p>

        <motion.h2
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-3 font-display text-3xl font-bold tracking-tight text-text-primary md:text-4xl"
        >
          From learning to building.
        </motion.h2>

        <p className="mt-4 max-w-xl font-body text-base leading-relaxed text-text-secondary">
          Key milestones in my development as a technology professional,
          product builder and founder.
        </p>
      </div>

      <div className="relative mt-14">
        {/* Timeline track */}
        <div className="absolute bottom-0 left-[7px] top-2 w-px bg-border" />

        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: shouldReduceMotion ? 0 : 1.2,
            ease: "easeInOut",
          }}
          style={{ transformOrigin: "top" }}
          className="absolute left-[7px] top-2 h-full w-px bg-primary"
        />

        <div className="space-y-10">
          {JOURNEY_TIMELINE.map((entry, index) => (
            <motion.article
              key={entry.year}
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, x: 18 }
              }
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.5,
                delay: shouldReduceMotion ? 0 : index * 0.08,
                ease: "easeOut",
              }}
              className="relative grid grid-cols-[16px_1fr] gap-6"
            >
              <span className="relative z-10 mt-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-primary bg-background">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              </span>

              <div className="pb-1">
                <p className="font-display text-sm font-bold tracking-wide text-primary">
                  {entry.year}
                </p>

                <p className="mt-2 max-w-2xl font-body text-base leading-relaxed text-text-secondary">
                  {entry.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

