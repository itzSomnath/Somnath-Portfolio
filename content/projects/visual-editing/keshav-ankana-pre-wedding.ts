import type { ProjectInput } from "../../schema";

/**
 * Real work, published at https://www.instagram.com/p/Dd3Etz-TLrC/
 * The video here is a 10 s muted trailer cut from the post (5 × 2 s); the full film stays on Instagram.
 * Credits and permission confirmed by the owner (18 Dec 2026) — see docs/permissions-log.md. Date: Instagram post date.
 */
const cover = { src: "/images/visual-editing/keshav-ankana-pre-wedding.webp", alt: "Three stacked frames of a couple in red and white traditional clothes walking in front of a white temple.", w: 640, h: 1138, focal: "50% 50%" };

const project: ProjectInput = {
  slug: "keshav-ankana-pre-wedding",
  title: "Keshav × Ankana — Pre-Wedding Reel",
  summary: "A pre-wedding reel film for Velora Visuals: the story of two hearts, framed at a white temple.",
  discipline: "visual-editing",
  category: "reels",
  date: "2026-09-29",
  featured: true,
  order: 2,
  role: "Edit",
  cover,
  video: {
    instagramId: "Dd3Etz-TLrC",
    src: "/videos/visual-editing/keshav-ankana-pre-wedding-trailer.mp4",
    type: "video/mp4",
    durationSec: 10,
    poster: cover,
    aspect: "9:16",
    externalUrl: "https://www.instagram.com/p/Dd3Etz-TLrC/",
    externalLabel: "Watch on Instagram",
  },
  links: [{ label: "Watch on Instagram", href: "https://www.instagram.com/p/Dd3Etz-TLrC/", kind: "external" }],
  credits: [{ name: "Velora Visuals team", role: "Shoot" }, { name: "Somnath Low", role: "Editing" }],
  caseStudy: {
    overview: "A pre-wedding reel film by Velora Visuals for Keshav and Ankana, cut as a short love story.",
    output: [{ label: "Format", value: "Vertical 9:16 reel" }, { label: "On this site", value: "10-second muted trailer" }, { label: "Full video", value: "Instagram" }],
  },
};
export default project;
