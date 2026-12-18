import type { ProjectInput } from "../../schema";

/**
 * Real work, published at https://www.instagram.com/p/DgIstfzSGHz/
 * The video here is a 10 s muted trailer cut from the post (5 × 2 s); the full film stays on Instagram.
 * Credits and permission confirmed by the owner (18 Dec 2026) — see docs/permissions-log.md. Date: Instagram post date.
 */
const cover = { src: "/images/visual-editing/rasa-utsav-cover.webp", alt: "Title card “Rasa Utsav” over decorated deities of Radha and Krishna surrounded by flowers and lamps.", w: 1280, h: 720, focal: "50% 50%" };

const project: ProjectInput = {
  slug: "rasa-utsav",
  title: "Rasa Utsav",
  summary: "A devotional reel celebrating the divine love of Radha and Krishna at Rasa Utsav.",
  discipline: "visual-editing",
  category: "spiritual",
  date: "2026-11-24",
  featured: true,
  order: 3,
  role: "Edit",
  cover,
  video: {
    instagramId: "DgIstfzSGHz",
    src: "/videos/visual-editing/rasa-utsav-trailer.mp4",
    type: "video/mp4",
    durationSec: 10,
    poster: cover,
    aspect: "16:9",
    externalUrl: "https://www.instagram.com/p/DgIstfzSGHz/",
    externalLabel: "Watch on Instagram",
  },
  links: [{ label: "Watch on Instagram", href: "https://www.instagram.com/p/DgIstfzSGHz/", kind: "external" }],
  credits: [{ name: "Gopal Das", role: "Shoot" }, { name: "Somnath Low", role: "Editing" }],
  caseStudy: {
    overview: "A reel from Rasa Utsav: a celebration of divine love, devotion and the grace of Radha and Krishna.",
    output: [{ label: "Format", value: "Horizontal 16:9 film" }, { label: "On this site", value: "10-second muted trailer" }, { label: "Full video", value: "Instagram" }],
  },
};
export default project;
