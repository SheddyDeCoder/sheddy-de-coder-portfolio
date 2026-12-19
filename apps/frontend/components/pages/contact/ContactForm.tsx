"use client";

import { useState } from "react";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mrpbzgky";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (status === "submitting") return;

    setStatus("submitting");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: data,
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        setStatus("error");
        return;
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <section
        aria-live="polite"
        className="mx-auto max-w-xl px-6 py-10 text-center"
      >
        <h2 className="font-display text-lg font-semibold text-text-primary">
          Message sent successfully.
        </h2>

        <p className="mt-2 font-body text-sm text-text-secondary">
          Thank you for reaching out. I have received your message and will
          get back to you soon.
        </p>

        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-5 text-sm font-semibold text-primary underline underline-offset-4"
        >
          Send another message
        </button>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-xl px-6 py-10">
      <form
        action={FORMSPREE_ENDPOINT}
        method="POST"
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        <div>
          <label
            htmlFor="contact-name"
            className="font-body text-sm text-text-secondary"
          >
            Your name
          </label>

          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            minLength={2}
            maxLength={100}
            required
            className="mt-2 w-full rounded-md border border-border bg-surface px-3 py-3 font-body text-sm text-text-primary outline-none transition-colors focus:border-primary"
            placeholder="Enter your name"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="font-body text-sm text-text-secondary"
          >
            Email address
          </label>

          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
            className="mt-2 w-full rounded-md border border-border bg-surface px-3 py-3 font-body text-sm text-text-primary outline-none transition-colors focus:border-primary"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="font-body text-sm text-text-secondary"
          >
            How can I help you?
          </label>

          <textarea
            id="contact-message"
            name="message"
            rows={5}
            minLength={10}
            maxLength={5000}
            required
            className="mt-2 w-full resize-y rounded-md border border-border bg-surface px-3 py-3 font-body text-sm text-text-primary outline-none transition-colors focus:border-primary"
            placeholder="Tell me about your project, business or opportunity..."
          />
        </div>

        {status === "error" && (
          <p
            role="alert"
            className="font-body text-sm text-red-500"
          >
            Your message couldn't be sent. Please try again or contact me
            directly through email or WhatsApp.
          </p>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full rounded-full border border-primary bg-primary px-6 py-3 font-body text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? "Sending your message..." : "Send Message"}
        </button>

        <p
          aria-live="polite"
          className="text-center font-body text-xs text-text-secondary"
        >
          Your information will only be used to respond to your enquiry.
        </p>
      </form>
    </section>
  );
}