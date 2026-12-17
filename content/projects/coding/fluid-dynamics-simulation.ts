import type { ProjectInput } from "../../schema";

/**
 * A real project, public at github.com/itzSomnath/Fluid-Dynamics-Simulation (published 18 Dec 2026).
 * Date: when the project's files were last edited. Cover: a capture of the live page.
 */
const cover = {
  src: "/images/coding/fluid-dynamics-simulation-cover.webp",
  alt: "Swirling green and blue dye spreading through black water, with a bright red and orange plume at the centre.",
  w: 2176,
  h: 1360,
  focal: "50% 50%",
};

const project: ProjectInput = {
  slug: "fluid-dynamics-simulation",
  title: "Fluid Dynamics Simulation",
  summary:
    "A real-time 2D fluid simulation where noise-driven flow carries swirling, colourful dye, built on the stable-fluids method.",
  discipline: "coding",
  category: "experiments",
  date: "2024-10-20",
  personal: true,
  order: 8,
  status: "live",
  stack: ["JavaScript","p5.js"],
  repo: "itzSomnath/Fluid-Dynamics-Simulation",
  cover,
  preview: { kind: "iframe", url: "https://itzsomnath.github.io/Fluid-Dynamics-Simulation/", title: "Fluid Dynamics Simulation, live p5.js sketch" },
  links: [
    { label: "Live demo", href: "https://itzsomnath.github.io/Fluid-Dynamics-Simulation/", kind: "demo" },
    { label: "Source on GitHub", href: "https://github.com/itzSomnath/Fluid-Dynamics-Simulation", kind: "repo" },
  ],
  credits: [{"name":"Daniel Shiffman — The Coding Train — Coding Challenge #132","role":"Tutorial"},{"name":"Mike Ash and Jos Stam","role":"Fluid-solver method"}],
  caseStudy: {
    overview:
      "A grid-based fluid solver: dye is injected at the centre and a velocity that wanders with Perlin noise stirs it. Each frame the solver diffuses, projects and advects velocity and dye, producing smoke-like swirls whose colour depends on density.",
    technologies: ["JavaScript","p5.js","Stable-fluids solver (diffuse, advect, project)","HTML","GitHub Pages"],
    output: [{"label":"How to use","value":"Watch: the flow runs by itself"}],
  },
};
export default project;
