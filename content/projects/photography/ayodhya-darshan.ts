import type { ProjectInput } from "../../schema";

/**
 * Real photos from the owner's "Edit" folder. Shot and edited by Somnath, as stated by the owner (18 Dec 2026).
 * Captions describe only what is visible. Date: camera capture date. See docs/permissions-log.md.
 */
const project: ProjectInput = {
  slug: "ayodhya-darshan",
  title: "Ayodhya — Darshan",
  summary: "Two frames from Ayodhya: a monk mid-lecture and Radha Krishna in orange among banana leaves, shot and edited by me.",
  discipline: "photography",
  category: "devotional",
  personal: true,
  date: "2026-11-14",
  featured: true,
  order: 18,
  role: "Photography and editing",
  camera: "Nikon D3500",
  cover: { src: "/images/visual-editing/photo-ayodhya/02.webp", alt: "Radha and Krishna deities in orange and pink with garlands before banana leaves.", w: 1777, h: 2048, focal: "50% 30%" },
  images: [
    { src: "/images/visual-editing/photo-ayodhya/01.webp", alt: "An elderly monk in saffron speaks into a microphone, with garlanded deities behind him.", caption: "A monk in saffron, mid-lecture, before the garlanded altar.", w: 1365, h: 2048 },
    { src: "/images/visual-editing/photo-ayodhya/02.webp", alt: "Radha and Krishna deities in orange and pink with garlands before banana leaves.", caption: "Radha Krishna in orange and pink, framed by banana leaves.", w: 1777, h: 2048 },
  ],
  credits: [{ name: "Somnath Low", role: "Photo click & edited by" }],
  caseStudy: {
    overview: "A short set from Ayodhya: a monk speaking during a lecture and the Radha Krishna deities dressed in orange and pink among banana leaves. I shot and edited both frames for warm, true colour.",
    output: [{ label: "Photos", value: "2" }, { label: "Photo click & edited by", value: "Somnath" }],
  },
};
export default project;
