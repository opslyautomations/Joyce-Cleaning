import type { MetadataRoute } from "next";
import { business } from "@/lib/business";
import { services } from "@/lib/services";
import { areas } from "@/lib/areas";
import { blogPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["/", "/about", "/reviews", "/specials", "/contact", "/blog"];

  const entries: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: `${business.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));

  for (const s of services) {
    entries.push({
      url: `${business.url}/services/${s.slug}`,
      changeFrequency: "monthly",
      priority: 0.9,
    });
  }

  for (const a of areas) {
    entries.push({
      url: `${business.url}/areas/${a.slug}`,
      changeFrequency: "monthly",
      priority: 0.9,
    });
  }

  for (const p of blogPosts) {
    entries.push({
      url: `${business.url}/blog/${p.slug}`,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  return entries;
}
