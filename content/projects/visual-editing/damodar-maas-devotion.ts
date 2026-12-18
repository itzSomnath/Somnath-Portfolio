import type { ProjectInput } from "../../schema";

/**
 * Real work, published at https://www.instagram.com/p/De_yuHBz7c7/
 * Credits and permission confirmed by the owner (18 Dec 2026) — see docs/permissions-log.md. Date: Instagram post date.
 */
const cover = { src: "/images/visual-editing/damodar-maas-devotion.webp", alt: "Title card “Damodar Maas”: decorated deities above, and a devotee holding a lamp in a dim temple below.", w: 640, h: 1137, focal: "50% 50%" };

const project: ProjectInput = {
  slug: "damodar-maas-devotion",
  title: "Damodar Maas — A Month of Devotion",
  summary: "A Damodar Maas reel of evening worship: a month of devotion, faith and blessings.",
  discipline: "visual-editing",
  category: "events",
  date: "2026-10-27",
  order: 13,
  role: "Edit",
  cover,
  video: {
    instagramId: "De_yuHBz7c7",
    poster: cover,
    aspect: "9:16",
    externalUrl: "https://www.instagram.com/p/De_yuHBz7c7/",
    externalLabel: "Watch on Instagram",
  },
  links: [{ label: "Watch on Instagram", href: "https://www.instagram.com/p/De_yuHBz7c7/", kind: "external" }],
  credits: [{ name: "Gopal Das", role: "Shoot" }, { name: "Somnath Low", role: "Editing" }],
  caseStudy: {
    overview: "A reel for the start of Damodar Maas: a month of devotion, a heart full of faith and the blessings of Lord Damodara.",
    output: [{ label: "Format", value: "Vertical 9:16 reel" }, { label: "Platform", value: "Instagram" }],
  },
};
export default project;
