import type { MetadataRoute } from "next";
import {
  getCatalogItemPath,
  portfolioCatalogItems,
} from "@/features/portfolio-catalog/data";
import { getAbsoluteUrl } from "@/lib/site";

// /experience is left out on purpose: it is still a placeholder and noindexed.
export default function sitemap(): MetadataRoute.Sitemap {
  // ISO dates sort alphabetically, so the last one is the newest.
  const newestUpdate = portfolioCatalogItems
    .map(({ updatedAt }) => updatedAt)
    .sort()
    .at(-1);

  return [
    { url: getAbsoluteUrl("/"), lastModified: newestUpdate },
    { url: getAbsoluteUrl("/portfolio"), lastModified: newestUpdate },
    ...portfolioCatalogItems.map(({ slug, updatedAt }) => ({
      url: getAbsoluteUrl(getCatalogItemPath(slug)),
      lastModified: updatedAt,
    })),
  ];
}
