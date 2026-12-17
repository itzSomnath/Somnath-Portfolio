import type { ProjectInput } from "../../schema";

/**
 * A real project: a falling-sand particle simulation in p5.js, live on GitHub Pages.
 * Facts from the owner's description and the public repository (created 17 Dec 2026).
 * Cover: a capture of the live simulation after pouring sand across the canvas.
 */
const cover = {
  src: "/images/coding/falling-sand-cover.webp",
  alt: "Pixel sand in rainbow bands, from green and yellow to blue, red and pink, piled into hills on a black background.",
  w: 2560,
  h: 1600,
  focal: "50% 50%",
};

const project: ProjectInput = {
  slug: "falling-sand",
  title: "Falling Sand – Particle Simulation",
  summary:
    "An interactive creative-coding experiment where colourful sand particles fall, collide and pile up, exploring gravity and emergent patterns through code.",
  discipline: "coding",
  category: "experiments",
  date: "2026-12-17",
  personal: true,
  featured: true,
  order: 3,
  status: "live",
  stack: ["JavaScript", "p5.js", "HTML", "CSS"],
  repo: "itzSomnath/Falling-Sand",
  cover,
  preview: { kind: "iframe", url: "https://itzsomnath.github.io/Falling-Sand/", title: "Falling Sand – Particle Simulation, live p5.js sketch" },
  links: [
    { label: "Live demo", href: "https://itzsomnath.github.io/Falling-Sand/", kind: "demo" },
    { label: "Source on GitHub", href: "https://github.com/itzSomnath/Falling-Sand", kind: "repo" },
  ],
  caseStudy: {
    overview:
      "An interactive creative-coding experiment that transforms simple algorithms into dynamic particle art. Watch colorful sand particles fall, collide, and interact, exploring gravity and emergent patterns through code.",
    technologies: ["JavaScript", "p5.js", "Cellular-automaton grid", "HTML", "CSS", "GitHub Pages"],
    output: [{ label: "How to play", value: "Click and drag on the canvas to pour sand" }],
  },
};
export default project;
