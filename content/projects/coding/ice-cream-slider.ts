import type { ProjectInput } from "../../schema";

/**
 * A real project, public at github.com/itzSomnath/Ice-Cream-Slider (published 18 Dec 2026).
 * Date: when the project's files were last edited. Cover: a capture of the live page.
 */
const cover = {
  src: "/images/coding/ice-cream-slider-cover.webp",
  alt: "Three tall columns in red, green and blue, each with an ice-cream cone and scattered strawberries, kiwi slices or blueberries.",
  w: 2560,
  h: 1600,
  focal: "50% 50%",
};

const project: ProjectInput = {
  slug: "ice-cream-slider",
  title: "Ice-Cream Slider – Interactive Product Showcase",
  summary:
    "An animated product slider for three ice-cream flavours, with hover-to-expand columns and a full-screen product view.",
  discipline: "coding",
  category: "web",
  date: "2025-04-24",
  personal: true,
  order: 17,
  status: "live",
  stack: ["HTML","CSS","JavaScript"],
  repo: "itzSomnath/Ice-Cream-Slider",
  cover,
  preview: { kind: "iframe", url: "https://itzsomnath.github.io/Ice-Cream-Slider/", title: "Ice-Cream Slider, live page" },
  links: [
    { label: "Live demo", href: "https://itzsomnath.github.io/Ice-Cream-Slider/", kind: "demo" },
    { label: "Source on GitHub", href: "https://github.com/itzSomnath/Ice-Cream-Slider", kind: "repo" },
  ],
  caseStudy: {
    overview:
      "Three colourful columns, one per flavour. Hovering widens a column and spins its fruit; clicking opens it full-screen with the flavour's name, description and price, and next/back buttons move between flavours.",
    technologies: ["HTML","CSS transitions","JavaScript","Ionicons","GitHub Pages"],
    output: [{"label":"How to use","value":"Hover a flavour, click to open it, then use next / back"}],
  },
};
export default project;
