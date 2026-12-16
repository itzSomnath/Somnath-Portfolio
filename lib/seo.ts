import type { Metadata } from "next";
import { seo, site } from "@/content/site";

/**
 * Per-page metadata (Part 20): unique title + description, canonical URL,
 * Open Graph and Twitter card. OG images come from opengraph-image routes.
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  image,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  image?: string;
  type?: "website" | "article" | "profile";
}): Metadata {
  const desc = trim155(description);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description: desc,
    alternates: { canonical: path },
    openGraph: {
      title: absoluteTitle ? title : `${title} | ${site.name}`,
      description: desc,
      url: path,
      siteName: `${site.name} — ${site.descriptor}`,
      locale: "en_IN",
      type,
      ...(image ? { images: [{ url: image, width: 1200, height: 630 }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: absoluteTitle ? title : `${title} | ${site.name}`,
      description: desc,
      ...(image ? { images: [image] } : {}),
    },
  };
}

/** Descriptions are kept ≤ 155 characters and stripped of [EDIT] markers. */
export function trim155(s: string): string {
  const clean = s.replace(/\s*\[EDIT[^\]]*\]\s*/g, " ").replace(/\s+/g, " ").trim();
  if (clean.length <= 155) return clean;
  return clean.slice(0, 152).replace(/\s+\S*$/, "") + "…";
}

export const defaultDescription = seo.description;
