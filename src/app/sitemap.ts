import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { services } from "@/lib/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about/",
    "/services/",
    ...services.map((s) => `/services/${s.slug}/`),
    "/what-to-expect/",
    "/contact/",
    "/privacy-policy/",
    "/terms-of-use/",
  ];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
