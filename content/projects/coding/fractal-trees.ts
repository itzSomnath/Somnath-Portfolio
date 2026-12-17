import type { ProjectInput } from "../../schema";

/**
 * A real project, public at github.com/itzSomnath/Fractal-Trees (published 18 Dec 2026).
 * Date: when the project's files were last edited. Cover: a capture of the live page.
 */
const cover = {
  src: "/images/coding/fractal-trees-cover.webp",
  alt: "A white fractal tree on black, its branches splitting again and again into curling, fern-like tips.",
  w: 1536,
  h: 960,
  focal: "50% 50%",
};

const project: ProjectInput = {
  slug: "fractal-trees",
  title: "Fractal Trees – Recursive Branching",
  summary:
    "An interactive recursive fractal tree: move the slider to change the branch angle and watch the tree re-grow.",
  discipline: "coding",
  category: "experiments",
  date: "2024-10-20",
  personal: true,
  order: 14,
  status: "live",
  stack: ["JavaScript","p5.js"],
  repo: "itzSomnath/Fractal-Trees",
  cover,
  preview: { kind: "iframe", url: "https://itzsomnath.github.io/Fractal-Trees/", title: "Fractal Trees, live p5.js sketch" },
  links: [
    { label: "Live demo", href: "https://itzsomnath.github.io/Fractal-Trees/", kind: "demo" },
    { label: "Source on GitHub", href: "https://github.com/itzSomnath/Fractal-Trees", kind: "repo" },
  ],
  credits: [{"name":"Daniel Shiffman — The Coding Train — Coding Challenge #14","role":"Tutorial"}],
  caseStudy: {
    overview:
      "A tree drawn by one recursive function. Each branch splits into two smaller branches turned left and right by the same angle, until the branches are tiny.",
    technologies: ["JavaScript","p5.js","Recursion","HTML","CSS","GitHub Pages"],
    output: [{"label":"How to use","value":"Drag the slider under the canvas"}],
  },
};
export default project;
