import type { ProjectInput } from "../../schema";

/**
 * A real project: an interactive generative-art sketch in p5.js, live on GitHub Pages.
 * Facts from the owner's description and the public repository (created 17 Dec 2026).
 */
const cover = {
  src: "/images/coding/cardioid-visualization.webp",
  alt: "White lines connecting points around a circle on a black background, forming a dense spherical web.",
  w: 2560,
  h: 1440,
  focal: "50% 50%",
};

const project: ProjectInput = {
  slug: "cardioid-visualization",
  title: "Cardioid Visualization",
  summary:
    "An interactive generative art experiment built with JavaScript and p5.js, turning simple circular points into an intricate, continuously evolving web of lines.",
  discipline: "coding",
  category: "experiments",
  date: "2026-12-17",
  personal: true,
  featured: true,
  order: 0,
  status: "live",
  stack: ["JavaScript", "p5.js", "HTML", "CSS"],
  repo: "itzSomnath/Cardioid-Visualization",
  cover,
  preview: { kind: "iframe", url: "https://itzsomnath.github.io/Cardioid-Visualization/", title: "Cardioid Visualization — live p5.js sketch" },
  links: [
    { label: "Live demo", href: "https://itzsomnath.github.io/Cardioid-Visualization/", kind: "demo" },
    { label: "Source on GitHub", href: "https://github.com/itzSomnath/Cardioid-Visualization", kind: "repo" },
  ],
  caseStudy: {
    overview:
      "An interactive generative art experiment built with JavaScript and p5.js, exploring the beauty of mathematical patterns through dynamic geometric connections. It transforms simple circular points into an intricate, continuously evolving web of lines.",
    technologies: ["JavaScript", "p5.js", "HTML", "CSS", "GitHub Pages"],
  },
};
export default project;
