import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PageHero } from "@/components/PageHero";
import { BUSINESS } from "@/lib/constants";
import { getPublishedFaqs, getSettings } from "@/lib/data";
import { PAGE_IMAGES } from "@/lib/media";
import { getPageContent, pageMetadata } from "@/lib/page-content";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("faq", {
  title: "FAQ",
  description:
    "Frequently asked questions about Express Glass estimates, appointments, installation, and repairs.",
});
}

export default async function FaqPage() {
  const [faqs, settings] = await Promise.all([getPublishedFaqs(), getSettings()]);
  const imgs = PAGE_IMAGES.faq;
  const content = await getPageContent("faq");

  return (
    <main>
      <PageHero
        image={content.image("hero", "image", imgs.hero)}
        imageAlt={content.text("hero", "imageAlt")}
        eyebrow={content.text("hero", "eyebrow")}
        title={content.text("hero", "heading")}
        subtitle={content.text("hero", "subheading")}
        ctas={[
          { href: "/contact", label: "Contact Us" },
          { href: "/contact", label: "Request Estimate", variant: "secondary" },
        ]}
      />

      <section className="section-pad">
        <div className="container-eg">
          <p className="mx-auto mb-10 max-w-2xl text-center text-steel">
            Answers cover estimates, shower doors, windows and doors, mirrors, installation, repairs, commercial
            work, service areas, and appointments. Content reflects how Express Glass actually works—no invented
            warranty claims.
          </p>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      <CtaBand
        title="Still have questions?"
        subtitle={`Call ${settings.primaryPhone || BUSINESS.primaryPhone} or send a message—we’re happy to help.`}
        phone={settings.primaryPhone || BUSINESS.primaryPhone}
        primaryHref="/contact"
        primaryLabel="Contact Us"
        image={imgs.hero}
      />
    </main>
  );
}
