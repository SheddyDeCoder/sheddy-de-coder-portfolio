
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const STORAGE_KEY = "sheddy-recommendation-invite-shown";

export function RecommendationInvite() {
  const [isVisible, setIsVisible] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    try {
      if (sessionStorage.getItem(STORAGE_KEY)) {
        return;
      }
    } catch {
      // Continue without session storage if browser access is restricted.
    }

    timeout = setTimeout(() => {
      try {
        sessionStorage.setItem(STORAGE_KEY, "true");
      } catch {
        // The invitation can still work without session storage.
      }

      setIsVisible(true);
    }, 10000);

    return () => clearTimeout(timeout);
  }, []);

  function dismissInvite() {
    try {
      sessionStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // Dismiss the invitation for the current component session.
    }

    setIsVisible(false);
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.aside
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 24, scale: 0.97 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: prefersReducedMotion ? 0.15 : 0.35 }}
          role="dialog"
          aria-label="Share your recommendation"
          className="fixed bottom-5 right-5 z-50 w-[calc(100%-2.5rem)] max-w-sm rounded-xl border border-border bg-background p-5 shadow-xl"
        >
          <button
            type="button"
            onClick={dismissInvite}
            aria-label="Dismiss invitation"
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full text-text-secondary transition hover:bg-surface hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span aria-hidden="true">×</span>
          </button>

          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary">
            A quick request
          </p>

          <h2 className="pr-6 font-display text-lg font-semibold text-text-primary">
            Have we worked together?
          </h2>

          <p className="mt-2 text-sm leading-6 text-text-secondary">
            Your experience and perspective matter. I'd appreciate a short
            recommendation about our work or connection.
          </p>

          <div className="mt-4 flex items-center gap-3">
            <Link
              href="/recommendations"
              onClick={dismissInvite}
              className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Write a Recommendation
            </Link>

            <button
              type="button"
              onClick={dismissInvite}
              className="text-sm font-medium text-text-secondary transition hover:text-text-primary"
            >
              Maybe later
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
