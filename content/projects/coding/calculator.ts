import type { ProjectInput } from "../../schema";

/**
 * A real project, public at github.com/itzSomnath/Calculator (published 18 Dec 2026).
 * Date: when the project's files were last edited. Cover: a capture of the live page.
 */
const cover = {
  src: "/images/coding/calculator-cover.webp",
  alt: "A dark calculator with rounded buttons, green operator keys and an orange equals key, showing 125*8 on its display.",
  w: 2560,
  h: 1600,
  focal: "50% 50%",
};

const project: ProjectInput = {
  slug: "calculator",
  title: "Calculator",
  summary:
    "A clean, simple calculator for everyday arithmetic, built with HTML, CSS and JavaScript.",
  discipline: "coding",
  category: "web",
  date: "2023-05-16",
  personal: true,
  order: 22,
  status: "live",
  stack: ["HTML","CSS","JavaScript"],
  repo: "itzSomnath/Calculator",
  cover,
  preview: { kind: "iframe", url: "https://itzsomnath.github.io/Calculator/", title: "Calculator, live page" },
  links: [
    { label: "Live demo", href: "https://itzsomnath.github.io/Calculator/", kind: "demo" },
    { label: "Source on GitHub", href: "https://github.com/itzSomnath/Calculator", kind: "repo" },
  ],
  caseStudy: {
    overview:
      "A browser calculator with a familiar button layout: addition, subtraction, multiplication, division and percentages, with AC, DEL and decimal support. Invalid input shows Error instead of freezing.",
    technologies: ["HTML","CSS","JavaScript","GitHub Pages"],
    output: [{"label":"How to use","value":"Click the buttons, then ="}],
  },
};
export default project;
