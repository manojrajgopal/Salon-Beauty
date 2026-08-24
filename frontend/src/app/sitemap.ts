import type { MetadataRoute } from "next";
import { site, allRoutes } from "@/lib/site";
import { treatments, experts, blogPosts } from "@/lib/data";

// Required for `output: "export"` — emit as a static file.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;
  const staticRoutes = allRoutes.map((r) => ({
    url: `${base}${r.href}`,
    changeFrequency: "monthly" as const,
    priority: r.href === "/" ? 1 : 0.7,
  }));

  const services = treatments.map((t) => ({
    url: `${base}/services/${t.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const team = experts.map((e) => ({
    url: `${base}/team/${e.slug}`,
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  const journal = blogPosts.map((p) => ({
    url: `${base}/journal/${p.slug}`,
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...services, ...team, ...journal];
}
