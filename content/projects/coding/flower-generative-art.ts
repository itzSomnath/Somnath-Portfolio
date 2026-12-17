import type { ProjectInput } from "../../schema";

/**
 * A real project: an animated night garden made with HTML and CSS only, live on GitHub Pages.
 * Facts from the owner's description and the public repository (created 17 Dec 2026).
 * The page source credits Yup Nguyen's "Virtual Garden" artwork as inspiration — kept as a credit.
 * Cover: a capture of the live page after its opening animation.
 */
const cover = {
  src: "/images/coding/flower-generative-art-cover.webp",
  alt: "Glowing turquoise flowers on tall stems among teal and golden leaves and green grass, with small hearts and butterflies floating on a black night background.",
  w: 2560,
  h: 1600,
  focal: "50% 50%",
};

const project: ProjectInput = {
  slug: "flower-generative-art",
  title: "Flower – Generative Art",
  summary:
    "A nature-inspired creative-coding experiment that turns code into a glowing digital garden of flowers, leaves and butterflies, built with HTML and CSS.",
  discipline: "coding",
  category: "experiments",
  date: "2026-12-17",
  personal: true,
  featured: true,
  order: 4,
  status: "live",
  stack: ["HTML", "CSS", "CSS animations"],
  repo: "itzSomnath/Flower-Generative-Art",
  cover,
  preview: { kind: "iframe", url: "https://itzsomnath.github.io/Flower-Generative-Art/", title: "Flower – Generative Art, live page" },
  links: [
    { label: "Live demo", href: "https://itzsomnath.github.io/Flower-Generative-Art/", kind: "demo" },
    { label: "Source on GitHub", href: "https://github.com/itzSomnath/Flower-Generative-Art", kind: "repo" },
  ],
  credits: [{ name: "Yup Nguyen — “Virtual Garden” (Dribbble)", role: "Artwork inspiration" }],
  caseStudy: {
    overview:
      "A nature-inspired creative-coding experiment that transforms code into a vibrant digital garden. Featuring glowing flowers, flowing leaves, and delicate butterfly details, it explores the artistic possibilities of colors, shapes, and generative visuals.",
    technologies: ["HTML", "CSS", "CSS keyframe animations", "GitHub Pages"],
  },
};
export default project;
