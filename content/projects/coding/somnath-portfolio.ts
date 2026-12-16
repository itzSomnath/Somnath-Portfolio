import type { ProjectInput } from "../../schema";
import { sampleImage } from "../../media";

/**
 * A real project: this website. Facts here come from the brief — built with
 * Next.js, TypeScript and Tailwind CSS through AI-assisted development.
 */
const project: ProjectInput = {
  slug: "somnath-portfolio",
  title: "This Portfolio Website",
  summary: "A unified creative and technical portfolio built with Next.js, TypeScript and Tailwind CSS while learning the code.",
  discipline: "coding",
  category: "web",
  personal: true,
  featured: true,
  order: 0,
  status: "in-progress",
  stack: ["Next.js", "TypeScript", "Tailwind CSS", "Zod", "Playwright"],
  cover: sampleImage("co-portfolio-screen", 1600, 1000, "SCREENSHOT · 16:10 · replace with a real screenshot"),
  preview: { kind: "screenshot", image: sampleImage("co-portfolio-screen", 1600, 1000, "SCREENSHOT · 16:10 · replace with a real screenshot") },
  links: [
    { label: "Live site", href: "/", kind: "demo" },
    { label: "GitHub profile", href: "https://github.com/itzSomnath", kind: "repo" },
  ],
  caseStudy: {
    overview:
      "One website where software, video editing and photography are presented as one continuous journey, under a single brand and design system.",
    problem: "Three disciplines usually end up on three different platforms. This site keeps them under one identity, with equal weight.",
    designApproach:
      "Premium editorial minimalism on cream and white, Cormorant Garamond for headlines and Manrope for everything functional. Content lives in typed, validated data files; pages are prerendered for speed.",
    technologies: ["Next.js App Router", "TypeScript", "Tailwind CSS", "Zod", "Playwright (CV PDFs and tests)"],
    process: [
      "Brand, information architecture and design system",
      "Reusable components and the homepage",
      "Four discipline portfolios and the case-study template",
      "About, experience, CV generation and the secure contact form",
      "Responsive, performance, SEO and accessibility passes",
    ],
    result: "[EDIT] Launch date and what you learned building it.",
  },
};
export default project;
