
"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  CORE_VALUES,
  CAPABILITIES,
  IMPACT_METRICS,
} from "./about.constants";

export function ValuesAndCapabilities() {
  const shouldReduceMotion = useReducedMotion();

  const groups = [
    {
      number: "01",
      title: "Product & Technology",
      description:
        "Understanding problems, shaping product ideas and building practical digital solutions.",
      items: [
        "Digital Product Development",
        "Web Development",
        "Product Thinking",
        "Technology Solutions",
      ].filter((item) =>
        item === "Product Thinking" || item === "Technology Solutions"
          ? true
          : CAPABILITIES.some((capability) => capability === item)
      ),
    },
    {
      number: "02",
      title: "Digital Growth & Visibility",
      description:
        "Helping brands strengthen their online presence, communicate value and reach the right audiences.",
      items: [
        "Online Visibility",
        "Digital Growth",
        "Brand Strategy",
        "SEO",
      ].filter(
        (item) =>
          item === "SEO" ||
          CAPABILITIES.some((capability) => capability === item)
      ),
    },
    {
      number: "03",
      title: "AI & Intelligent Systems",
      description:
        "Exploring and developing AI-powered products, intelligent systems and automation.",
      items: [
        "Artificial Intelligence",
        "Machine Learning",
        "Intelligent Automation",
        "n8n Workflow Automation",
      ],
    },
    {
      number: "04",
      title: "Leadership & Collaboration",
      description:
        "Building communities, leading initiatives and bringing people and technology together.",
      items: [
        "Community Building",
        "Founder Leadership",
        "Human + Technology Collaborative Intelligence (HTCI)",
      ],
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
          How I work
        </p>

        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-text-primary md:text-4xl">
          Principles. Capabilities. Impact.
        </h2>

        <p className="mt-4 text-base leading-relaxed text-text-secondary">
          I combine practical technology skills, strategic thinking
          and collaborative leadership to turn ideas into meaningful
          solutions and opportunities.
        </p>
      </motion.div>

      <div className="mt-12 border-t border-border pt-7">
        <h3 className="font-display text-lg font-semibold text-text-primary">
          Core values
        </h3>

        <div className="mt-5 flex flex-wrap gap-3">
          {CORE_VALUES.slice(0, 5).map((value, index) => (
            <motion.span
              key={value}
              initial={
                shouldReduceMotion ? false : { opacity: 0, y: 10 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.35,
                delay: shouldReduceMotion ? 0 : index * 0.06,
              }}
              className="rounded-full border border-border px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:border-primary/50 hover:text-primary"
            >
              {value}
            </motion.span>
          ))}
        </div>
      </div>

      <div className="mt-14 grid gap-4 sm:grid-cols-2">
        {groups.map((group, index) => (
          <motion.article
            key={group.number}
            initial={
              shouldReduceMotion ? false : { opacity: 0, y: 18 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.45,
              delay: shouldReduceMotion ? 0 : index * 0.08,
            }}
            className="rounded-2xl border border-border bg-surface/30 p-6"
          >
            <p className="text-sm font-semibold text-primary">
              {group.number}
            </p>

            <h3 className="mt-3 font-display text-lg font-bold text-text-primary">
              {group.title}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              {group.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-surface-secondary px-3 py-1.5 text-xs font-medium text-text-secondary"
                >
                  {item}
                </span>
              ))}
            </div>

            {group.number === "03" && (
              <p className="mt-4 text-xs leading-relaxed text-text-secondary">
                Developing expertise through continuous learning and product experimentation.
              </p>
            )}
          </motion.article>
        ))}
      </div>

      {IMPACT_METRICS.length > 0 && (
        <div className="mt-16 border-t border-border pt-10">
          <h3 className="font-display text-lg font-semibold text-text-primary">
            Selected impact
          </h3>

          <div className="mt-7 grid grid-cols-2 gap-8 sm:grid-cols-3">
            {IMPACT_METRICS.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={
                  shouldReduceMotion ? false : { opacity: 0, y: 12 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: shouldReduceMotion ? 0 : index * 0.07,
                }}
              >
                <p className="font-display text-2xl font-bold text-primary md:text-3xl">
                  {metric.value}
                </p>

                <p className="mt-2 max-w-[180px] text-sm leading-relaxed text-text-secondary">
                  {metric.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
