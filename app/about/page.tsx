import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { ImageMosaic } from "@/components/ImageMosaic";
import { PageHero } from "@/components/PageHero";
import { SectionReveal } from "@/components/SectionReveal";
import { BUSINESS } from "@/lib/constants";
import { getSettings } from "@/lib/data";
import { PAGE_IMAGES } from "@/lib/media";
import { getPageContent, pageMetadata } from "@/lib/page-content";
import { AREAS } from "@/lib/site-content";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("about", {
  title: "About",
  description:
    "Express Glass began in New York in 1980. Mario has served Southern California since 2003 with mobile residential and commercial glass service.",
});
}

export default async function AboutPage() {
  const settings = await getSettings();
  const content = await getPageContent("about");
  const history =
    content.paragraph("story", 0) ||
    settings.companyHistory ||
    "Express Glass started in New York in 1980. Mario has served Southern California since 2003 with mobile residential and commercial glass service.";
  const imgs = PAGE_IMAGES.about;
  const areas = settings.serviceAreas?.length ? settings.serviceAreas : AREAS;

  return (
    <main>
      <PageHero
        image={content.image("hero", "image", imgs.hero)}
        imageAlt={content.text("hero", "imageAlt")}
        eyebrow={content.text("hero", "eyebrow")}
        title={content.text("hero", "heading")}
        subtitle={content.text("hero", "subheading", settings.yearsExperienceText || BUSINESS.sinceText)}
        ctas={[
          { href: "/contact", label: "Request Free Estimate" },
          { href: "/contact", label: "Contact", variant: "secondary" },
        ]}
      />

      <section className="section-pad">
        <div className="container-eg grid gap-10 lg:grid-cols-2 lg:items-center">
          <SectionReveal>
            <h2 className="font-display text-3xl text-frost">{content.text("story", "heading")}</h2>
            <p className="mt-4 leading-relaxed text-steel">{history}</p>
            <p className="mt-4 leading-relaxed text-steel">{content.paragraph("story", 1)}</p>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src={content.image("story", "image", imgs.story)}
                alt={content.text("story", "imageAlt")}
                fill
                className="object-cover"
                sizes="50vw"
              />
            </div>
          </SectionReveal>
        </div>
      </section>

      <section className="section-pad bg-charcoal/30">
        <div className="container-eg grid gap-10 lg:grid-cols-2 lg:items-center">
          <SectionReveal className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src={content.image("owner", "image", imgs.mario)}
              alt={`${settings.ownerName || "Mario"} of Express Glass`}
              fill
              className="object-cover object-top"
              sizes="50vw"
            />
          </SectionReveal>
          <SectionReveal>
            <h2 className="font-display text-3xl text-frost">
              {content.text("owner", "heading") || `Message from ${settings.ownerName || "Mario"}`}
            </h2>
            <p className="mt-4 leading-relaxed text-steel">{content.paragraph("owner", 0)}</p>
            {settings.christianOwnedVisible && settings.christianOwnedText ? (
              <p className="mt-4 text-sm text-frost/80">{settings.christianOwnedText}</p>
            ) : null}
          </SectionReveal>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-eg grid gap-6 md:grid-cols-3">
          {["experience", "craft", "mobile"].map((key) => ({
          title: content.text(key, "heading"),
          body: content.paragraph(key, 0),
          img: content.image(key, "image"),
        })).map((item) => (
            <SectionReveal key={item.title} className="glass-panel overflow-hidden rounded-2xl">
              <div className="relative aspect-[16/10]">
                <Image src={item.img} alt={item.title} fill className="object-cover" sizes="33vw" />
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl text-frost">{item.title}</h3>
                <p className="mt-2 text-sm text-steel">{item.body}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </section>

      <section className="section-pad bg-charcoal/30">
        <div className="container-eg grid gap-8 lg:grid-cols-2">
          <SectionReveal>
            <h2 className="font-display text-3xl text-frost">{content.text("scope", "heading")}</h2>
            <p className="mt-4 text-steel">{content.paragraph("scope", 0)}</p>
            <p className="mt-3 text-sm text-frost/80">
              CA License #{settings.licenseNumber || BUSINESS.licenseNumber}
            </p>
            <div className="mt-6 space-y-3 text-sm text-steel">
              <p>
                <strong className="text-frost">Mobile service model:</strong> {content.paragraph("scope", 1)}
              </p>
              <p>
                <strong className="text-frost">Values:</strong> {content.paragraph("scope", 2)}
              </p>
            </div>
          </SectionReveal>
          <SectionReveal>
            <ImageMosaic
              images={[
                { src: imgs.residential, alt: "Residential shower glass" },
                { src: imgs.commercial, alt: "Small 1st-floor storefront glass" },
                { src: imgs.values, alt: "Bright residential interior" },
                { src: imgs.craft, alt: "Glass hardware detail" },
                { src: imgs.story, alt: "On-site measurement" },
              ]}
            />
          </SectionReveal>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-eg">
          <SectionReveal>
            <h2 className="font-display text-3xl text-frost">{content.text("areas", "heading")}</h2>
            <p className="mt-3 max-w-2xl text-steel">{content.text("areas", "subheading")}</p>
          </SectionReveal>
          <ul className="mt-8 flex flex-wrap gap-2">
            {areas.slice(0, 12).map((area) => (
              <li
                key={area}
                className="rounded-full border border-glass/20 bg-navy/40 px-3 py-1.5 text-sm text-frost/85"
              >
                {area}
              </li>
            ))}
          </ul>
          <Link href="/service-areas" className="mt-6 inline-block text-glass">
            Full service areas →
          </Link>
        </div>
      </section>

      <CtaBand
        title={content.text("cta", "heading")}
        subtitle={content.text("cta", "subheading")}
        phone={settings.primaryPhone || BUSINESS.primaryPhone}
        image={content.image("cta", "image", imgs.hero)}
      />
    </main>
  );
}
