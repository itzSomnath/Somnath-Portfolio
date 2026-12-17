import type { ProjectInput } from "../../schema";

/**
 * A real project, public at github.com/itzSomnath/Mathematical-Art-Butterfly (published 18 Dec 2026).
 * Date: when the project's files were last edited. Cover: a capture of the live page.
 */
const cover = {
  src: "/images/coding/mathematical-art-butterfly-cover.webp",
  alt: "A butterfly curve traced in thin green, purple and white lines on a black background.",
  w: 1000,
  h: 625,
  focal: "50% 50%",
};

const project: ProjectInput = {
  slug: "mathematical-art-butterfly",
  title: "The Beauty of Mathematical Art – Butterfly Curve",
  summary:
    "A parametric butterfly curve drawn point by point on a canvas, its colour shifting as the polar equation unfolds.",
  discipline: "coding",
  category: "experiments",
  date: "2025-03-03",
  personal: true,
  order: 12,
  status: "live",
  stack: ["JavaScript","HTML5 Canvas"],
  repo: "itzSomnath/Mathematical-Art-Butterfly",
  cover,
  preview: { kind: "iframe", url: "https://itzsomnath.github.io/Mathematical-Art-Butterfly/", title: "Butterfly Curve, live canvas animation" },
  links: [
    { label: "Live demo", href: "https://itzsomnath.github.io/Mathematical-Art-Butterfly/", kind: "demo" },
    { label: "Source on GitHub", href: "https://github.com/itzSomnath/Mathematical-Art-Butterfly", kind: "repo" },
  ],
  credits: [{"name":"Temple H. Fay — the butterfly curve (1989)","role":"Equation"}],
  caseStudy: {
    overview:
      "A single polar equation, r = e^sin θ − 2 cos 4θ + sin⁵((2θ − π) / 24), draws a butterfly. The curve is traced a little each frame and its colour cycles slowly, so the wings build up in layers of colour.",
    technologies: ["JavaScript","HTML5 Canvas","Polar equations","CSS","GitHub Pages"],
    output: [{"label":"How to use","value":"Click to pause, double-click to clear"}],
  },
};
export default project;
