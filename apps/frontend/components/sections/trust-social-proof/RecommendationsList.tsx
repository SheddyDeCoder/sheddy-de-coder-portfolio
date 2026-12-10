
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import type { Recommendation } from "./trust-social-proof.types";

export function RecommendationsList() {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const sectionRef = useRef<HTMLDivElement>(null);
  const isVisibleRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    let isMounted = true;

    async function loadRecommendations() {
      try {
        const supabase = createSupabaseBrowserClient();

        const { data, error } = await supabase
          .from("recommendations")
          .select(
            "id, name, position, organization, message, relationship, created_at",
          )
          .eq("status", "approved")
          .order("created_at", { ascending: false });

        if (error) throw error;

        if (isMounted) {
          setRecommendations((data ?? []) as Recommendation[]);
        }
      } catch (error) {
        console.error("Could not load recommendations:", error);

        if (isMounted) {
          setHasError(true);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadRecommendations();

    return () => {
      isMounted = false;
    };
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((current) =>
      current === recommendations.length - 1 ? 0 : current + 1,
    );
  }, [recommendations.length]);

  const showPrevious = useCallback(() => {
    setActiveIndex((current) =>
      current === 0 ? recommendations.length - 1 : current - 1,
    );
  }, [recommendations.length]);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section || recommendations.length <= 1 || prefersReducedMotion) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.45 },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, [recommendations.length, prefersReducedMotion]);

  useEffect(() => {
    if (
      recommendations.length <= 1 ||
      isPaused ||
      prefersReducedMotion
    ) {
      return;
    }

    const interval = window.setInterval(() => {
      if (isVisibleRef.current && !document.hidden) {
        showNext();
      }
    }, 6000);

    return () => window.clearInterval(interval);
  }, [
    recommendations.length,
    isPaused,
    prefersReducedMotion,
    showNext,
  ]);

  if (isLoading) {
    return (
      <p className="text-sm text-text-secondary" aria-live="polite">
        Loading recommendations...
      </p>
    );
  }

  if (hasError) {
    return (
      <p className="text-sm text-text-secondary">
        Recommendations are temporarily unavailable.
      </p>
    );
  }

  if (recommendations.length === 0) {
    return null;
  }

  const activeRecommendation = recommendations[activeIndex];

  const motionVariants = prefersReducedMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
      }
    : {
        initial: { opacity: 0, y: 18 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -12 },
      };

  return (
    <div
      ref={sectionRef}
      className="mx-auto w-full max-w-4xl"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
    >
      <div className="relative overflow-hidden rounded-2xl border border-border bg-surface p-7 shadow-sm md:p-12">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-7 top-1 font-serif text-8xl leading-none text-primary/15 md:right-12 md:text-9xl"
        >
          “
        </span>

        <div className="relative z-10">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={activeRecommendation.id}
              variants={motionVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: prefersReducedMotion ? 0.15 : 0.4 }}
              aria-live="polite"
              className="min-h-56"
            >
              <p className="mb-8 max-w-3xl font-display text-xl font-medium leading-relaxed text-text-primary md:text-2xl lg:text-3xl">
                “{activeRecommendation.message}”
              </p>

              <footer className="border-t border-border pt-6">
                <p className="font-display text-base font-semibold text-text-primary md:text-lg">
                  {activeRecommendation.name}
                </p>

                <p className="mt-1 text-sm text-text-secondary">
                  {activeRecommendation.position} ·{" "}
                  {activeRecommendation.organization}
                </p>

                <span className="mt-3 inline-flex rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
                  {activeRecommendation.relationship}
                </span>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>
      </div>

      {recommendations.length > 1 && (
        <div className="mt-6 flex items-center justify-between gap-4">
          <p
            className="text-sm font-medium tabular-nums text-text-secondary"
            aria-label={`Recommendation ${activeIndex + 1} of ${recommendations.length}`}
          >
            {String(activeIndex + 1).padStart(2, "0")}{" "}
            <span className="mx-1 text-text-secondary/50">/</span>{" "}
            {String(recommendations.length).padStart(2, "0")}
          </p>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={showPrevious}
              aria-label="Previous recommendation"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-text-primary transition hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span aria-hidden="true">←</span>
            </button>

            <button
              type="button"
              onClick={showNext}
              aria-label="Next recommendation"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-text-primary transition hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
