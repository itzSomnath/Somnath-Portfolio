import type { ProjectInput } from "../../schema";

/**
 * A real project: an Android app. The source repository is private; the APK is on
 * GitHub Releases at github.com/itzSomnath/SadhanaPath-App (no file is stored on this site).
 * Date: the 1.6.1 build. Cover: real app screens with a made-up account called “Devotee”.
 */
const cover = {
  src: "/images/coding/sadhanapath-cover.webp",
  alt: "The SadhanaPath logo beside two phone screens: a Japa counter showing 40 of 108 beads, and the daily Sadhana form with rounds and aratis.",
  w: 2560,
  h: 1600,
  focal: "50% 50%",
};

const project: ProjectInput = {
  slug: "sadhanapath",
  title: "SadhanaPath – Android App",
  summary: "A daily Sadhana app for the devotees of ISKCON Durgapur, with a Japa counter, reading timer and progress reports. Free to download as an APK.",
  discipline: "coding",
  category: "apps",
  date: "2026-12-22",
  order: -1,
  status: "live",
  stack: ["Flutter", "Dart", "Supabase", "SQLite"],
  repo: "itzSomnath/SadhanaPath-App",
  cover,
  preview: { kind: "screenshot", image: cover },
  links: [
    { label: "Download APK (64 MB)", href: "https://github.com/itzSomnath/SadhanaPath-App/releases/latest/download/SadhanaPath.apk", kind: "demo" },
    { label: "Install guide on GitHub", href: "https://github.com/itzSomnath/SadhanaPath-App#install", kind: "repo" },
  ],
  caseStudy: {
    overview:
      "SadhanaPath helps devotees keep track of their daily Sadhana: Japa rounds, aratis, reading and progress over time. It works in English, Bengali and Hindi.",
    technologies: ["Flutter and Dart", "SQLite with Drift (on the phone)", "Supabase: PostgreSQL with row-level security"],
    challenges: [
      { challenge: "It has to work without internet.", solution: "Every entry is saved on the phone first, then backed up when a connection is available." },
      { challenge: "Sadhana is personal.", solution: "Sharing with a mentor is off until the devotee turns it on, and the database enforces that choice." },
    ],
    output: [
      { label: "Platform", value: "Android 7.0 or newer" },
      { label: "How to install", value: "Download the APK, open it on your phone and allow the install. Registering needs an email code." },
    ],
  },
};
export default project;
