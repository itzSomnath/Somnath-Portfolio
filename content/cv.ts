import { stripEdits } from "@/lib/edit";
/**
 * content/cv.ts — the CV data (Part 13). Two targeted versions from ONE source:
 * both are identical in fact; each only changes the order and emphasis.
 *
 * Update workflow (≈ 5 min): edit this file → preview /cv/print/creative →
 * `npm run build:cv` → check the PDFs → commit & deploy.
 */
import { profile, skills, timeline } from "./profile";
import { site } from "./site";

/** Technical first — engineering is the main profession (16 Dec 2026). */
export const CV_VARIANTS = ["technical", "creative"] as const;
export type CvVariant = (typeof CV_VARIANTS)[number];

export const cv = stripEdits({
  /** Exact date — shown on the Resume page and inside the PDFs. Update on every change. */
  lastUpdated: "2026-12-16",
  fullName: "Somnath [EDIT: full name]",
  location: site.location,
  /** Email from site.ts; add a phone number here only if you want it on the CV. */
  contactLine: site.email,
  /** Passport photograph, 35 × 45 mm, top-right. Real photo only — no filters. */
  passportPhoto: null as null | { src: string; alt: string },
  variants: {
    technical: {
      label: "Technical CV",
      roleLine: "B.Tech Engineering Student · Developer",
      file: "/cv/somnath-cv-technical.pdf",
      profile:
        "B.Tech engineering student [EDIT: branch, college] who builds software, alongside work as a photographer and video editor with ISKCON Durgapur. [EDIT: two sentences on what you build and with which tools.]",
      projectDisciplines: ["coding"],
      projectsHeading: "Technical projects",
      skillsHeading: "Skills & stack",
      skillGroups: ["Technical", "Software & tools", "Creative"],
    },
    creative: {
      label: "Creative CV",
      roleLine: "Photographer · Video Editor",
      file: "/cv/somnath-cv-creative.pdf",
      profile:
        "Photographer and video editor with ISKCON Durgapur, West Bengal, and a B.Tech engineering student who builds software. [EDIT: two sentences on the kind of visual work you do best.]",
      projectDisciplines: ["visual-editing", "photography"],
      projectsHeading: "Projects",
      skillsHeading: "Skills",
      skillGroups: ["Creative", "Software & tools", "Technical"],
    },
  } satisfies Record<CvVariant, unknown>,
  timeline,
  skills,
  profile,
});
