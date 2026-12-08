/** The public address of the live site. Sitemap, robots, canonical and structured data all use this. */
export const CANONICAL_SITE_URL = "https://www.expressglassriverside.com";

/**
 * In production the canonical domain is always used unless NEXT_PUBLIC_SITE_URL is set to a real
 * custom domain. A missing value or a Vercel/localhost address never leaks into the sitemap.
 */
export function getSiteUrl(): string {
  const env = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");
  if (process.env.NODE_ENV !== "production") return env || "http://localhost:3000";
  if (!env || /vercel\.app|localhost|127\.0\.0\.1/i.test(env)) return CANONICAL_SITE_URL;
  return env;
}
