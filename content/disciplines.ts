import { stripEdits } from "@/lib/edit";
import type { DisciplineId } from "./schema";

export type Discipline = {
  id: DisciplineId;
  number: string; // "01" … "03" — gold italic numerals label each discipline site-wide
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
  { id: "development", label: "Software / development" },
  { id: "video", label: "Video editing" },
  { id: "photo", label: "Photography" },
  { id: "other", label: "Other" },
] as const;
export type EnquiryType = (typeof ENQUIRY_TYPES)[number]["id"];

/** Coding comes first: engineering student first (decided 16 Dec 2026). */
export const disciplines: Discipline[] = stripEdits([
  {
    id: "coding",
    number: "01",
    title: "Coding Projects",
    shortTitle: "Coding",
    tagline: "Software and web projects, built with an engineer’s discipline.",
    intro:
      "Software, web and engineering-led projects from my B.Tech years — every project shows its stack, status and links, with a live preview where it is safe.",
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
  {
    id: "visual-editing",
    number: "02",
    title: "Visual Edit",
    shortTitle: "Visual Edit",
    tagline: "Reels, cinematic edits and long-form stories, cut to rhythm.",
    intro:
      "Wedding films, fashion and maternity reels, festival highlights, devotional reels and a full-length podcast — edited for studios, creators and my own stories.",
    categories: [
      { id: "spiritual", label: "Spiritual" },
      { id: "reels", label: "Reels" },
      { id: "shorts", label: "Shorts" },
      { id: "cinematic", label: "Cinematic" },
      { id: "long-form", label: "Long-form" },
      { id: "events", label: "Events & festivals" },
      { id: "experiments", label: "Experiments" },
    ],
    imageLabel: "REEL FRAME",
    enquiry: "video",
  },
  {
    id: "photo-editing",
    number: "03",
    title: "Photo Edit",
    shortTitle: "Photo Edit",
    tagline: "Festival and street photographs, finished in colour and black and white.",
    intro:
      "Photographs shot by other photographers and edited by me — the colour, contrast and finish of every frame. Each series credits the photographer.",
    categories: [
      { id: "festivals", label: "Festivals" },
      { id: "street", label: "City & street" },
    ],
    imageLabel: "PHOTOGRAPH",
    enquiry: "photo",
  },
  {
    id: "photography",
    number: "04",
    title: "Photography",
    shortTitle: "Photography",
    tagline: "Portraits, events and festivals, photographed with intent.",
    intro:
      "Photographs I shot and edited myself — temple festivals, deities in darshan and the moments around them.",
    categories: [
      { id: "devotional", label: "Devotional" },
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
]);

export function getDiscipline(id: string): Discipline | undefined {
  return disciplines.find((d) => d.id === id);
}

export function categoryLabel(discipline: DisciplineId, categoryId: string): string {
  return getDiscipline(discipline)?.categories.find((c) => c.id === categoryId)?.label ?? categoryId;
}
