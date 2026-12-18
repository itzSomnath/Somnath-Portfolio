import type { ProjectInput } from "../../schema";

/**
 * Real work, published at https://www.youtube.com/watch?v=GOyVRgQx0-M
 * Credits and permission confirmed by the owner (18 Dec 2026) — see docs/permissions-log.md.
 */
const cover = { src: "/images/visual-editing/cyber-crime-podcast.webp", alt: "Podcast thumbnail “Cyber Crime”: host Sanjana and advocate Pranoy Ghosh on either side of a hooded figure at a laptop.", w: 1280, h: 720, focal: "50% 50%" };

const project: ProjectInput = {
  slug: "cyber-crime-podcast",
  title: "Cyber Crime Podcast with Advocate Pranoy Ghosh",
  summary: "A full-length podcast episode for Nagorik Adda: host Sanjana in conversation with cyber-law advocate Pranoy Ghosh.",
  discipline: "visual-editing",
  category: "long-form",
  order: 14,
  role: "Edit (with the Nagorik Adda team)",
  software: ["DaVinci Resolve"],
  cover,
  video: {
    youtubeId: "GOyVRgQx0-M",
    poster: cover,
    aspect: "16:9",
    durationSec: 3190,
    uploadDate: "2026-12-18",
    externalUrl: "https://www.youtube.com/watch?v=GOyVRgQx0-M",
    externalLabel: "Watch on YouTube",
  },
  links: [{ label: "Watch on YouTube", href: "https://www.youtube.com/watch?v=GOyVRgQx0-M", kind: "external" }],
  credits: [{ name: "Nagorik Adda team", role: "Production" }, { name: "Sanjana", role: "Host" }, { name: "Pranoy Ghosh", role: "Guest, cyber-law advocate" }, { name: "Somnath Low", role: "Editing" }],
  caseStudy: {
    overview: "A long-form podcast for Nagorik Adda, in which host Sanjana talks to advocate Pranoy Ghosh about cyber crime. A two-camera conversation edited into a complete 53-minute episode.",
    output: [{ label: "Format", value: "Horizontal 16:9, two-camera podcast" }, { label: "Duration", value: "53:10" }, { label: "Platform", value: "YouTube" }],
  },
};
export default project;
