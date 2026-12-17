import type { ProjectInput } from "../../schema";

/**
 * A real project, public at github.com/itzSomnath/3D-Terrain-Perlin-Noise (published 18 Dec 2026).
 * Date: when the project's files were last edited. Cover: a capture of the live page.
 */
const cover = {
  src: "/images/coding/3d-terrain-perlin-noise-cover.webp",
  alt: "A grey wireframe landscape of rolling hills, seen at an angle against a black sky.",
  w: 2176,
  h: 1360,
  focal: "50% 50%",
};

const project: ProjectInput = {
  slug: "3d-terrain-perlin-noise",
  title: "3D Terrain Generation with Perlin Noise",
  summary:
    "An endless flight over a 3D landscape generated in real time from Perlin noise.",
  discipline: "coding",
  category: "experiments",
  date: "2025-03-01",
  personal: true,
  order: 11,
  status: "live",
  stack: ["JavaScript","p5.js","WebGL"],
  repo: "itzSomnath/3D-Terrain-Perlin-Noise",
  cover,
  preview: { kind: "iframe", url: "https://itzsomnath.github.io/3D-Terrain-Perlin-Noise/", title: "3D Terrain Generation, live p5.js sketch" },
  links: [
    { label: "Live demo", href: "https://itzsomnath.github.io/3D-Terrain-Perlin-Noise/", kind: "demo" },
    { label: "Source on GitHub", href: "https://github.com/itzSomnath/3D-Terrain-Perlin-Noise", kind: "repo" },
  ],
  credits: [{"name":"Daniel Shiffman — The Coding Train — Coding Challenge #11","role":"Tutorial"}],
  caseStudy: {
    overview:
      "A grid of points is lifted into hills and valleys by Perlin noise and drawn as a 3D mesh. Moving the noise offset every frame makes the terrain scroll towards the camera, like flying low over an endless landscape.",
    technologies: ["JavaScript","p5.js (WEBGL mode)","Perlin noise","Triangle-strip mesh","GitHub Pages"],
    output: [{"label":"How to use","value":"Watch: the fly-over runs by itself"}],
  },
};
export default project;
