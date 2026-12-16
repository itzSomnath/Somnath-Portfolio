import type { DisciplineId } from "./schema";

export type Discipline = {
  id: DisciplineId;
  number: string; // "01" … "04" — gold italic numerals label each discipline site-wide
  title: string;
  shortTitle: string;
  /** One-line description used on Home and the Work hub */
  tagline: string;
  /** Intro for the discipline page */
  intro: string;
  /** Filter categories (Phase 02: fixed per discipline). `id` is used in the URL hash. */
  categories: { id: string; label: string }[];
  /** Label printed on discipline imagery placeholders */
  imageLabel: string;
  /** Enquiry type pre-selected on the contact form */
  enquiry: EnquiryType;
};

export const ENQUIRY_TYPES = [
  { id: "video", label: "Video editing" },
  { id: "photo", label: "Photography" },
  { id: "engineering", label: "Engineering" },
  { id: "development", label: "Development" },
  { id: "other", label: "Other" },
] as const;
export type EnquiryType = (typeof ENQUIRY_TYPES)[number]["id"];

export const disciplines: Discipline[] = [
  {
    id: "visual-editing",
    number: "01",
    title: "Visual Editing",
    shortTitle: "Visual Editing",
    tagline: "Reels, cinematic edits and long-form stories, cut to rhythm.",
    intro:
      "Reels, shorts, cinematic edits, long-form stories and photo editing. Sample content shown — replace with your own work.",
    categories: [
      { id: "reels", label: "Reels" },
      { id: "shorts", label: "Shorts" },
      { id: "cinematic", label: "Cinematic" },
      { id: "long-form", label: "Long-form" },
      { id: "events", label: "Events & festivals" },
      { id: "experiments", label: "Experiments" },
      { id: "photo-editing", label: "Photo editing" },
    ],
    imageLabel: "REEL FRAME",
    enquiry: "video",
  },
  {
    id: "photography",
    number: "02",
    title: "Photography",
    shortTitle: "Photography",
    tagline: "Portraits, events and festivals, photographed with intent.",
    intro:
      "Portraits, events and festivals, photographed with intent. Sample frames shown — your photographs go here.",
    categories: [
      { id: "portraits", label: "Portraits" },
      { id: "events", label: "Events" },
      { id: "festivals", label: "Festivals" },
      { id: "documentary", label: "Documentary" },
      { id: "cinematic", label: "Cinematic" },
      { id: "personal", label: "Personal" },
    ],
    imageLabel: "PHOTOGRAPH",
    enquiry: "photo",
  },
  {
    id: "engineering",
    number: "03",
    title: "Engineering",
    shortTitle: "Engineering",
    tagline: "Prototypes and experiments, documented honestly.",
    intro:
      "An indexed archive of technical projects, prototypes and experiments — each documented with only what is true.",
    categories: [
      { id: "technical", label: "Technical project" },
      { id: "prototype", label: "Prototype" },
      { id: "experiment", label: "Experiment" },
    ],
    imageLabel: "PROJECT PHOTO",
    enquiry: "engineering",
  },
  {
    id: "coding",
    number: "04",
    title: "Coding & Development",
    shortTitle: "Coding & Dev",
    tagline: "Websites, applications and software, shipped and open.",
    intro:
      "Web development, software and experiments — every project shows its stack, status and links, with a live preview where it is safe.",
    categories: [
      { id: "web", label: "Web development" },
      { id: "software", label: "Software" },
      { id: "apps", label: "Applications" },
      { id: "experiments", label: "Experiments" },
      { id: "personal", label: "Personal projects" },
    ],
    imageLabel: "SCREENSHOT",
    enquiry: "development",
  },
];

export function getDiscipline(id: string): Discipline | undefined {
  return disciplines.find((d) => d.id === id);
}

export function categoryLabel(discipline: DisciplineId, categoryId: string): string {
  return getDiscipline(discipline)?.categories.find((c) => c.id === categoryId)?.label ?? categoryId;
}
