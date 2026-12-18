import { stripEdits } from "@/lib/edit";
/**
 * content/profile.ts — About, Experience, Skills (Parts 11–12).
 * One file drives the About page, the Experience timeline and both CVs.
 *
 * Rules: exact dates; newest first; evidence linked where it exists; proficiency
 * words only when supportable; no percentage bars; nothing you cannot show.
 */

export type TimelineEntry = {
  id: string;
  kind: "role" | "coding" | "education" | "achievement";
  /** Exact dates. Use "[EDIT: …]" until known. `end: "Present"` for current roles. */
  start: string;
  end?: string;
  title: string;
  organisation: string;
  location?: string;
  summary: string;
  /** 3–5 outcome-focused bullets */
  bullets?: string[];
  /** Links to work on this site or evidence (certificates, published pieces) */
  evidence?: { label: string; href: string }[];
  /** true = confirmed fact; false = placeholder structure awaiting real content */
  confirmed: boolean;
  /** Education: square logo under /public, and the result as given (e.g. "92%") */
  logo?: string;
  level?: string;
  result?: string;
};

export type SkillLevel = "Learning" | "Working knowledge" | "Professional" | "Advanced";

export type Skill = {
  name: string;
  /** Leave undefined unless you can back it with real work */
  level?: SkillLevel;
  note?: string;
  /** Square logo under /public, shown beside the name */
  logo?: string;
  evidence: { label: string; href: string }[];
};

export const LEVEL_MEANING: Record<SkillLevel, string> = {
  Learning: "Studying actively; has built small projects; no professional use yet",
  "Working knowledge": "Uses it regularly in personal or volunteer work; can show examples",
  Professional: "Delivers work with it to others (clients, organisation) and can show or reference that work",
  Advanced: "Sets conventions for others or solves hard, unusual problems with it; evidence required",
};

export const profile = stripEdits({
  aboutHeading: "Hello, I’m Somnath.",
  /** First person, short paragraphs, no superlatives. 300–450 words when complete. */
  story: [
    "I’m a B.Tech engineering student who builds software, and a photographer and video editor working with ISKCON Durgapur in West Bengal.",
    "[EDIT: your story in 3–4 short paragraphs, first person — your branch and college, how you began, what you build, and how code, editing and photography connect.]",
  ],
  journeys: {
    creative: "[EDIT: your creative journey — photography and editing. Dates and real examples only.]",
    technical: "[EDIT: your technical journey — B.Tech studies and code. Dates and real examples only.]",
  },
  interests: ["[EDIT: interest]", "[EDIT: interest]", "[EDIT: interest]"],
  goals: "[EDIT: what you want to build, learn or work on next — one or two sentences.]",
});

/** Every entry, including placeholder structure (listed by check:content). */
const timelineAll: TimelineEntry[] = stripEdits([
  {
    id: "btech",
    kind: "education",
    start: "[EDIT: start year]",
    // Currently studying; replace "Present" with the expected graduation year when known.
    end: "Present",
    title: "B.Tech — Data Science & AI",
    level: "Undergraduate",
    result: "Currently studying",
    organisation: "[EDIT: college / university]",
    location: "[EDIT]",
    // Add branch, college and years above when known.
    summary: "Currently pursuing a B.Tech in Data Science & AI, alongside part-time work as a photographer and video editor with ISKCON Durgapur.",
    bullets: ["[EDIT: relevant coursework or project, with date]", "[EDIT: technical club, hackathon or certification — only if real]"],
    evidence: [{ label: "Coding projects", href: "/work/coding" }],
    confirmed: true,
  },
  {
    id: "iskcon-durgapur",
    kind: "role",
    start: "[EDIT: start date]",
    end: "Present",
    title: "Photographer & Video Editor (Part-time)",
    organisation: "ISKCON Durgapur",
    location: "West Bengal, India",
    // Add responsibilities and notable events with dates in the bullets.
    summary: "Part-time, alongside my B.Tech — working with the Live Department at ISKCON Durgapur, contributing to photography, festival documentation and video editing.",
    bullets: [
      "[EDIT: outcome-focused responsibility, e.g. what you photograph or edit and for whom]",
      "[EDIT: a notable event or series you covered, with date]",
      "[EDIT: delivery — formats, platforms, turnaround]",
    ],
    evidence: [
      { label: "Visual Edit work", href: "/work/visual-editing" },
      { label: "Photo Edit work", href: "/work/photo-editing" },
      { label: "Photography work", href: "/work/photography" },
    ],
    confirmed: true,
  },
  {
    id: "class-12",
    kind: "education",
    start: "[EDIT: year]",
    title: "Higher Secondary (Class XII) — Pure Science",
    level: "Class XII",
    organisation: "Purv International School",
    summary: "Pure Science — 92%.",
    result: "92%",
    logo: "/images/logos/purv-international-school.webp",
    confirmed: true,
  },
  {
    id: "class-10",
    kind: "education",
    start: "[EDIT: year]",
    title: "Madhyamik (Class X)",
    level: "Class X",
    organisation: "Surenchandra Modern School",
    summary: "Madhyamik examination — 72%.",
    result: "72%",
    logo: "/images/logos/surenchandra-modern-school.webp",
    confirmed: true,
  },
  {
    id: "coding-milestone",
    kind: "coding",
    start: "[EDIT: dates]",
    title: "Coding project milestone",
    organisation: "[EDIT]",
    summary: "Placeholder. Link to a real project.",
    evidence: [{ label: "This portfolio website", href: "/work/coding/somnath-portfolio" }],
    confirmed: false,
  },
  {
    id: "achievement",
    kind: "achievement",
    start: "[EDIT: date]",
    title: "Achievement",
    organisation: "[EDIT: issuer]",
    summary: "Add only verified achievements, with evidence link or certificate.",
    confirmed: false,
  },
]);

