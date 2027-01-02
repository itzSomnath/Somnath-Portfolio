import type { ProjectInput } from "../../schema";

/**
 * Real work, published at https://www.instagram.com/p/DhpFR5Tzb0w/
 * The video here is a 10 s muted trailer cut from the reel (5 × 2 s); the full video stays on Instagram.
 * The owner's own work. See docs/permissions-log.md. Date: Instagram post date.
 */
const cover = { src: "/images/visual-editing/im-an-editor.webp", alt: "White frame with the words “I'm an editor.” in bold black type, ending in a blue dot.", w: 720, h: 1280, focal: "50% 50%" };

const project: ProjectInput = {
  slug: "im-an-editor",
  title: "I'm an Editor — Motion Graphics Reel",
  summary: "What does a video editor do? A 30-second answer in type and shapes: cut, colour, motion, sound and many “final” files.",
  discipline: "visual-editing",
  category: "reels",
  date: "2027-01-01",
  personal: true,
  order: 15,
  role: "Motion graphics and edit",
  cover,
  video: {
    instagramId: "DhpFR5Tzb0w",
    src: "/videos/visual-editing/im-an-editor-trailer.mp4",
    type: "video/mp4",
    durationSec: 10,
    poster: cover,
    aspect: "9:16",
    externalUrl: "https://www.instagram.com/p/DhpFR5Tzb0w/",
    externalLabel: "Watch on Instagram",
  },
  links: [{ label: "Watch on Instagram", href: "https://www.instagram.com/p/DhpFR5Tzb0w/", kind: "external" }],
  credits: [{ name: "Somnath Low", role: "Motion graphics and editing" }],
  caseStudy: {
    overview: "A kinetic-type reel about the work nobody sees in a finished video. Everything on screen is type and simple shapes, made in DaVinci Resolve.",
    output: [{ label: "Format", value: "Vertical 9:16 reel" }, { label: "On this site", value: "10-second muted trailer" }, { label: "Full video", value: "Instagram" }],
  },
};
export default project;
