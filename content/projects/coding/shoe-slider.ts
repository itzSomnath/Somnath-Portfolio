import type { ProjectInput } from "../../schema";

/**
 * A real project, public at github.com/itzSomnath/Shoe-Slider (published 18 Dec 2026).
 * Date: when the project's files were last edited. Cover: a capture of the live page.
 */
const cover = {
  src: "/images/coding/shoe-slider-cover.webp",
  alt: "A product showcase with three coloured panels; the middle red panel is open and shows a tilted red-and-white running shoe under large “AIR MAX” lettering.",
  w: 2560,
  h: 1600,
  focal: "50% 50%",
};

const project: ProjectInput = {
  slug: "shoe-slider",
  title: "Shoe Slider – Interactive Product Showcase",
  summary:
    "An interactive sneaker showcase: click a colour panel to expand it and tilt the shoe into focus.",
  discipline: "coding",
  category: "web",
  date: "2025-04-24",
  personal: true,
  order: 18,
  status: "live",
  stack: ["HTML","CSS","JavaScript"],
  repo: "itzSomnath/Shoe-Slider",
  cover,
  preview: { kind: "iframe", url: "https://itzsomnath.github.io/Shoe-Slider/", title: "Shoe Slider, live page" },
  links: [
    { label: "Live demo", href: "https://itzsomnath.github.io/Shoe-Slider/", kind: "demo" },
    { label: "Source on GitHub", href: "https://github.com/itzSomnath/Shoe-Slider", kind: "repo" },
  ],
  caseStudy: {
    overview:
      "Three coloured panels each show a sneaker. Clicking a panel makes it the active one: it grows, its title gets bigger and the shoe tilts at an angle, while the previous panel goes back to normal. A UI practice project, not affiliated with any brand.",
    technologies: ["HTML","CSS transitions","JavaScript","GitHub Pages"],
    output: [{"label":"How to use","value":"Click any shoe panel"}],
  },
};
export default project;
