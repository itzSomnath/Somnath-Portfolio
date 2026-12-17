import type { ProjectInput } from "../../schema";

/**
 * A real project, public at github.com/itzSomnath/QR-Code-Generator (published 18 Dec 2026).
 * Date: when the project's files were last edited. Cover: a capture of the live page.
 */
const cover = {
  src: "/images/coding/qr-code-generator-cover.webp",
  alt: "A teal “Generate QR Code” card with a text box holding a web address, a size menu, a generated QR code and Generate and Download buttons.",
  w: 2560,
  h: 1600,
  focal: "50% 50%",
};

const project: ProjectInput = {
  slug: "qr-code-generator",
  title: "QR Code Generator",
  summary:
    "Turn any text or link into a downloadable QR code, in sizes from 100×100 to 1000×1000 pixels.",
  discipline: "coding",
  category: "web",
  date: "2023-12-06",
  personal: true,
  order: 21,
  status: "live",
  stack: ["HTML","CSS","JavaScript","qrcodejs"],
  repo: "itzSomnath/QR-Code-Generator",
  cover,
  preview: { kind: "iframe", url: "https://itzsomnath.github.io/QR-Code-Generator/", title: "QR Code Generator, live page" },
  links: [
    { label: "Live demo", href: "https://itzsomnath.github.io/QR-Code-Generator/", kind: "demo" },
    { label: "Source on GitHub", href: "https://github.com/itzSomnath/QR-Code-Generator", kind: "repo" },
  ],
  credits: [{"name":"Code Traversal","role":"Tutorial"},{"name":"qrcodejs by Shim Sangmin","role":"QR library"}],
  caseStudy: {
    overview:
      "Type some text or a link, pick a size and press Generate. The QR code appears instantly and can be saved as a PNG with Download.",
    technologies: ["HTML","CSS","JavaScript","qrcodejs","GitHub Pages"],
    output: [{"label":"How to use","value":"Type text, choose a size, Generate, then Download"}],
  },
};
export default project;
