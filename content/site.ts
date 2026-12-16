/**
 * content/site.ts — site-wide words and settings.
 *
 * CONTENT INTEGRITY (Brief & ground rules): only confirmed facts appear as real
 * content. Everything unconfirmed is marked [EDIT]. Run `npm run check:content`
 * to list every remaining placeholder before launch.
 */

export const site = {
  name: "Somnath",
  wordmark: "SOMNATH",
  descriptor: "Creative & Technical Portfolio",
  headline: { line1: "Where Creativity", line2: "Meets Technology." },
  philosophy: ["One identity.", "Multiple disciplines.", "One continuous journey."],
  roles: ["Photographer", "Video Editor", "Engineer", "Developer"],
  /** Short introduction — keep under 60 words. Confirmed role; rest is [EDIT]. */
  intro:
    "I’m Somnath — a photographer and video editor with ISKCON Durgapur, and a maker who also engineers and writes code.",
  introEdit: "[EDIT: one sentence on how you began.] [EDIT: one sentence on what you are building or learning now.]",
  philosophyText:
    "Photography taught me to see. Editing taught me to shape time. Engineering taught me how things are made, and code lets me build what I imagine. They are not four careers — they are one way of working.",
  positioning:
    "For clients, agencies and collaborators who want work that is both beautifully made and properly built, SOMNATH offers one continuous practice — visual storytelling through photography and editing, and technical craft through engineering and software — seen from a single point of view.",
  location: "Durgapur, West Bengal, India",
  affiliation: "ISKCON Durgapur, West Bengal",

  /** Public URL. Set NEXT_PUBLIC_SITE_URL on the host; this is the local fallback. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),

  /** [EDIT] Replace with your real address once the domain is bought (Phase 18). */
  email: "hello@somnath.example",
  /** [EDIT] working days you usually reply within */
  replyWithin: "[EDIT]",

  /** One handle everywhere (Part 03). Empty href = not yet supplied → shown as plain text. */
  socials: [
    { id: "instagram", label: "Instagram", href: "" },
    { id: "github", label: "GitHub", href: "" },
    { id: "linkedin", label: "LinkedIn", href: "" },
  ] as { id: "instagram" | "github" | "linkedin"; label: string; href: string }[],

  /** Availability line in the hero — one flag. Remove (set to null) if it ever becomes stale. */
  availability: "Available for select projects · [EDIT]" as string | null,

  /** "Now" note — what you are working on, dated. Set to null to hide. */
  now: {
    date: "[EDIT: date]",
    text: "[EDIT: one or two lines on what you are working on or learning right now.]",
  } as { date: string; text: string } | null,

  /** Update once a year (kept static so pages stay fully prerendered). */
  copyrightYear: 2026,
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/experience", label: "Experience" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
] as const;

/** SEO defaults (Part 20) */
export const seo = {
  defaultTitle: "Somnath — Photographer, Video Editor & Developer · Durgapur",
  titleTemplate: "%s | Somnath",
  description:
    "Creative & technical portfolio of Somnath: photography, video editing, engineering projects and software. Based in Durgapur, West Bengal.",
};
