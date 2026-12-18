import { stripEdits } from "@/lib/edit";
/**
 * content/site.ts — site-wide words and settings.
 *
 * CONTENT INTEGRITY (Brief & ground rules): only confirmed facts appear as real
 * content. Everything unconfirmed is marked [EDIT]. Run `npm run check:content`
 * to list every remaining placeholder before launch.
 */

export const site = stripEdits({
  name: "Somnath",
  wordmark: "SOMNATH",
  descriptor: "Creative & Technical Portfolio",
  headline: { line1: "Where Creativity", line2: "Meets Technology." },
  philosophy: ["One identity.", "Multiple disciplines.", "One continuous journey."],
  roles: ["B.Tech Engineering Student", "Developer", "Photographer", "Video Editor"],
  /** Short introduction under the hero headline — Somnath’s own words (18 Dec 2026). */
  intro:
    "Curious by nature, creative by passion. I’m Somnath — exploring the world of technology, photography and visual editing while turning ideas into meaningful digital and visual experiences.",
  /** Branch and college are not confirmed yet */
  study: "B.Tech in Data Science & AI · [EDIT: college], [EDIT: years]",
  introEdit: "[EDIT: one sentence on how you began.] [EDIT: one sentence on what you are building or learning now.]",
  philosophyText:
    "Engineering teaches me how things are made, and code lets me build what I imagine. Photography taught me to see, and editing to shape time. They are not three careers — they are one way of working.",
  positioning:
    "An engineering student first: SOMNATH builds software with an engineer’s discipline, and brings the same care to photography and video editing — work that is both properly built and beautifully made, seen from a single point of view.",
  location: "Durgapur, West Bengal, India",
  affiliation: "ISKCON Durgapur, West Bengal",

  /** Public URL. Set NEXT_PUBLIC_SITE_URL on the host; this is the local fallback. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),

  /** Public contact address (shown on the site and in the CVs). */
  email: "somnathlow789@gmail.com",
  /** [EDIT] working days you usually reply within */
  replyWithin: "[EDIT]",

  /** One handle everywhere (Part 03). Empty href = not yet supplied → shown as plain text. */
  socials: [
    { id: "instagram", label: "Instagram", handle: "@_.itz.somnath._", href: "https://www.instagram.com/_.itz.somnath._/" },
    { id: "github", label: "GitHub", handle: "itzSomnath", href: "https://github.com/itzSomnath" },
    // LinkedIn: add { id: "linkedin", … } here later — the icon is ready in SocialLinks.
  ] as { id: "instagram" | "github" | "linkedin"; label: string; handle: string; href: string }[],

  /** Availability line in the hero — one flag. Remove (set to null) if it ever becomes stale. */
  availability: "Available for select projects" as string | null,

  /** "Now" note — what you are working on, dated. Set to null to hide. */
  now: {
    date: "[EDIT: date]",
    text: "[EDIT: one or two lines on what you are working on or learning right now.]",
  } as { date: string; text: string } | null,

  /** Update once a year (kept static so pages stay fully prerendered). */
  copyrightYear: 2026,
} as const);

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/experience", label: "Experience" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
] as const;

/** SEO defaults (Part 20) */
export const seo = stripEdits({
  defaultTitle: "Somnath — B.Tech Engineering Student, Developer, Photographer & Video Editor · Durgapur",
  titleTemplate: "%s | Somnath",
  description:
    "Portfolio of Somnath, a B.Tech engineering student in Durgapur, West Bengal: coding projects, video editing and photography.",
});
