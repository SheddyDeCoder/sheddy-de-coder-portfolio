"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  GLOBAL_IDENTITY_LINE,
  GlobalAvailabilityBlock,
} from "@/components/shared/availability";

export function FounderProfileSidebar() {
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <aside className="sticky top-0 z-40 -mx-6 mb-6 w-[calc(100%+3rem)] border-b border-border bg-background/95 px-6 py-3 backdrop-blur-md md:top-24 md:mx-0 md:mb-0 md:w-full md:border-0 md:bg-transparent md:px-0 md:py-0 md:backdrop-blur-0 md:self-start">

      {/* Compact mobile profile */}
      <div className="flex items-center gap-3 md:hidden">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-surface-secondary ring-2 ring-border">
          {!portraitFailed ? (
            <Image
              src="/images/about/founder-portrait-personal-4.webp"
              alt="Shedrack Nliam"
              fill
              priority
              sizes="56px"
              className="object-cover"
              onError={() => setPortraitFailed(true)}
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <span className="font-display text-xl font-bold text-primary">
                SN
              </span>
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-base font-bold text-text-primary">
            Shedrack Nliam
          </p>
          <p className="truncate text-xs font-medium text-text-secondary">
            Sheddy De Coder
          </p>
          <p className="mt-0.5 truncate text-xs text-primary">
            Technology Founder · Product Builder
          </p>
        </div>

        <Link
          href="/contact"
          className="shrink-0 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
        >
          Contact
        </Link>
      </div>

      {/* Full desktop profile — preserved */}
      <div className="hidden w-full max-w-sm md:block md:max-w-none">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-surface-secondary">
          {!portraitFailed ? (
            <Image
              src="/images/about/founder-portrait-personal-4.webp"
              alt="Shedrack Nliam, professionally known as Sheddy De Coder"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 380px"
              className="object-cover"
              onError={() => setPortraitFailed(true)}
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <span className="font-display text-6xl font-bold text-primary">
                SN
              </span>
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

          <div className="absolute bottom-5 left-5 right-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
              Founder & Builder
            </p>
            <p className="mt-1 font-display text-2xl font-bold text-white">
              Shedrack Nliam
            </p>
            <p className="mt-1 text-sm text-white/85">
              Sheddy De Coder
            </p>
          </div>
        </div>

        <div className="mt-6">
          <p className="font-display text-lg font-semibold leading-snug text-text-primary">
            Technology Founder · Product Builder · Solutionist
          </p>

          <p className="mt-3 text-sm leading-relaxed text-text-secondary">
            Building meaningful technology and helping people and businesses
            turn ideas into practical digital solutions.
          </p>

          <div className="mt-5 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-primary" />
            <span className="text-sm font-semibold text-text-primary">
              TechMindsVerse
            </span>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <Link
            href="/projects"
            className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            View Projects
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-lg border border-border px-4 py-3 text-sm font-semibold text-text-primary transition-colors hover:bg-surface-secondary"
          >
            Contact Me
          </Link>
        </div>

        <div className="mt-6 border-t border-border pt-5">
          <p className="mb-3 text-xs font-medium leading-relaxed text-primary">
            {GLOBAL_IDENTITY_LINE}
          </p>
          <GlobalAvailabilityBlock />
        </div>
      </div>
    </aside>
  );
}
