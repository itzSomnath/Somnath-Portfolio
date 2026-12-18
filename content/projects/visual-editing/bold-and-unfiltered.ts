import type { ProjectInput } from "../../schema";

/**
 * Real work, published at https://www.youtube.com/shorts/-Jpkb8ZV-T4
 * Credits and permission confirmed by the owner (18 Dec 2026) — see docs/permissions-log.md.
 */
const cover = { src: "/images/visual-editing/bold-and-unfiltered.webp", alt: "A model in sunglasses and a red bandana leaning out of an old vehicle, with the words “Just Vibes”.", w: 405, h: 720, focal: "50% 50%" };

const project: ProjectInput = {
  slug: "bold-and-unfiltered",
  title: "Bold & Unfiltered — Model Reel",
  summary: "A moody fashion model reel with a confident, unfiltered style, made for Velora Visuals.",
  discipline: "visual-editing",
  category: "reels",
  order: 12,
  role: "Edit (with the Velora Visuals team)",
  cover,
  video: {
    youtubeId: "-Jpkb8ZV-T4",
    poster: cover,
    aspect: "9:16",
    durationSec: 24,
    uploadDate: "2026-12-18",
    externalUrl: "https://www.youtube.com/shorts/-Jpkb8ZV-T4",
    externalLabel: "Watch on YouTube",
  },
  links: [{ label: "Watch on YouTube", href: "https://www.youtube.com/shorts/-Jpkb8ZV-T4", kind: "external" }],
  credits: [{ name: "Velora Visuals team", role: "Shoot" }, { name: "Somnath Low", role: "Editing" }],
  caseStudy: {
    overview: "A short vertical fashion reel with a bold, moody look, made with the Velora Visuals team.",
    output: [{ label: "Format", value: "Vertical 9:16 reel" }, { label: "Duration", value: "0:24" }, { label: "Platform", value: "YouTube Shorts" }],
  },
};
export default project;