/** What the site shows: confirmed entries only — placeholder structure stays hidden. */
export const timeline: TimelineEntry[] = timelineAll.filter((e) => e.confirmed);

export const skills: { group: string; items: Skill[] }[] = stripEdits([
  {
    group: "Technical",
    items: [
      { name: "Programming languages", note: "JavaScript and TypeScript.", evidence: [{ label: "Coding projects", href: "/work/coding" }] },
      {
        name: "Web technologies",
        note: "Next.js, React, HTML & CSS and Tailwind CSS — used to build this website.",
        evidence: [{ label: "This portfolio website", href: "/work/coding/somnath-portfolio" }],
      },
      { name: "Software development", evidence: [{ label: "Coding projects", href: "/work/coding" }] },
      { name: "Engineering fundamentals — B.Tech, Data Science & AI", evidence: [{ label: "Coding projects", href: "/work/coding" }] },
      { name: "Development tools [EDIT]", evidence: [{ label: "Coding projects", href: "/work/coding" }] },
    ],
  },
  {
    group: "Creative",
    items: [
      {
        name: "Video editing",
        note: "Short-form reels, event and festival edits. [EDIT: confirm for whom]",
        evidence: [
          { label: "Keshav × Ankana pre-wedding reel", href: "/work/visual-editing/keshav-ankana-pre-wedding" },
          { label: "Vijay & Saniya pre-wedding film", href: "/work/visual-editing/vijay-saniya-pre-wedding" },
        ],
      },
      { name: "Photo editing", evidence: [{ label: "Durga Puja — From Clay to Pandal", href: "/work/photo-editing/durga-puja-clay-to-pandal" }] },
      { name: "Photography", evidence: [{ label: "Rash Purnima — Radha Krishna in Silver", href: "/work/photography/rash-purnima" }] },
      { name: "Visual storytelling", evidence: [{ label: "The Unheard", href: "/work/visual-editing/the-unheard" }] },
      { name: "Colour grading", evidence: [{ label: "Vijay & Saniya pre-wedding film", href: "/work/visual-editing/vijay-saniya-pre-wedding" }] },
    ],
  },
  {
    group: "Software & tools",
    items: [
      { name: "DaVinci Resolve", level: "Professional", note: "Editing, colour grading and sound for films and reels.", logo: "/images/logos/davinci-resolve.svg", evidence: [{ label: "Visual Edit work", href: "/work/visual-editing" }] },
      { name: "Adobe Photoshop", level: "Professional", note: "Retouching, compositing and finishing photographs.", logo: "/images/logos/photoshop.svg", evidence: [{ label: "Photo Edit work", href: "/work/photo-editing" }, { label: "Photography", href: "/work/photography" }] },
      { name: "Adobe Lightroom", level: "Professional", note: "Colour grading and black-and-white edits for photo series.", logo: "/images/logos/lightroom.svg", evidence: [{ label: "Photo Edit work", href: "/work/photo-editing" }, { label: "Photography", href: "/work/photography" }] },
      { name: "Editors & environments [EDIT]", evidence: [{ label: "This portfolio website", href: "/work/coding/somnath-portfolio" }] },
      { name: "Version control [EDIT]", evidence: [{ label: "This portfolio website", href: "/work/coding/somnath-portfolio" }] },
    ],
  },
]);
