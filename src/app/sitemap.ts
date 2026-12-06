import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/privacy-policy/", "/terms-of-use/"].map((p) => ({ url: `${site.url}${p}` }));
}
