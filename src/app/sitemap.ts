import type { MetadataRoute } from "next";
import { getAbsoluteUrl } from "@/lib/site";

// /experience is left out on purpose: it is still a placeholder and noindexed.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: getAbsoluteUrl("/") }, { url: getAbsoluteUrl("/portfolio") }];
}
