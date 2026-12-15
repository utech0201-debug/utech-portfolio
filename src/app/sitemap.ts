import type { MetadataRoute } from "next";

import { projects } from "@/data/projects";

const SITE_URL = "https://utech-portfolio.vercel.app";

const staticRoutes = [
  { path: "", priority: 1 },
  { path: "/projects", priority: 0.9 },
  { path: "/learning", priority: 0.8 },
  { path: "/connect", priority: 0.6 },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const staticUrls: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route.priority,
  }));

  const projectUrls: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticUrls, ...projectUrls];
}
