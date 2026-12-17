import type { ProjectInput } from "../../schema";

/**
 * A real project, public at github.com/itzSomnath/Voronoi-Bouncing-Points (published 18 Dec 2026).
 * Date: when the project's files were last edited. Cover: a capture of the live page.
 */
const cover = {
  src: "/images/coding/voronoi-bouncing-points-cover.webp",
  alt: "Black dots scattered across a white rectangle, each inside its own irregular polygon cell outlined in black.",
  w: 1256,
  h: 785,
  focal: "50% 50%",
};

const project: ProjectInput = {
  slug: "voronoi-bouncing-points",
  title: "Voronoi Bouncing Points",
  summary:
    "Two hundred bouncing points whose Voronoi diagram is rebuilt every frame, creating an ever-shifting cellular pattern.",
  discipline: "coding",
  category: "experiments",
  date: "2024-10-19",
  personal: true,
  order: 13,
  status: "live",
  stack: ["JavaScript","p5.js","d3-delaunay"],
  repo: "itzSomnath/Voronoi-Bouncing-Points",
  cover,
  preview: { kind: "iframe", url: "https://itzsomnath.github.io/Voronoi-Bouncing-Points/", title: "Voronoi Bouncing Points, live p5.js sketch" },
  links: [
    { label: "Live demo", href: "https://itzsomnath.github.io/Voronoi-Bouncing-Points/", kind: "demo" },
    { label: "Source on GitHub", href: "https://github.com/itzSomnath/Voronoi-Bouncing-Points", kind: "repo" },
  ],
  credits: [{"name":"Daniel Shiffman — The Coding Train — Voronoi code from Coding Challenge #181","role":"Tutorial"}],
  caseStudy: {
    overview:
      "200 points drift around the canvas and bounce off its edges. Every frame the Voronoi diagram of the points is rebuilt, so the cells around them stretch, split and merge as they move.",
    technologies: ["JavaScript","p5.js","d3-delaunay (Delaunay and Voronoi)","HTML","CSS","GitHub Pages"],
    output: [{"label":"How to use","value":"Watch: the points move by themselves"}],
  },
};
export default project;
