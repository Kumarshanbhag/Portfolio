import type { MetadataRoute } from "next";
import { getProjects, siteUrl } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  return ["/", "/projects", "/themes", ...getProjects().map((p) => `/projects/${p.slug}`)].map((path) => ({ url: base + path }));
}
