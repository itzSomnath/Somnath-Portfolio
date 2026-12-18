import type { ProjectInput } from "../../schema";

/**
 * A real project: this website. Facts here come from the brief — built with
 * Next.js, TypeScript and Tailwind CSS through AI-assisted development.
 * Cover: a screenshot of the live homepage (hellosomnath.vercel.app).
 */
const cover = {
  src: "/images/coding/somnath-portfolio-cover.webp",
  alt: "The portfolio homepage: a dark hero reading “Where Creativity Meets Technology.” beside a portrait of Somnath in a blue embroidered kurta.",
  w: 2560,
  h: 1600,
  focal: "50% 0%",
};
const project: ProjectInput = {
  slug: "somnath-portfolio",
  title: "This Portfolio Website",
  summary: "A unified creative and technical portfolio built with Next.js, TypeScript and Tailwind CSS while learning the code.",
  discipline: "coding",
  category: "web",
  personal: true,
  featured: true,
  order: 5,
  status: "live",
  date: "2026-12-17",
  repo: "itzSomnath/Somnath-Portfolio",
  stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
  cover,
  preview: { kind: "screenshot", image: cover },
  links: [
    { label: "Live site", href: "https://hellosomnath.vercel.app", kind: "demo" },
    { label: "Source on GitHub", href: "https://github.com/itzSomnath/Somnath-Portfolio", kind: "repo" },
  ],
  caseStudy: {
    overview:
      "One website where software, video editing and photography are presented as one continuous journey, under a single brand and design system.",
    problem: "Three disciplines usually end up on three different platforms. This site keeps them under one identity, with equal weight.",
    designApproach:
      "Premium editorial minimalism on cream and white, Cormorant Garamond for headlines and Manrope for everything functional. Content lives in typed, validated data files; pages are prerendered for speed.",
    technologies: [
      "Next.js App Router (React)",
      "TypeScript",
      "Tailwind CSS",
      "Zod (content and form validation)",
      "Resend (contact-form email)",
      "Playwright (CV PDFs and end-to-end tests)",
      "Vitest (unit tests)",
      "sharp (image pipeline)",
      "Vercel (hosting)",
    ],
    process: [
      "Brand, information architecture and design system",
      "Reusable components and the homepage",
      "Four discipline portfolios and the case-study template",
      "About, experience, CV generation and the secure contact form",
      "Responsive, performance, SEO and accessibility passes",
    ],
    // Add what you learned building it after the first sentence.
    result: "Launched on 17 December 2026 at hellosomnath.vercel.app, with a working contact form and CVs generated from the same content as the site.",
  },
};
export default project;
