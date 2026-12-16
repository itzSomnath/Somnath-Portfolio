/**
 * content/cv.ts — the CV data (Part 13). Two targeted versions from ONE source:
 * both are identical in fact; each only changes the order and emphasis.
 *
 * Update workflow (≈ 5 min): edit this file → preview /cv/print/creative →
 * `npm run build:cv` → check the PDFs → commit & deploy.
 */
import { profile, skills, timeline } from "./profile";
import { site } from "./site";

export const CV_VARIANTS = ["creative", "technical"] as const;
export type CvVariant = (typeof CV_VARIANTS)[number];

export const cv = {
  /** Exact date — shown on the Resume page and inside the PDFs. Update on every change. */
  lastUpdated: "2026-12-16",
  fullName: "Somnath [EDIT: full name]",
  location: site.location,
  contactLine: "[EDIT: email · phone · links]",
  /** Passport photograph, 35 × 45 mm, top-right. Real photo only — no filters. */
  passportPhoto: null as null | { src: string; alt: string },
  variants: {
    creative: {
      label: "Creative CV",
      roleLine: "Photographer · Video Editor",
      file: "/cv/somnath-cv-creative.pdf",
      profile:
        "Photographer and video editor with ISKCON Durgapur, West Bengal, who also engineers and writes software. [EDIT: two sentences on the kind of visual work you do best.]",
      projectDisciplines: ["visual-editing", "photography"],
      projectsHeading: "Projects",
      skillsHeading: "Skills",
      skillGroups: ["Creative", "Software & tools", "Technical"],
    },
    technical: {
      label: "Technical CV",
      roleLine: "Developer · Engineer",
      file: "/cv/somnath-cv-technical.pdf",
      profile:
        "Developer and maker who engineers and writes software, alongside work as a photographer and video editor with ISKCON Durgapur. [EDIT: two sentences on what you build and with which tools.]",
      projectDisciplines: ["coding", "engineering"],
      projectsHeading: "Technical projects",
      skillsHeading: "Skills & stack",
      skillGroups: ["Technical", "Software & tools", "Creative"],
    },
  } satisfies Record<CvVariant, unknown>,
  timeline,
  skills,
  profile,
};
