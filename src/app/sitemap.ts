import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { services } from "@/content/services";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/studio", "/services", "/lab", "/team", "/contact", "/privacy", "/terms", ...services.map((s) => `/services/${s.slug}`)];
  return paths.map((p) => ({ url: `${site.url}${p}/`.replace(/\/\/$/, "/") }));
}
