import type { ProjectInput } from "../../schema";

/**
 * Real work, published at https://www.youtube.com/shorts/TkUcCjxhWd0
 * Credits and permission confirmed by the owner (18 Dec 2026) — see docs/permissions-log.md.
 */
const cover = { src: "/images/visual-editing/traditional-bridal-look-cover.webp", alt: "Cover “Traditional Look — model reel”: a model in a red and gold Bengali bridal sari with a silver crown.", w: 405, h: 720, focal: "50% 50%" };

const project: ProjectInput = {
  slug: "traditional-bridal-look",
  title: "Traditional Bridal Look — Model Reel",
  summary: "A fashion model reel in a traditional Bengali bridal look, graded in deep reds and gold, for Velora Visuals.",
  discipline: "visual-editing",
  category: "reels",
  order: 10,
  role: "Edit (with the Velora Visuals team)",
  cover,
  video: {
    youtubeId: "TkUcCjxhWd0",
    poster: cover,
    aspect: "9:16",
    durationSec: 42,
    uploadDate: "2026-12-18",
    externalUrl: "https://www.youtube.com/shorts/TkUcCjxhWd0",
    externalLabel: "Watch on YouTube",
  },
  links: [{ label: "Watch on YouTube", href: "https://www.youtube.com/shorts/TkUcCjxhWd0", kind: "external" }],
  credits: [{ name: "Velora Visuals team", role: "Shoot" }, { name: "Somnath Low", role: "Editing" }],
  caseStudy: {
    overview: "A vertical fashion reel of a model in a traditional bridal look, made with the Velora Visuals team.",
    output: [{ label: "Format", value: "Vertical 9:16 reel" }, { label: "Duration", value: "0:42" }, { label: "Platform", value: "YouTube Shorts" }],
  },
};
export default project;
