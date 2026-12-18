import type { ProjectInput } from "../../schema";

/**
 * Real work, published at https://www.instagram.com/p/Dd0HeAazrZm/
 * The video here is a 10 s muted trailer cut from the post (5 × 2 s); the full film stays on Instagram.
 * Credits and permission confirmed by the owner (18 Dec 2026) — see docs/permissions-log.md. Date: Instagram post date.
 */
const cover = { src: "/images/visual-editing/agomoni.webp", alt: "Black-and-white close-up of an unfinished clay Durga idol, with the Bengali title “আগমনী” in red and white.", w: 640, h: 1138, focal: "50% 50%" };

const project: ProjectInput = {
  slug: "agomoni",
  title: "আগমনী — Agomoni",
  summary: "A Durga Puja teaser reel: in silence, under an artist's hands, the Goddess takes shape from clay. Ma is coming.",
  discipline: "visual-editing",
  category: "spiritual",
  date: "2026-09-28",
  personal: true,
  featured: true,
  order: 7,
  role: "Shoot and edit",
  cover,
  video: {
    instagramId: "Dd0HeAazrZm",
    src: "/videos/visual-editing/agomoni-trailer.mp4",
    type: "video/mp4",
    durationSec: 10,
    poster: cover,
    aspect: "9:16",
    externalUrl: "https://www.instagram.com/p/Dd0HeAazrZm/",
    externalLabel: "Watch on Instagram",
  },
  links: [{ label: "Watch on Instagram", href: "https://www.instagram.com/p/Dd0HeAazrZm/", kind: "external" }],
  credits: [{ name: "Somnath Low", role: "Shoot and editing" }],
  caseStudy: {
    overview: "An Agomoni reel for the start of Durga Puja season: the making of a clay idol, shot and edited by me, about the waiting before Ma arrives.",
    output: [{ label: "Format", value: "Vertical 9:16 reel" }, { label: "On this site", value: "10-second muted trailer" }, { label: "Full video", value: "Instagram" }],
  },
};
export default project;
