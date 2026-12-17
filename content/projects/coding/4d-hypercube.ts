import type { ProjectInput } from "../../schema";

/**
 * A real project, public at github.com/itzSomnath/4D-Hypercube (published 18 Dec 2026).
 * Date: when the project's files were last edited. Cover: a capture of the live page.
 */
const cover = {
  src: "/images/coding/4d-hypercube-cover.webp",
  alt: "A white wireframe tesseract on black: a small cube inside a larger cube, with every corner joined to its partner.",
  w: 2560,
  h: 1600,
  focal: "50% 50%",
};

const project: ProjectInput = {
  slug: "4d-hypercube",
  title: "4D Hypercube – Tesseract Visualization",
  summary:
    "A tesseract rotating through the fourth dimension, projected into 3D with rotation and projection matrices.",
  discipline: "coding",
  category: "experiments",
  date: "2024-11-18",
  personal: true,
  order: 9,
  status: "live",
  stack: ["JavaScript","p5.js","WebGL","Linear algebra"],
  repo: "itzSomnath/4D-Hypercube",
  cover,
  preview: { kind: "iframe", url: "https://itzsomnath.github.io/4D-Hypercube/", title: "4D Hypercube, live p5.js sketch" },
  links: [
    { label: "Live demo", href: "https://itzsomnath.github.io/4D-Hypercube/", kind: "demo" },
    { label: "Source on GitHub", href: "https://github.com/itzSomnath/4D-Hypercube", kind: "repo" },
  ],
  credits: [{"name":"Daniel Shiffman — The Coding Train — Coding Challenge #113","role":"Tutorial"}],
  caseStudy: {
    overview:
      "A hypercube has 16 corners in four dimensions. The sketch rotates them in the XY and ZW planes, projects them into 3D with a perspective projection, and joins them into the two cubes and connecting edges that make up a tesseract.",
    technologies: ["JavaScript","p5.js (WEBGL mode)","4 × 4 rotation matrices","Perspective projection","GitHub Pages"],
    output: [{"label":"How to use","value":"Watch: it rotates by itself"}],
  },
};
export default project;
