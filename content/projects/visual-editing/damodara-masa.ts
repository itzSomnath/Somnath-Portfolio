import type { ProjectInput } from "../../schema";

/**
 * Real work, published at https://www.instagram.com/p/DfkmIsxPl7Y/
 * The video here is a 10 s muted trailer cut from the post (5 × 2 s); the full film stays on Instagram.
 * Credits and permission confirmed by the owner (18 Dec 2026) — see docs/permissions-log.md. Date: Instagram post date.
 */
const cover = { src: "/images/visual-editing/damodara-masa-cover.webp", alt: "Title card “Damodar Maas” below a deity in blue and white with raised arms, garlands and a peacock feather.", w: 1280, h: 720, focal: "50% 50%" };

const project: ProjectInput = {
  slug: "damodara-masa",
  title: "Damodara Masa",
  summary: "A reel for Damodara month: the light of every diya offered with devotion and love for Lord Krishna.",
  discipline: "visual-editing",
  category: "spiritual",
  date: "2026-11-10",
  featured: true,
  order: 4,
  role: "Edit",
  cover,
  video: {
    instagramId: "DfkmIsxPl7Y",
    src: "/videos/visual-editing/damodara-masa-trailer.mp4",
    type: "video/mp4",
    durationSec: 10,
    poster: cover,
    aspect: "16:9",
    externalUrl: "https://www.instagram.com/p/DfkmIsxPl7Y/",
    externalLabel: "Watch on Instagram",
  },
  links: [{ label: "Watch on Instagram", href: "https://www.instagram.com/p/DfkmIsxPl7Y/", kind: "external" }],
  credits: [{ name: "Gopal Das", role: "Shoot" }, { name: "Somnath Low", role: "Editing" }],
  caseStudy: {
    overview: "A Damodara Masa reel about a month of devotion, love and blessings, and the light of every diya.",
    output: [{ label: "Format", value: "Horizontal 16:9 film" }, { label: "On this site", value: "10-second muted trailer" }, { label: "Full video", value: "Instagram" }],
  },
};
export default project;
