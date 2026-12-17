import type { ProjectInput } from "../../schema";

/**
 * A real project, public at github.com/itzSomnath/Soft-Body-Character (published 18 Dec 2026).
 * Date: when the project's files were last edited. Cover: a capture of the live page.
 */
const cover = {
  src: "/images/coding/soft-body-character-cover.webp",
  alt: "A blue hourglass-shaped soft-body character with yellow eyes and two purple antennae on a white background.",
  w: 1280,
  h: 800,
  focal: "50% 50%",
};

const project: ProjectInput = {
  slug: "soft-body-character",
  title: "Soft Body Character – Spring Physics",
  summary:
    "A squishy, draggable character made of particles and springs, simulated with Verlet physics.",
  discipline: "coding",
  category: "experiments",
  date: "2024-12-25",
  personal: true,
  order: 10,
  status: "live",
  stack: ["JavaScript","p5.js","toxiclibs.js"],
  repo: "itzSomnath/Soft-Body-Character",
  cover,
  preview: { kind: "iframe", url: "https://itzsomnath.github.io/Soft-Body-Character/Soft%20Body%20Character%20enhanced/", title: "Soft Body Character, live p5.js sketch" },
  links: [
    { label: "Live demo", href: "https://itzsomnath.github.io/Soft-Body-Character/Soft%20Body%20Character%20enhanced/", kind: "demo" },
    { label: "Source on GitHub", href: "https://github.com/itzSomnath/Soft-Body-Character", kind: "repo" },
  ],
  credits: [{"name":"Daniel Shiffman — The Coding Train — Coding Challenge #177","role":"Tutorial"}],
  caseStudy: {
    overview:
      "A jelly-like character built from particles joined by springs. Drag it with the mouse and it wobbles, stretches and settles back. The enhanced version adds eyes and antennae, and Space shows the spring skeleton.",
    technologies: ["JavaScript","p5.js","toxiclibs.js Verlet physics","HTML","CSS","GitHub Pages"],
    output: [{"label":"How to use","value":"Click and drag the character; press Space to show the springs"}],
  },
};
export default project;
