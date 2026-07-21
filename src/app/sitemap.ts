import type { MetadataRoute } from "next";

import { SITE_PATHS, siteUrlFor } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return SITE_PATHS.map((path, index) => ({
    url: siteUrlFor(path),
    lastModified: new Date(),
    changeFrequency: index === 0 ? "monthly" : "yearly",
    priority: index === 0 ? 1 : 0.6,
  }));
}
