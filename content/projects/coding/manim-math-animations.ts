import type { ProjectInput } from "../../schema";

/**
 * A real project, public at github.com/itzSomnath/Manim-Math-Animations (published 18 Dec 2026).
 * Date: when the project's files were last edited. Cover: a capture of the live page.
 */
const cover = {
  src: "/images/coding/manim-math-animations-cover.webp",
  alt: "A dark gallery page titled “Mathematical Animations with Manim” with a grid of video frames: derivative graphs, Riemann sums, an arc-length proof and a 3D helix.",
  w: 2560,
  h: 1600,
  focal: "50% 50%",
};

const project: ProjectInput = {
  slug: "manim-math-animations",
  title: "Mathematical Animations with Manim",
  summary:
    "Calculus and geometry ideas (derivatives, Riemann sums, arc length and surfaces of revolution) animated in Python with Manim.",
  discipline: "coding",
  category: "experiments",
  date: "2025-12-24",
  personal: true,
  order: 6,
  status: "live",
  stack: ["Python","Manim","NumPy","LaTeX"],
  repo: "itzSomnath/Manim-Math-Animations",
  cover,
  preview: { kind: "iframe", url: "https://itzsomnath.github.io/Manim-Math-Animations/", title: "Mathematical Animations with Manim, video gallery" },
  links: [
    { label: "Live demo", href: "https://itzsomnath.github.io/Manim-Math-Animations/", kind: "demo" },
    { label: "Source on GitHub", href: "https://github.com/itzSomnath/Manim-Math-Animations", kind: "repo" },
  ],
  credits: [{"name":"Theorem of Beethoven — Manim tutorials (YouTube)","role":"Learning resource"}],
  caseStudy: {
    overview:
      "A set of Manim scenes that turn calculus ideas into short animations: a tangent line that traces a derivative, rectangles that converge to an integral, an arc-length proof and 3D surfaces of revolution. The live page is a gallery of the rendered videos.",
    technologies: ["Python 3","Manim Community","NumPy","LaTeX (MathTex)","GitHub Pages (video gallery)"],
    output: [{"label":"Format","value":"Nine rendered 1080p60 animations"},{"label":"How to view","value":"Press play on any clip in the gallery"}],
  },
};
export default project;
