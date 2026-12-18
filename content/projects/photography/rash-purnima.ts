import type { ProjectInput } from "../../schema";

/**
 * Real photos from the owner's "Edit" folder. Shot and edited by Somnath, as stated by the owner (18 Dec 2026).
 * Captions describe only what is visible. Date: camera capture date. See docs/permissions-log.md.
 */
const project: ProjectInput = {
  slug: "rash-purnima",
  title: "Rash Purnima — Radha Krishna in Silver",
  summary: "The Rash Purnima darshan: Radha Krishna and the sakhis dressed in silver and white, shot and edited by me.",
  discipline: "photography",
  category: "festivals",
  personal: true,
  date: "2026-11-24",
  featured: true,
  order: 17,
  role: "Photography and editing",
  camera: "Nikon D7500",
  cover: { src: "/images/visual-editing/photo-rash-purnima/01.webp", alt: "Krishna in a silver crown plays the flute beside Radha in white, with sakhis and flowers, before a painted grove.", w: 2048, h: 1365, focal: "50% 40%" },
  images: [
    { src: "/images/visual-editing/photo-rash-purnima/01.webp", alt: "Krishna in a silver crown plays the flute beside Radha in white, with sakhis and flowers, before a painted grove.", caption: "Rash Purnima darshan — Radha Krishna in silver beneath a painted moonlit grove.", w: 2048, h: 1365 },
    { src: "/images/visual-editing/photo-rash-purnima/02.webp", alt: "A close-up of a silver crown with a peacock feather against painted flowers.", caption: "The peacock feather on Krishna's silver crown.", w: 2048, h: 1365 },
    { src: "/images/visual-editing/photo-rash-purnima/03.webp", alt: "Four small sakhi deities in white veils and garlands, with yellow flowers.", caption: "The sakhis, veiled in white, gather for the Rash dance.", w: 2048, h: 1365 },
    { src: "/images/visual-editing/photo-rash-purnima/04.webp", alt: "Four sakhi deities in white with roses and yellow flowers in a row.", caption: "Another row of sakhis, each holding a flower.", w: 2048, h: 1365 },
    { src: "/images/visual-editing/photo-rash-purnima/05.webp", alt: "Krishna playing the flute beside Radha, both dressed in silver and white.", caption: "Radha and Krishna together in silver and white.", w: 2048, h: 1365 },
    { src: "/images/visual-editing/photo-rash-purnima/06.webp", alt: "A red rose resting on silver lace and garlands.", caption: "A single red rose on silver lace.", w: 2048, h: 1365 },
    { src: "/images/visual-editing/photo-rash-purnima/07.webp", alt: "A close-up of Krishna playing the flute with red palms and a silver crown.", caption: "Krishna's flute, his silver crown and a rose.", w: 1365, h: 2048 },
    { src: "/images/visual-editing/photo-rash-purnima/08.webp", alt: "A close-up of Radha's golden face with a silver crown and garlands.", caption: "Radharani, golden-faced, crowned in silver.", w: 1365, h: 2048 },
    { src: "/images/visual-editing/photo-rash-purnima/09.webp", alt: "A priest in white stands before a decorated altar and a painted lake mural.", caption: "The pujari before the altar on the full-moon night.", w: 2048, h: 1365 },
  ],
  credits: [{ name: "Somnath Low", role: "Photo click & edited by" }],
  caseStudy: {
    overview: "Photos from the Rash Purnima festival: Radha Krishna and the sakhis dressed in silver and white, set before a painted moonlit grove. I shot and edited the series to keep the silver work crisp and the flowers true to colour.",
    output: [{ label: "Photos", value: "9" }, { label: "Photo click & edited by", value: "Somnath" }],
  },
};
export default project;
