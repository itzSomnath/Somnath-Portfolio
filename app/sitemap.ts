import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { disciplines } from "@/content/disciplines";
import { getProjects, projectHref } from "@/lib/projects";

/** sitemap.xml — every page and project (Part 20). Submit in Search Console + Bing. */
export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => `${site.url}${p}`;
  const pages = ["/", "/about", "/work", "/experience", "/resume", "/contact", "/privacy"].map((p) => ({
    url: u(p),
    changeFrequency: "monthly" as const,
    priority: p === "/" ? 1 : 0.8,
  }));
  const hubs = disciplines.map((d) => ({ url: u(`/work/${d.id}`), changeFrequency: "monthly" as const, priority: 0.8 }));
  const projects = getProjects().filter((p) => !p.sample).map((p) => ({
    url: u(projectHref(p)),
    ...(p.date && p.date.length === 10 ? { lastModified: p.date } : {}),
    changeFrequency: "yearly" as const,
    priority: p.sample ? 0.3 : 0.7,
  }));
  return [...pages, ...hubs, ...projects];
}
