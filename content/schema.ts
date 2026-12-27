import { z } from "zod";

/**
 * Content schema (Part 18 · Content management).
 * Every project file is validated against this at build time, so a typo fails
 * the build — not the live site. The same shape maps 1:1 into a CMS later.
 */

export const DISCIPLINES = ["coding", "visual-editing", "photo-editing", "photography"] as const;
export type DisciplineId = (typeof DISCIPLINES)[number];

/** Exact dates: '2026-12-14', or '2026-12' / '2026' when only that much is known. */
const isoDate = z
  .string()
  .regex(/^\d{4}(-\d{2}(-\d{2})?)?$/, "Use YYYY, YYYY-MM or YYYY-MM-DD");

export const MediaSchema = z.object({
  src: z.string().startsWith("/").or(z.string().url()),
  alt: z.string(), // "" only for decorative images
  w: z.number().int().positive(),
  h: z.number().int().positive(),
  caption: z.string().optional(),
  /** e.g. "35 mm · f/2.8 · 1/250 s · ISO 400" — shown only if filled in */
  exif: z.string().optional(),
  /** true for generated, labelled placeholder images */
  sample: z.boolean().optional(),
  /** CSS object-position focal point, e.g. "52% 34%" */
  focal: z.string().optional(),
});
export type Media = z.infer<typeof MediaSchema>;

export const VideoSchema = z.object({
  /** Short preview/loop (720p H.264 MP4 in production; ≤ 15 s). Omit for embed-only. */
  src: z.string().optional(),
  /** Optional full-quality version (1080p, ≤ 6 Mbps) */
  srcFull: z.string().optional(),
  type: z.string().default("video/mp4"),
  poster: MediaSchema,
  durationSec: z.number().positive().optional(),
  aspect: z.enum(["16:9", "9:16", "4:5", "1:1"]),
  /** Long-form: YouTube/Vimeo behind a click-to-load facade */
  youtubeId: z.string().optional(),
  /** Instagram post/reel shortcode (instagram.com/p/<id>/): poster links out to the post */
  instagramId: z.string().optional(),
  vimeoId: z.string().optional(),
  /** "Watch on YouTube/Instagram" fallback link */
  externalUrl: z.string().url().optional(),
  externalLabel: z.string().optional(),
  /** Needed for VideoObject structured data — only set when real */
  uploadDate: isoDate.optional(),
  /** Captions/transcript track for any speech */
  captionsSrc: z.string().optional(),
});
export type Video = z.infer<typeof VideoSchema>;

export const LinkSchema = z.object({
  label: z.string(),
  href: z.string(),
  kind: z.enum(["demo", "repo", "doc", "external", "case-study"]).default("external"),
});
export type ProjectLink = z.infer<typeof LinkSchema>;

export const PreviewSchema = z.discriminatedUnion("kind", [
  /** 1 · Sandboxed iframe (click to load) — your own demo subdomain is best */
  z.object({ kind: z.literal("iframe"), url: z.string().startsWith("/").or(z.string().url()), title: z.string() }),
  /** 2 · Interactive screenshots / image sequence */
  z.object({ kind: z.literal("screenshots"), images: z.array(MediaSchema).min(1) }),
  /** 3 · Recorded demo (muted loop) */
  z.object({ kind: z.literal("recording"), video: VideoSchema }),
  /** 4 · Screenshot + Live demo link */
  z.object({ kind: z.literal("screenshot"), image: MediaSchema }),
]);
export type Preview = z.infer<typeof PreviewSchema>;

/** "How it works" diagram: lanes from top to bottom, steps from left to right (components/project/FlowDiagram.tsx) */
export const FlowSchema = z.object({
  lanes: z
    .array(
      z.object({
        label: z.string(),
        note: z.string().optional(),
        steps: z
          .array(
            z.object({
              title: z.string(),
              text: z.string(),
              icon: z.enum(["story", "script", "voice", "picture", "animate", "sound", "check", "approve", "publish", "learn", "qr", "star", "share", "database", "privacy", "dashboard", "call", "report"]),
            }),
          )
          .min(1)
          .max(4),
      }),
    )
    .min(1),
  /** What sends the work back, or what happens when something fails */
  loop: z.string().optional(),
});
export type Flow = z.infer<typeof FlowSchema>;

/** A published post (reel, short) with its links */
export const PostSchema = z.object({
  title: z.string(),
  /** Language of the title when it is not English, e.g. "hi-Latn" */
  lang: z.string().optional(),
  cover: MediaSchema,
  links: z.array(z.object({ kind: z.enum(["youtube", "instagram", "facebook"]), href: z.string().url() })).min(1),
});
export type Post = z.infer<typeof PostSchema>;

export const CaseStudySchema = z.object({
  overview: z.string().optional(),
  objective: z.string().optional(),
  problem: z.string().optional(),
  creativeApproach: z.string().optional(),
  designApproach: z.string().optional(),
  process: z.array(z.string()).optional(),
  flow: FlowSchema.optional(),
  components: z.array(z.string()).optional(),
  technologies: z.array(z.string()).optional(),
  challenges: z.array(z.object({ challenge: z.string(), solution: z.string() })).optional(),
  result: z.string().optional(),
  /** Final output specs: format, duration, platform… */
  output: z.array(z.object({ label: z.string(), value: z.string() })).optional(),
  /** Technical media: diagrams/schematics with caption + scale/units note */
  figures: z.array(MediaSchema).optional(),
});
export type CaseStudy = z.infer<typeof CaseStudySchema>;

export const ProjectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "slugs are lowercase kebab-case"),
  title: z.string().min(2),
  summary: z.string().min(2),
  discipline: z.enum(DISCIPLINES),
  category: z.string(),
  /** Exact date. Omit until known — shown as [EDIT] on sample projects only. */
  date: isoDate.optional(),
  /** Placeholder project: labelled "Sample Project" everywhere */
  sample: z.boolean().default(false),
  /** Personal project (no client) — say so, never invent a client */
  personal: z.boolean().optional(),
  role: z.string().optional(),
  status: z.enum(["live", "in-progress", "archived", "completed"]).optional(),
  featured: z.boolean().optional(),
  /** Order inside curated lists (lower first) */
  order: z.number().optional(),
  cover: MediaSchema,
  video: VideoSchema.optional(),
  images: z.array(MediaSchema).optional(),
  software: z.array(z.string()).optional(),
  stack: z.array(z.string()).optional(),
  links: z.array(LinkSchema).optional(),
  posts: z.array(PostSchema).optional(),
  credits: z.array(z.object({ name: z.string(), role: z.string(), /** e.g. the person's Instagram */ href: z.string().url().optional() })).optional(),
  caseStudy: CaseStudySchema.optional(),
  /** Photography series details */
  location: z.string().optional(),
  camera: z.string().optional(),
  /** Coding */
  repo: z.string().regex(/^[\w.-]+\/[\w.-]+$/, "owner/name").optional(),
  preview: PreviewSchema.optional(),
});
export type Project = z.infer<typeof ProjectSchema>;
export type ProjectInput = z.input<typeof ProjectSchema>;
