import type { ProjectInput } from "../../schema";

/**
 * A real project: a double-pendulum physics simulation in p5.js, live on GitHub Pages.
 * Facts from the owner's description and the public repository (created 17 Dec 2026).
 * Cover: a capture of the live simulation after its trail has built up.
 */
const cover = {
  src: "/images/coding/double-pendulum-cover.webp",
  alt: "A double pendulum mid-swing, its two black bobs joined by thin arms, over the looping grey trail traced by the lower bob.",
  w: 2560,
  h: 1600,
  focal: "50% 50%",
};

const project: ProjectInput = {
  slug: "double-pendulum",
  title: "Double Pendulum Simulation",
  summary:
    "An interactive physics visualization of a double pendulum: two connected pendulums whose motion turns complex and unpredictable, traced live on screen.",
  discipline: "coding",
  category: "experiments",
  date: "2026-12-17",
  personal: true,
  featured: true,
  order: 2,
  status: "live",
  stack: ["JavaScript", "p5.js", "HTML", "CSS"],
  repo: "itzSomnath/Double-Pendulum",
  cover,
  preview: { kind: "iframe", url: "https://itzsomnath.github.io/Double-Pendulum/", title: "Double Pendulum Simulation — live p5.js sketch" },
  links: [
    { label: "Live demo", href: "https://itzsomnath.github.io/Double-Pendulum/", kind: "demo" },
    { label: "Source on GitHub", href: "https://github.com/itzSomnath/Double-Pendulum", kind: "repo" },
  ],
  caseStudy: {
    overview:
      "An interactive physics visualization exploring the fascinating and unpredictable motion of a double pendulum. It demonstrates how two connected pendulums influence each other's movement, creating complex trajectories through gravitational interactions. A creative exploration of classical mechanics, nonlinear dynamics, and chaotic motion through code.",
    technologies: ["JavaScript", "p5.js", "Classical mechanics (equations of motion)", "HTML", "CSS", "GitHub Pages"],
  },
};
export default project;
