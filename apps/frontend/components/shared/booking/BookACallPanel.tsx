
"use client";

import { Calendar, MessageCircle, Mail } from "lucide-react";
import { BOOKING_LINKS } from "./booking.config";
import { SITE_CONFIG } from "@/lib/seo/site-config";
import { trackGAEvent } from "@/lib/analytics/gtag";

const OPTIONS = [
  { key: "scheduler" as const, label: "Schedule a Call", icon: Calendar },
  { key: "whatsapp" as const, label: "Message on WhatsApp", icon: MessageCircle },
  { key: "contactForm" as const, label: "Send a Message", icon: Mail },
];

type BookingMethod = "calendly" | "whatsapp" | "contact_form";

const BOOKING_METHODS: Record<(typeof OPTIONS)[number]["key"], BookingMethod> = {
  scheduler: "calendly",
  whatsapp: "whatsapp",
  contactForm: "contact_form",
};

interface BookACallPanelProps {
  location: string;
  showContactForm?: boolean;
}

export function BookACallPanel({
  location,
  showContactForm = true,
}: BookACallPanelProps) {
  const availableOptions = OPTIONS.filter(({ key }) => {
    if (!BOOKING_LINKS[key]) return false;

    if (key === "contactForm" && !showContactForm) return false;

    return true;
  });

  if (availableOptions.length === 0) {
    return (
      <section className="mx-auto max-w-3xl px-6 py-20 text-center md:py-28">
        <p className="font-body text-sm font-semibold uppercase tracking-[0.16em] text-primary">
          Start a Conversation
        </p>

        <h2 className="mt-3 font-display text-2xl font-bold text-text-primary md:text-3xl">
          Have a project in mind?
        </h2>

        <p className="mx-auto mt-4 max-w-xl font-body text-base leading-7 text-text-secondary">
          Let's connect and explore how technology, product development, or
          digital visibility can help move your project forward.
        </p>

        <a
          href={SITE_CONFIG.sameAs[0]}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center justify-center rounded-full border border-primary bg-primary px-6 py-3 font-body text-sm font-semibold text-white transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          Connect on LinkedIn
        </a>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl px-6 py-20 text-center md:py-28">
      <p className="font-body text-sm font-semibold uppercase tracking-[0.16em] text-primary">
        Let's Work Together
      </p>

      <h2 className="mt-3 font-display text-2xl font-bold text-text-primary md:text-3xl">
        Have a project in mind?
      </h2>

      <p className="mx-auto mt-4 max-w-xl font-body text-base leading-7 text-text-secondary">
        Tell me what you're building, what you're trying to improve, or where
        you need support. Let's discuss the next step.
      </p>

      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
        {availableOptions.map(({ key, label, icon: Icon }) => (
          <a
            key={key}
            href={BOOKING_LINKS[key]!}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            onClick={() =>
              trackGAEvent("booking_click", {
                method: BOOKING_METHODS[key],
                location,
              })
            }
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-primary bg-primary px-6 py-3 font-body text-sm font-semibold text-white transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:w-auto"
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
            {label}
          </a>
        ))}
      </div>
    </section>
  );
}
