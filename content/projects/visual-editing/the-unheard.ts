import type { ProjectInput } from "../../schema";

/**
 * Real work, published at https://www.instagram.com/p/Ddtg7RDTcXw/
 * The video here is a 10 s muted trailer cut from the post (5 × 2 s); the full film stays on Instagram.
 * Credits and permission confirmed by the owner (18 Dec 2026) — see docs/permissions-log.md. Date: Instagram post date.
 */
const cover = { src: "/images/visual-editing/the-unheard.webp", alt: "Black-and-white image of a woman in a white sari, her eyes bound with cloth and her hands over her face.", w: 640, h: 1138, focal: "50% 50%" };

const project: ProjectInput = {
  slug: "the-unheard",
  title: "অবদমিত — The Unheard",
  summary: "A short film reel about a woman's silent suffering and a world that chooses not to see it.",
  discipline: "visual-editing",
  category: "cinematic",
  date: "2026-09-25",
  order: 8,
  role: "Edit",
  cover,
  video: {
    instagramId: "Ddtg7RDTcXw",
    src: "/videos/visual-editing/the-unheard-trailer.mp4",
    type: "video/mp4",
    durationSec: 10,
    poster: cover,
    aspect: "9:16",
    externalUrl: "https://www.instagram.com/p/Ddtg7RDTcXw/",
    externalLabel: "Watch on Instagram",
  },
  links: [{ label: "Watch on Instagram", href: "https://www.instagram.com/p/Ddtg7RDTcXw/", kind: "external" }],
  credits: [{ name: "Tuhin Nayak Films", role: "Concept" }, { name: "Indrani Mukherjee", role: "Muse" }, { name: "Tuhin Nayak and Apu Bouri", role: "Shoot" }, { name: "Sumo Som", role: "Colour" }, { name: "Somnath Low", role: "Editing" }],
  caseStudy: {
    overview: "A concept reel by Tuhin Nayak Films. A blindfolded woman cries out while no one listens: a story about people who are not blind or deaf, but choose not to see or hear.",
    output: [{ label: "Format", value: "Vertical 9:16 reel" }, { label: "On this site", value: "10-second muted trailer" }, { label: "Full video", value: "Instagram" }],
  },
};
export default project;
