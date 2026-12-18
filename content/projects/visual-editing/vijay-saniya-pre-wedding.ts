import type { ProjectInput } from "../../schema";

/**
 * Real work, published at https://www.youtube.com/watch?v=9Sz_2ftwHGM
 * Credits and permission confirmed by the owner (18 Dec 2026) — see docs/permissions-log.md.
 */
const cover = { src: "/images/visual-editing/vijay-saniya-pre-wedding.webp", alt: "Title card “Vijay & Saniya — A Love Story, a pre-wedding film”: the couple in traditional clothes before an ornate palace, framed with pink flowers.", w: 1280, h: 720, focal: "50% 50%" };

const project: ProjectInput = {
  slug: "vijay-saniya-pre-wedding",
  title: "Vijay & Saniya — Pre-Wedding Film",
  summary: "A cinematic pre-wedding love story for Success Moment, cut as a short film with a soft, warm pastel grade.",
  discipline: "visual-editing",
  category: "cinematic",
  featured: true,
  order: 1,
  role: "Edit (with the Success Moment team)",
  cover,
  video: {
    youtubeId: "9Sz_2ftwHGM",
    poster: cover,
    aspect: "16:9",
    durationSec: 207,
    uploadDate: "2026-12-18",
    externalUrl: "https://www.youtube.com/watch?v=9Sz_2ftwHGM",
    externalLabel: "Watch on YouTube",
  },
  links: [{ label: "Watch on YouTube", href: "https://www.youtube.com/watch?v=9Sz_2ftwHGM", kind: "external" }],
  credits: [{ name: "Success Moment team", role: "Production and shoot" }, { name: "Somnath Low", role: "Editing" }],
  caseStudy: {
    overview: "A pre-wedding film for Success Moment that tells Vijay and Saniya's story as a short cinematic piece, moving between palace architecture, close moments and a riverside scene.",
    output: [{ label: "Format", value: "Horizontal 16:9 film" }, { label: "Duration", value: "3:27" }, { label: "Platform", value: "YouTube" }],
  },
};
export default project;
