import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/wellness-check/", "/privacy-policy/", "/terms-of-use/"].map((p) => ({ url: `${site.url}${p}` }));
}
