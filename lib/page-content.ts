import { connectDb } from "@/lib/db";
import { PAGE_DEFAULTS, type SectionDefaults } from "@/lib/page-defaults";
import { safeImageUrl } from "@/lib/uploads";
import { Page, PageSection } from "@/models";

type StoredSection = Partial<Record<keyof SectionDefaults, unknown>> & {
  key: string;
  visible?: boolean;
  order?: number;
  paragraphs?: string[];
  bullets?: string[];
};

const FALLBACK_VALUE = "";

/**
 * Read-side helper for editable page sections. Values saved in the admin win;
 * empty values fall back to the built-in default, so the page never renders blank.
 */
export class PageContent {
  constructor(
    private readonly slug: string,
    private readonly stored: Map<string, StoredSection>,
  ) {}

  private def(key: string): SectionDefaults | undefined {
    return PAGE_DEFAULTS[this.slug]?.sections[key];
  }

  visible(key: string): boolean {
    return this.stored.get(key)?.visible !== false;
  }

  text(key: string, field: "eyebrow" | "heading" | "subheading" | "ctaText" | "ctaUrl" | "imageAlt", fallback?: string): string {
    const saved = this.stored.get(key)?.[field];
    if (typeof saved === "string" && saved.trim()) return saved;
    return this.def(key)?.[field] || fallback || FALLBACK_VALUE;
  }

  /** Paragraph at `index` (empty string if none). `fallback` is used when neither admin nor default has text. */
  paragraph(key: string, index = 0, fallback?: string): string {
    const saved = this.stored.get(key)?.paragraphs?.[index];
    if (typeof saved === "string" && saved.trim()) return saved;
    return this.def(key)?.paragraphs?.[index] || fallback || FALLBACK_VALUE;
  }

  image(key: string, field: "image" | "backgroundImage" = "image", fallback?: string): string {
    const saved = this.stored.get(key)?.[field];
    const value =
      typeof saved === "string" && saved.trim() ? saved : (this.def(key)?.[field] || fallback || FALLBACK_VALUE);
    return safeImageUrl(value) as string;
  }
}

export async function getPageContent(slug: string): Promise<PageContent> {
  const stored = new Map<string, StoredSection>();
  try {
    await connectDb();
    const rows = await PageSection.find({ pageSlug: slug }).lean();
    for (const row of JSON.parse(JSON.stringify(rows)) as StoredSection[]) stored.set(row.key, row);
  } catch {
    // DB unavailable: the built-in defaults keep the page working.
  }
  return new PageContent(slug, stored);
}

export type EditableSectionView = {
  _id?: string;
  key: string;
  hint: string;
  /** Which fields this section actually uses on the public page. */
  fields: string[];
  eyebrow: string;
  heading: string;
  subheading: string;
  paragraphs: string[];
  bullets: string[];
  ctaText: string;
  ctaUrl: string;
  image: string;
  backgroundImage: string;
  imageAlt: string;
  layout: string;
  visible: boolean;
  order: number;
};

const FIELD_KEYS = [
  "eyebrow",
  "heading",
  "subheading",
  "paragraphs",
  "ctaText",
  "image",
  "backgroundImage",
  "imageAlt",
] as const;

/** Sections shown in the admin editor for a registered page: saved values over built-in defaults. */
export async function getEditableSections(slug: string): Promise<EditableSectionView[] | null> {
  const registry = PAGE_DEFAULTS[slug];
  if (!registry) return null;
  const stored = new Map<string, StoredSection & { _id?: string }>();
  const rows = await PageSection.find({ pageSlug: slug }).lean();
  for (const row of JSON.parse(JSON.stringify(rows)) as (StoredSection & { _id?: string })[]) {
    stored.set(row.key, row);
  }

  return Object.entries(registry.sections).map(([key, def], order) => {
    const saved = stored.get(key);
    const pick = (f: "eyebrow" | "heading" | "subheading" | "ctaText" | "ctaUrl" | "image" | "backgroundImage" | "imageAlt") => {
      const v = saved?.[f];
      return typeof v === "string" && v.trim() ? v : (def[f] ?? "");
    };
    const paraCount = Math.max(def.paragraphs?.length ?? 0, saved?.paragraphs?.length ?? 0);
    const paragraphs = Array.from({ length: paraCount }, (_, i) => {
      const v = saved?.paragraphs?.[i];
      return typeof v === "string" && v.trim() ? v : (def.paragraphs?.[i] ?? "");
    });
    const fields = FIELD_KEYS.filter((f) => def[f] !== undefined) as string[];
    if (def.ctaText !== undefined || def.ctaUrl !== undefined) fields.push("ctaUrl");
    return {
      _id: saved?._id,
      key,
      hint: def.hint,
      fields: Array.from(new Set(fields)),
      eyebrow: pick("eyebrow"),
      heading: pick("heading"),
      subheading: pick("subheading"),
      paragraphs,
      bullets: [],
      ctaText: pick("ctaText"),
      ctaUrl: pick("ctaUrl"),
      image: pick("image"),
      backgroundImage: pick("backgroundImage"),
      imageAlt: pick("imageAlt"),
      layout: "default",
      visible: true,
      order,
    };
  });
}

/** Metadata for a page: SEO fields saved in Admin > Pages win over the built-in defaults. */
export async function pageMetadata(
  slug: string,
  fallback: import("next").Metadata,
): Promise<import("next").Metadata> {
  try {
    await connectDb();
    const page = await Page.findOne({ slug }).select("seoTitle seoDescription ogImage").lean<{
      seoTitle?: string;
      seoDescription?: string;
      ogImage?: string;
    }>();
    if (!page) return fallback;
    const title = page.seoTitle?.trim();
    const description = page.seoDescription?.trim();
    const ogImage = page.ogImage?.trim();
    return {
      ...fallback,
      ...(title ? { title: { absolute: title } } : {}),
      ...(description ? { description } : {}),
      ...(ogImage ? { openGraph: { images: [safeImageUrl(ogImage) as string] } } : {}),
    };
  } catch {
    return fallback;
  }
}
