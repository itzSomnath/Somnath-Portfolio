import type { ProjectInput } from "../../schema";

/**
 * Real work, published at https://www.instagram.com/p/DgIstfzSGHz/
 * Credits and permission confirmed by the owner (18 Dec 2026) — see docs/permissions-log.md. Date: Instagram post date.
 */
const cover = { src: "/images/visual-editing/rasa-utsav.webp", alt: "Title card “Rasa Utsav” over decorated deities of Radha and Krishna surrounded by flowers and lamps.", w: 640, h: 1137, focal: "50% 50%" };

const project: ProjectInput = {
  slug: "rasa-utsav",
  title: "Rasa Utsav",
  summary: "A devotional reel celebrating the divine love of Radha and Krishna at Rasa Utsav.",
  discipline: "visual-editing",
  category: "events",
  date: "2026-11-24",
  order: 10,
  role: "Edit",
  cover,
  video: {
    instagramId: "DgIstfzSGHz",
    poster: cover,
    aspect: "9:16",
    externalUrl: "https://www.instagram.com/p/DgIstfzSGHz/",
    externalLabel: "Watch on Instagram",
  },
  links: [{ label: "Watch on Instagram", href: "https://www.instagram.com/p/DgIstfzSGHz/", kind: "external" }],
  credits: [{ name: "Gopal Das", role: "Shoot" }, { name: "Somnath Low", role: "Editing" }],
  caseStudy: {
    overview: "A reel from Rasa Utsav: a celebration of divine love, devotion and the grace of Radha and Krishna.",
    output: [{ label: "Format", value: "Vertical 9:16 reel" }, { label: "Platform", value: "Instagram" }],
  },
};
export default project;
