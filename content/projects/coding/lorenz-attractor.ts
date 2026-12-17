import type { ProjectInput } from "../../schema";

/**
 * A real project, public at github.com/itzSomnath/Lorenz-Attractor (published 18 Dec 2026).
 * Date: when the project's files were last edited. Cover: a capture of the live page.
 */
const cover = {
  src: "/images/coding/lorenz-attractor-cover.webp",
  alt: "An orange line looping around two lobes of the Lorenz attractor on a black background.",
  w: 2240,
  h: 1400,
  focal: "50% 50%",
};

const project: ProjectInput = {
  slug: "lorenz-attractor",
  title: "The Lorenz Attractor",
  summary:
    "The chaotic Lorenz system traced in 3D with a rainbow trail, integrated frame by frame in p5.js.",
  discipline: "coding",
  category: "experiments",
  date: "2024-10-20",
  personal: true,
  order: 7,
  status: "live",
  stack: ["JavaScript","p5.js","WebGL"],
  repo: "itzSomnath/Lorenz-Attractor",
  cover,
  preview: { kind: "iframe", url: "https://itzsomnath.github.io/Lorenz-Attractor/", title: "The Lorenz Attractor, live p5.js sketch" },
  links: [
    { label: "Live demo", href: "https://itzsomnath.github.io/Lorenz-Attractor/", kind: "demo" },
    { label: "Source on GitHub", href: "https://github.com/itzSomnath/Lorenz-Attractor", kind: "repo" },
  ],
  credits: [{"name":"Daniel Shiffman — The Coding Train — Coding Challenge #12","role":"Tutorial"}],
  caseStudy: {
    overview:
      "The Lorenz system is a set of three differential equations whose path never repeats but always stays on the same butterfly-shaped attractor. This sketch steps the equations forward every frame (σ = 10, ρ = 28, β = 8/3) and draws the growing path in 3D.",
    technologies: ["JavaScript","p5.js (WEBGL mode)","Euler integration","HTML","CSS","GitHub Pages"],
    output: [{"label":"How to use","value":"Move the mouse to orbit the camera"}],
  },
};
export default project;
