import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { GalleryClient } from "@/components/GalleryClient";
import { PageHero } from "@/components/PageHero";
import { getGalleryCategories, getGalleryImages } from "@/lib/data";
import { PAGE_IMAGES } from "@/lib/media";
import { getPageContent, pageMetadata } from "@/lib/page-content";
import { BUSINESS } from "@/lib/constants";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("gallery", {
  title: "Gallery",
  description:
    "Project gallery of shower doors, windows, doors, mirrors, and commercial glass by Express Glass.",
});
}

export default async function GalleryPage() {
  const [categories, images] = await Promise.all([
    getGalleryCategories(),
    getGalleryImages(),
  ]);
  const imgs = PAGE_IMAGES.gallery;
  const content = await getPageContent("gallery");

  return (
    <main>
      <PageHero
        image={content.image("hero", "image", imgs.hero)}
        imageAlt={content.text("hero", "imageAlt")}
        eyebrow={content.text("hero", "eyebrow")}
        title={content.text("hero", "heading")}
        subtitle={content.text("hero", "subheading")}
        ctas={[
          { href: "/contact", label: "Request Estimate" },
          { href: "/services", label: "View Services", variant: "secondary" },
        ]}
      />

      <section className="section-pad">
        <div className="container-eg">
          <GalleryClient categories={categories} images={images} />
        </div>
      </section>

      <CtaBand
        title="Like what you see?"
        subtitle="Tell us about your opening and we’ll prepare a free estimate."
        phone={BUSINESS.primaryPhone}
        image={imgs.hero}
      />
    </main>
  );
}
