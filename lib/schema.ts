import { site } from "@/content/site";
import type { Project } from "@/content/schema";
import { getDiscipline } from "@/content/disciplines";
import { projectHref } from "./projects";

/**
 * JSON-LD structured data (Part 20) — ONLY what is true.
 * No reviews, awards or ratings. Fields that are still placeholders are omitted.
 */

const abs = (path: string) => (path.startsWith("http") ? path : `${site.url}${path}`);
const real = (s?: string) => (s && !s.includes("[EDIT") ? s : undefined);

export function personSchema() {
  const sameAs = site.socials.map((s) => s.href).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    jobTitle: ["Photographer", "Video Editor"],
    worksFor: { "@type": "Organization", name: "ISKCON Durgapur" },
    address: { "@type": "PostalAddress", addressLocality: "Durgapur", addressRegion: "West Bengal", addressCountry: "IN" },
    knowsAbout: ["Engineering", "Software development", "Video editing", "Photo editing", "Photography"],
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${site.name} — ${site.descriptor}`,
    url: site.url,
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

/** Project schema by discipline. Sample projects get no CreativeWork markup at all. */
export function projectSchema(p: Project) {
  if (p.sample) return null;
  const url = abs(projectHref(p));
  const author = { "@type": "Person", name: site.name, url: site.url };
  const summary = real(p.summary);
  if (p.discipline === "visual-editing" && p.video?.uploadDate) {
    return {
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: p.title,
      description: summary ?? p.title,
      thumbnailUrl: abs(p.video.poster.src),
      uploadDate: p.video.uploadDate,
      ...(p.video.durationSec ? { duration: `PT${Math.round(p.video.durationSec)}S` } : {}),
      ...(p.video.src ? { contentUrl: abs(p.video.src) } : {}),
      url,
      creator: author,
    };
  }
  if (p.discipline === "coding" && p.repo) {
    return {
      "@context": "https://schema.org",
      "@type": "SoftwareSourceCode",
      name: p.title,
      description: summary,
      codeRepository: `https://github.com/${p.repo}`,
      programmingLanguage: p.stack,
      url,
      author,
    };
  }
  return {
    "@context": "https://schema.org",
    "@type": p.discipline === "photography" || p.discipline === "photo-editing" ? "ImageGallery" : "CreativeWork",
    name: p.title,
    description: summary,
    url,
    image: abs(p.cover.src),
    ...(p.date ? { dateCreated: p.date } : {}),
    genre: getDiscipline(p.discipline)?.title,
    author,
  };
}

/** Safe JSON-LD serialisation: escapes "<" so data can never close the script tag. */
export function jsonLd(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
