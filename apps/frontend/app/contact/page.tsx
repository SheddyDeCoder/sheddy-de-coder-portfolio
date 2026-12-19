
import type { Metadata } from "next";
import { ContactHero, ContactForm } from "@/components/pages/contact";
import { BookACallPanel } from "@/components/shared/booking";
import { SocialConnection } from "@/components/sections/latest-updates-cta";

export const metadata: Metadata = {
  title: "Contact Shedrack Nliam | Website Development, SEO & Digital Solutions",

  description:
    "Looking to build a website, improve your online visibility, or automate business processes? Contact Shedrack Nliam (Sheddy De Coder) to discuss your project.",

  alternates: {
    canonical: "/contact",
  },

  openGraph: {
    title: "Contact Shedrack Nliam | Sheddy De Coder",
    description:
      "Let's discuss your website, digital growth, SEO, or business automation project. Get in touch with Shedrack Nliam.",
    url: "/contact",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />

      <ContactForm />

      <BookACallPanel
       location="Contact page"
       showContactForm={false}
       />

      <section className="mx-auto max-w-3xl px-6 py-10 text-center">
        <h2 className="font-display text-lg font-semibold text-text-primary">
          Find Me Elsewhere
        </h2>

        <div className="mt-6">
          <SocialConnection />
        </div>
      </section>
    </>
  );
}
