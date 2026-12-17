import type { ProjectInput } from "../../schema";

/**
 * A real project, public at github.com/itzSomnath/3D-Cube-Animation (published 18 Dec 2026).
 * Date: when the project's files were last edited. Cover: a capture of the live page.
 */
const cover = {
  src: "/images/coding/3d-cube-animation-cover.webp",
  alt: "A twisting tower of 3D text cubes reading “Somnath” and “Hello” in shades of mint green, tilted on a black background.",
  w: 2560,
  h: 1600,
  focal: "50% 50%",
};

const project: ProjectInput = {
  slug: "3d-cube-animation",
  title: "3D Cube – GSAP Text Animation",
  summary:
    "A tower of twenty spinning 3D text cubes that twists and sways in a loop, animated in code with GSAP.",
  discipline: "coding",
  category: "experiments",
  date: "2025-03-24",
  personal: true,
  order: 15,
  status: "live",
  stack: ["JavaScript","GSAP","CSS 3D"],
  repo: "itzSomnath/3D-Cube-Animation",
  cover,
  preview: { kind: "iframe", url: "https://itzsomnath.github.io/3D-Cube-Animation/", title: "3D Cube Animation, live page" },
  links: [
    { label: "Live demo", href: "https://itzsomnath.github.io/3D-Cube-Animation/", kind: "demo" },
    { label: "Source on GitHub", href: "https://github.com/itzSomnath/3D-Cube-Animation", kind: "repo" },
  ],
  caseStudy: {
    overview:
      "One four-faced text cube is built with CSS 3D transforms, then cloned into a stack of twenty. Each cube runs its own GSAP timeline, offset slightly from the one above it, so the tower twists like a wave while the tray sways and scales.",
    technologies: ["JavaScript","GSAP timelines","CSS 3D transforms","HTML","GitHub Pages"],
    output: [{"label":"How to use","value":"Watch: it animates by itself"}],
  },
};
export default project;
