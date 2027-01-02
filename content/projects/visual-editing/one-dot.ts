import type { ProjectInput } from "../../schema";

/**
 * Real work, published at https://www.instagram.com/p/Dhn3-gcTY4Q/
 * The video here is a 10 s muted trailer cut from the reel (5 × 2 s); the full video stays on Instagram.
 * The owner's own work. See docs/permissions-log.md. Date: Instagram post date.
 */
const cover = { src: "/images/visual-editing/one-dot.webp", alt: "Halftone black-and-white portrait of Somnath on black, with the words “Same dot. Next year.” and an orange dot.", w: 720, h: 1280, focal: "50% 50%" };

const project: ProjectInput = {
  slug: "one-dot",
  title: "One Dot — New Year 2027 Reel",
  summary: "One orange dot travels through a year of work: video edits, photographs, seva at ISKCON Durgapur, apps and websites.",
  discipline: "visual-editing",
  category: "reels",
  date: "2027-01-01",
  personal: true,
  order: 16,
  role: "Motion graphics and edit",
  cover,
  video: {
    instagramId: "Dhn3-gcTY4Q",
    src: "/videos/visual-editing/one-dot-trailer.mp4",
    type: "video/mp4",
    durationSec: 10,
    poster: cover,
    aspect: "9:16",
    externalUrl: "https://www.instagram.com/p/Dhn3-gcTY4Q/",
    externalLabel: "Watch on Instagram",
  },
  links: [{ label: "Watch on Instagram", href: "https://www.instagram.com/p/Dhn3-gcTY4Q/", kind: "external" }],
  credits: [{ name: "Somnath Low", role: "Motion graphics and editing" }],
  caseStudy: {
    overview: "A New Year reel that looks back on my first year and more of video editing. A single dot links every scene and ends as part of a portrait.",
    output: [{ label: "Format", value: "Vertical 9:16 reel" }, { label: "On this site", value: "10-second muted trailer" }, { label: "Full video", value: "Instagram" }],
  },
};
export default project;
