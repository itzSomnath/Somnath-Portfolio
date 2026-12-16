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
};

export type SkillLevel = "Learning" | "Working knowledge" | "Professional" | "Advanced";

export type Skill = {
  name: string;
  /** Leave undefined unless you can back it with real work */
  level?: SkillLevel;
  note?: string;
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
    end: "[EDIT: expected graduation]",
    title: "B.Tech [EDIT: branch]",
    organisation: "[EDIT: college / university]",
    location: "[EDIT]",
    // Add branch, college and years above when known.
    summary: "Currently studying for a B.Tech in engineering.",
    bullets: ["[EDIT: relevant coursework or project, with date]", "[EDIT: technical club, hackathon or certification — only if real]"],
    evidence: [{ label: "Coding projects", href: "/work/coding" }],
    confirmed: true,
  },
  {
    id: "iskcon-durgapur",
    kind: "role",
    start: "[EDIT: start date]",
    end: "Present",
    title: "Photographer & Video Editor",
    organisation: "ISKCON Durgapur",
    location: "West Bengal, India",
    // Add responsibilities and notable events with dates in the bullets.
    summary: "Photography and video editing for ISKCON Durgapur.",
    bullets: [
      "[EDIT: outcome-focused responsibility, e.g. what you photograph or edit and for whom]",
      "[EDIT: a notable event or series you covered, with date]",
      "[EDIT: delivery — formats, platforms, turnaround]",
    ],
    evidence: [
      { label: "Visual Editing work", href: "/work/visual-editing" },
      { label: "Photography work", href: "/work/photography" },
    ],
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
    id: "school",
    kind: "education",
    start: "[EDIT: dates]",
    title: "School education",
    organisation: "[EDIT: school · board]",
    summary: "Placeholder. Use exact dates.",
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
      { name: "Programming languages [EDIT]", evidence: [{ label: "Sample Tool", href: "/work/coding/sample-tool" }] },
      {
        name: "Web technologies",
        note: "Next.js, TypeScript and Tailwind CSS — used to build this website.",
        evidence: [{ label: "This portfolio website", href: "/work/coding/somnath-portfolio" }],
      },
      { name: "Software development", evidence: [{ label: "Sample Web App", href: "/work/coding/sample-web-app" }] },
      { name: "Engineering fundamentals — B.Tech [EDIT: branch]", evidence: [{ label: "Coding projects", href: "/work/coding" }] },
      { name: "Development tools [EDIT]", evidence: [{ label: "Sample Code Experiment", href: "/work/coding/sample-experiment-code" }] },
    ],
  },
  {
    group: "Creative",
    items: [
      {
        name: "Video editing",
        note: "Short-form reels, event and festival edits. [EDIT: confirm for whom]",
        evidence: [
          { label: "Sample Reel", href: "/work/visual-editing/sample-reel-festival" },
          { label: "Sample Cinematic Edit", href: "/work/visual-editing/sample-cinematic-edit" },
        ],
      },
      { name: "Photo editing", evidence: [{ label: "Sample Photo Retouch", href: "/work/visual-editing/sample-photo-retouch" }] },
      { name: "Photography", evidence: [{ label: "Sample Festival Series", href: "/work/photography/sample-festival-series" }] },
      { name: "Visual storytelling", evidence: [{ label: "Sample Long-form Story", href: "/work/visual-editing/sample-long-form" }] },
      { name: "Colour grading", evidence: [{ label: "Sample Cinematic Frames", href: "/work/photography/sample-cinematic-frames" }] },
    ],
  },
  {
    group: "Software & tools",
    items: [
      { name: "Video editing software [EDIT: confirm — e.g. DaVinci Resolve]", evidence: [{ label: "Sample Cinematic Edit", href: "/work/visual-editing/sample-cinematic-edit" }] },
      { name: "Other editing tools [EDIT]", evidence: [{ label: "Sample Reel", href: "/work/visual-editing/sample-reel-02" }] },
      { name: "Photo-editing software [EDIT]", evidence: [{ label: "Sample Photo Retouch", href: "/work/visual-editing/sample-photo-retouch" }] },
      { name: "Editors & environments [EDIT]", evidence: [{ label: "This portfolio website", href: "/work/coding/somnath-portfolio" }] },
      { name: "Version control [EDIT]", evidence: [{ label: "This portfolio website", href: "/work/coding/somnath-portfolio" }] },
    ],
  },
]);
