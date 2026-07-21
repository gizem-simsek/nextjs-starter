/**
 * Site identity and canonical origin for metadata, sitemap, and robots.
 * Set NEXT_PUBLIC_SITE_URL in production (e.g. https://example.com).
 */

export const SITE_NAME = "Next.js Starter";

export const SITE_DESCRIPTION =
  "An opinionated Next.js foundation with typed architecture, accessible components, and production-ready defaults.";

/** App pathname segments (leading slash). Extend when adding routes. */
export const SITE_PATHS = ["/", "/contact"] as const;

export type SitePath = (typeof SITE_PATHS)[number];

/** Absolute path template — rejects values that omit the leading `/`. */
export type AbsolutePath = `/${string}`;

export function isSitePath(value: string): value is SitePath {
  return (SITE_PATHS as readonly string[]).includes(value);
}

export function getSiteUrl(): URL {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  if (configured) {
    return new URL(configured.endsWith("/") ? configured : `${configured}/`);
  }

  if (process.env.VERCEL_URL) {
    return new URL(`https://${process.env.VERCEL_URL}`);
  }

  return new URL("http://localhost:3000");
}

export function siteUrlFor(path: AbsolutePath): string {
  return new URL(path, getSiteUrl()).toString();
}
