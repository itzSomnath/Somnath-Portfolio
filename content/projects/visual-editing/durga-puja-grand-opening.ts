import type { ProjectInput } from "../../schema";

/**
 * Real work, published at https://www.youtube.com/watch?v=cCPsJRcmYFc
 * Credits and permission confirmed by the owner (18 Dec 2026) — see docs/permissions-log.md.
 */
const cover = { src: "/images/visual-editing/durga-puja-grand-opening.webp", alt: "Title card “Grand Durga Puja Opening with Prosenjit”: the actor with folded hands and a microphone beside an image of Goddess Durga.", w: 1280, h: 720, focal: "50% 50%" };

const project: ProjectInput = {
  slug: "durga-puja-grand-opening",
  title: "Grand Durga Puja Opening with Prosenjit",
  summary: "Festival highlights of a grand Durga Puja opening with Prosenjit, edited for Velora Visuals.",
  discipline: "visual-editing",
  category: "events",
  date: "2026",
  order: 13,
  role: "Edit (with the Velora Visuals team)",
  cover,
  video: {
    youtubeId: "cCPsJRcmYFc",
    poster: cover,
    aspect: "16:9",
    durationSec: 140,
    uploadDate: "2026-12-18",
    externalUrl: "https://www.youtube.com/watch?v=cCPsJRcmYFc",
    externalLabel: "Watch on YouTube",
  },
  links: [{ label: "Watch on YouTube", href: "https://www.youtube.com/watch?v=cCPsJRcmYFc", kind: "external" }],
  credits: [{ name: "Velora Visuals team", role: "Shoot" }, { name: "Somnath Low", role: "Editing" }],
  caseStudy: {
    overview: "A highlights film of the grand opening of a Durga Puja in 2026 with Prosenjit, covering the stage, the inauguration and the celebrations, edited for Velora Visuals.",
    output: [{ label: "Format", value: "Horizontal 16:9 highlights" }, { label: "Duration", value: "2:20" }, { label: "Platform", value: "YouTube" }],
  },
};
export default project;
