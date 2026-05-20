import type { MetadataRoute } from "next";
import { SITE } from "@/lib/seo";

const lastModified = new Date();

const staticRoutes = [
  { path: "", changeFrequency: "weekly" as const, priority: 1.0 },
  { path: "/chicago", changeFrequency: "monthly" as const, priority: 0.95 },
  { path: "/naples", changeFrequency: "monthly" as const, priority: 0.95 },
  { path: "/meni", changeFrequency: "weekly" as const, priority: 0.85 },
  { path: "/meni/kuhinja", changeFrequency: "weekly" as const, priority: 0.7 },
  { path: "/meni/bar", changeFrequency: "weekly" as const, priority: 0.7 },
  { path: "/private-events", changeFrequency: "monthly" as const, priority: 0.85 },
  { path: "/gift-cards", changeFrequency: "monthly" as const, priority: 0.75 },
  { path: "/about", changeFrequency: "monthly" as const, priority: 0.6 },
  { path: "/contact", changeFrequency: "yearly" as const, priority: 0.6 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return staticRoutes.map((route) => ({
    url: `${SITE.url}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
