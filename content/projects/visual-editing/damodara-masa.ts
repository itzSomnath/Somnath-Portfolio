import type { ProjectInput } from "../../schema";

/**
 * Real work, published at https://www.instagram.com/p/DfkmIsxPl7Y/
 * Credits and permission confirmed by the owner (18 Dec 2026) — see docs/permissions-log.md. Date: Instagram post date.
 */
const cover = { src: "/images/visual-editing/damodara-masa.webp", alt: "Title card “Damodar Maas” below a deity in blue and white with raised arms, garlands and a peacock feather.", w: 640, h: 1137, focal: "50% 50%" };

const project: ProjectInput = {
  slug: "damodara-masa",
  title: "Damodara Masa",
  summary: "A reel for Damodara month: the light of every diya offered with devotion and love for Lord Krishna.",
  discipline: "visual-editing",
  category: "events",
  date: "2026-11-10",
  order: 12,
  role: "Edit",
  cover,
  video: {
    instagramId: "DfkmIsxPl7Y",
    poster: cover,
    aspect: "9:16",
    externalUrl: "https://www.instagram.com/p/DfkmIsxPl7Y/",
    externalLabel: "Watch on Instagram",
  },
  links: [{ label: "Watch on Instagram", href: "https://www.instagram.com/p/DfkmIsxPl7Y/", kind: "external" }],
  credits: [{ name: "Gopal Das", role: "Shoot" }, { name: "Somnath Low", role: "Editing" }],
  caseStudy: {
    overview: "A Damodara Masa reel about a month of devotion, love and blessings, and the light of every diya.",
    output: [{ label: "Format", value: "Vertical 9:16 reel" }, { label: "Platform", value: "Instagram" }],
  },
};
export default project;
