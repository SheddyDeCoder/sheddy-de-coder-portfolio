
"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const PROCESS_STEPS = [
  {
    title: "Discovery",
    description:
      "Understand your goals, challenges, audience, and what success should look like.",
  },
  {
    title: "Research",
    description:
      "Explore your users, market, existing solutions, and the opportunities worth pursuing.",
  },
  {
    title: "Strategy",
    description:
      "Define the right solution, project scope, priorities, and delivery plan.",
  },
  {
    title: "Design",
    description:
      "Structure the experience and create an interface that is clear, useful, and intuitive.",
  },
  {
    title: "Development",
    description:
      "Build, integrate, and test the solution with attention to quality and performance.",
  },
  {
    title: "Launch",
    description:
      "Deploy the solution, review its functionality, and prepare it for real-world use.",
  },
  {
    title: "Growth & Support",
    description:
      "Improve search visibility, monitor performance, and identify opportunities for continued improvement.",
  },
] as const;

export function ServiceProcess() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const updateActiveIndex = () => {
    const container = scrollRef.current;
    if (!container) return;

    const steps = Array.from(
      container.querySelectorAll<HTMLElement>("[data-process-step]")
    );

    if (!steps.length) return;

    const containerLeft = container.getBoundingClientRect().left;

    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    steps.forEach((step, index) => {
      const distance = Math.abs(
        step.getBoundingClientRect().left - containerLeft
      );

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex(closestIndex);
  };

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    container.addEventListener("scroll", updateActiveIndex, {
      passive: true,
    });

    window.addEventListener("resize", updateActiveIndex);

    return () => {
      container.removeEventListener("scroll", updateActiveIndex);
      window.removeEventListener("resize", updateActiveIndex);
    };
  }, []);

  const scrollToStep = (index: number) => {
    const container = scrollRef.current;
    if (!container) return;

    const steps = Array.from(
      container.querySelectorAll<HTMLElement>("[data-process-step]")
    );

    steps[index]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "start",
    });

    setActiveIndex(index);
  };

  const scrollToDirection = (direction: "previous" | "next") => {
    const nextIndex =
      direction === "next"
        ? Math.min(activeIndex + 1, PROCESS_STEPS.length - 1)
        : Math.max(activeIndex - 1, 0);

    scrollToStep(nextIndex);
  };

  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-body text-sm font-semibold uppercase tracking-[0.16em] text-primary">
              How We Work
            </p>

            <h2 className="mt-3 font-display text-2xl font-bold text-text-primary md:text-3xl">
              A Clear Process. Meaningful Results.
            </h2>

            <p className="mt-4 font-body text-base leading-7 text-text-secondary">
              Every successful project starts with understanding the problem.
              From discovery and strategy to implementation and launch, each
              stage is guided by your goals and the outcome we want to achieve.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-body text-xs font-medium tabular-nums text-text-secondary">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(PROCESS_STEPS.length).padStart(2, "0")}
            </span>

            <div className="hidden items-center gap-2 md:flex">
              <button
                type="button"
                onClick={() => scrollToDirection("previous")}
                disabled={activeIndex === 0}
                aria-label="Previous process step"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-text-primary transition hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-30"
              >
                ←
              </button>

              <button
                type="button"
                onClick={() => scrollToDirection("next")}
                disabled={activeIndex === PROCESS_STEPS.length - 1}
                aria-label="Next process step"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-text-primary transition hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-30"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="relative mt-12 overflow-x-auto pb-6 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label="Project delivery process"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 left-0 top-0 z-10 w-8 bg-gradient-to-r from-background to-transparent md:w-16"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 right-0 top-0 z-10 w-12 bg-gradient-to-l from-background to-transparent md:w-24"
        />

        <ol className="flex min-w-max px-6 md:px-[max(1.5rem,calc((100vw-72rem)/2))]">
          {PROCESS_STEPS.map((step, index) => {
            const isActive = index === activeIndex;
            const isLast = index === PROCESS_STEPS.length - 1;

            return (
              <motion.li
                key={step.title}
                data-process-step
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(index * 0.05, 0.3),
                  ease: "easeOut",
                }}
                className="flex snap-start items-start"
              >
                <button
                  type="button"
                  onClick={() => scrollToStep(index)}
                  className="group w-[260px] text-left md:w-[300px]"
                  aria-label={`Go to ${step.title}`}
                  aria-current={isActive ? "step" : undefined}
                >
                  <span
                    className={[
                      "flex h-10 w-10 items-center justify-center rounded-full border font-display text-sm font-semibold transition-all duration-300",
                      isActive
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-primary/40 text-primary group-hover:border-primary",
                    ].join(" ")}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <p
                    className={[
                      "mt-5 font-display text-base font-semibold transition-colors duration-300 md:text-lg",
                      isActive
                        ? "text-text-primary"
                        : "text-text-secondary group-hover:text-text-primary",
                    ].join(" ")}
                  >
                    {step.title}
                  </p>

                  <p className="mt-2 max-w-[240px] font-body text-sm leading-6 text-text-secondary">
                    {step.description}
                  </p>
                </button>

                {!isLast && (
                  <div
                    aria-hidden="true"
                    className="mt-5 flex w-16 items-center md:w-24"
                  >
                    <span className="h-px w-full bg-border" />
                    <span className="-ml-1 text-xs text-border">→</span>
                  </div>
                )}
              </motion.li>
            );
          })}
        </ol>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
        <div className="flex items-center gap-1.5" aria-label="Process progress">
          {PROCESS_STEPS.map((step, index) => (
            <span
              key={step.title}
              className={[
                "h-1 rounded-full transition-all duration-300",
                index === activeIndex ? "w-6 bg-primary" : "w-2 bg-border",
              ].join(" ")}
            />
          ))}
        </div>

        <p className="font-body text-xs text-text-secondary md:hidden">
          Swipe to explore →
        </p>

        <p className="hidden font-body text-xs text-text-secondary md:block">
          Scroll through the process →
        </p>
      </div>
    </section>
  );
}
