
"use client";

import { useState, type FormEvent } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

type Feedback = {
  type: "success" | "error";
  message: string;
} | null;

const RELATIONSHIP_OPTIONS = [
  "Client",
  "Colleague",
  "Team Member",
  "TechMindsVerse Community Member",
  "Event Host / Organizer",
  "Collaborator / Partner",
  "Mentor",
  "Mentee / Student",
  "Friend",
  "Other",
];

export function RecommendationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [relationship, setRelationship] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const customRelationship = String(
      formData.get("customRelationship") ?? "",
    ).trim();

    if (!relationship) {
      setFeedback({
        type: "error",
        message: "Please select how you know Shedrack.",
      });
      return;
    }

    if (relationship === "Other" && !customRelationship) {
      setFeedback({
        type: "error",
        message: "Please describe your relationship with Shedrack.",
      });
      return;
    }

    const finalRelationship =
      relationship === "Other"
        ? `Other — ${customRelationship}`
        : relationship;

    if (finalRelationship.length > 120) {
      setFeedback({
        type: "error",
        message: "Please keep your relationship description under 120 characters.",
      });
      return;
    }

    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      position: String(formData.get("position") ?? "").trim(),
      organization: String(formData.get("organization") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
      relationship: finalRelationship,
    };

    if (
      !payload.name ||
      !payload.email ||
      !payload.position ||
      !payload.organization ||
      !payload.message
    ) {
      setFeedback({
        type: "error",
        message: "Please complete all fields before submitting.",
      });
      return;
    }

    if (payload.message.length < 20) {
      setFeedback({
        type: "error",
        message: "Your recommendation must contain at least 20 characters.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const supabase = createSupabaseBrowserClient();

      const { error } = await supabase
        .from("recommendations")
        .insert(payload);

      if (error) throw error;

      form.reset();
      setRelationship("");

      setFeedback({
        type: "success",
        message:
          "Thank you for your recommendation. It has been submitted for review.",
      });
    } catch (error) {
      console.error("Recommendation submission failed:", error);

      setFeedback({
        type: "error",
        message:
          "We couldn't submit your recommendation. Please try again shortly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const inputClass =
    "w-full rounded-md border border-border bg-background px-3 py-3 font-body text-sm text-text-primary outline-none transition focus:border-primary";

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex max-w-lg flex-col gap-4 rounded-xl border border-border bg-surface/40 p-6"
    >
      <div>
        <h3 className="font-display text-lg font-semibold text-text-primary">
          Write a Recommendation
        </h3>
        <p className="mt-2 text-sm leading-6 text-text-secondary">
          Share your experience working with me. Your recommendation will be
          reviewed before appearing publicly.
        </p>
      </div>

      <label className="flex flex-col gap-2 text-sm text-text-primary">
        Full Name
        <input
          name="name"
          type="text"
          placeholder="Your full name"
          autoComplete="name"
          minLength={2}
          maxLength={100}
          required
          className={inputClass}
        />
      </label>

      <label className="flex flex-col gap-2 text-sm text-text-primary">
        Email Address
        <input
          name="email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          maxLength={255}
          required
          className={inputClass}
        />
      </label>

      <label className="flex flex-col gap-2 text-sm text-text-primary">
        Position / Role
        <input
          name="position"
          type="text"
          placeholder="e.g. Founder, Product Manager"
          minLength={2}
          maxLength={150}
          required
          className={inputClass}
        />
      </label>

      <label className="flex flex-col gap-2 text-sm text-text-primary">
        Company / Organization
        <input
          name="organization"
          type="text"
          placeholder="Your company or organization"
          minLength={2}
          maxLength={150}
          required
          className={inputClass}
        />
      </label>

      <label className="flex flex-col gap-2 text-sm text-text-primary">
        How do you know Shedrack?
        <select
          name="relationship"
          value={relationship}
          onChange={(event) => setRelationship(event.target.value)}
          required
          className={inputClass}
        >
          <option value="" disabled>
            Select your relationship
          </option>
          {RELATIONSHIP_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>

      {relationship === "Other" && (
        <label className="flex flex-col gap-2 text-sm text-text-primary">
          Please describe your relationship
          <input
            name="customRelationship"
            type="text"
            placeholder="e.g. Former classmate"
            minLength={2}
            maxLength={111}
            required
            className={inputClass}
          />
        </label>
      )}

      <label className="flex flex-col gap-2 text-sm text-text-primary">
        Recommendation
        <textarea
          name="message"
          placeholder="Share your experience, collaboration or work together..."
          rows={5}
          minLength={20}
          maxLength={2000}
          required
          className={inputClass}
        />
        <span className="text-xs text-text-secondary">
          Minimum 20 characters.
        </span>
      </label>

      {feedback && (
        <p
          role="status"
          aria-live="polite"
          className={`text-sm leading-6 ${
            feedback.type === "success"
              ? "text-green-600"
              : "text-red-600"
          }`}
        >
          {feedback.message}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center rounded-md bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Submitting..." : "Submit Recommendation"}
      </button>

      <p className="text-center text-xs text-text-secondary">
        Your email address will not be displayed publicly.
      </p>
    </form>
  );
}
