import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/** robots.txt — allow crawling, block only /api/ and print routes; previews block everything. */
export default function robots(): MetadataRoute.Robots {
  const production = process.env.VERCEL_ENV ? process.env.VERCEL_ENV === "production" : process.env.NODE_ENV === "production";
  if (!production || process.env.NEXT_PUBLIC_NOINDEX === "1") {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/cv/print/", "/dev/", "/demos/"] }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
