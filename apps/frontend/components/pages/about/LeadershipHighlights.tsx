
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { LEADERSHIP_HIGHLIGHTS } from "./about.constants";

export function LeadershipHighlights() {
  const shouldReduceMotion = useReducedMotion();

  const groups = [
    {
      title: "Entrepreneurship & Leadership",
      description: "Building teams, communities and initiatives.",
      entries: LEADERSHIP_HIGHLIGHTS.filter((entry) =>
        [
          "Founder",
          "President",
          "Senior Prefect",
        ].includes(entry.role)
      ),
    },
    {
      title: "Professional Experience",
      description: "Practical experience in technology and digital media.",
      entries: LEADERSHIP_HIGHLIGHTS.filter(
        (entry) => entry.role === "Social Media Manager"
      ),
    },
    {
      title: "Community & Development",
      description: "Learning, mentoring and contributing to the ecosystem.",
      entries: LEADERSHIP_HIGHLIGHTS.filter((entry) =>
        [
          "Community Builder",
          "Mentor, Frontend Development",
          "Fellow",
          "Full-Stack Development Student",
          "Media & Technology Volunteer",
        ].includes(entry.role)
      ),
    },
  ].filter((group) => group.entries.length > 0);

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
          Experience & leadership
        </p>

        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-text-primary md:text-4xl">
          Roles that shape my work.
        </h2>

        <p className="mt-4 font-body text-base leading-relaxed text-text-secondary">
          My experience spans technology entrepreneurship, professional
          practice, community leadership, education and mentorship.
        </p>
      </motion.div>

      <div className="mt-12 grid gap-10 md:grid-cols-2">
        {groups.map((group, groupIndex) => (
          <motion.div
            key={group.title}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: shouldReduceMotion ? 0 : groupIndex * 0.1,
            }}
            className="border-t border-border pt-5"
          >
            <h3 className="font-display text-lg font-semibold text-text-primary">
              {group.title}
            </h3>

            <p className="mt-2 text-sm text-text-secondary">
              {group.description}
            </p>

            <div className="mt-6 space-y-3">
              {group.entries.map((entry) => (
                <div
                  key={`${entry.role}-${entry.org}`}
                  className="rounded-xl border border-border bg-surface/40 p-4 transition-colors duration-300 hover:border-primary/40"
                >
                  <p className="font-display text-sm font-semibold text-text-primary">
                    {entry.role}
                  </p>

                  {entry.org && (
                    <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                      {entry.org}
                    </p>
                  )}

                  {"note" in entry && entry.note && (
                    <p className="mt-2 text-xs font-medium uppercase tracking-wide text-primary">
                      {entry.note}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
