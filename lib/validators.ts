import { z } from "zod";
import { ENQUIRY_TYPES } from "@/content/disciplines";

/**
 * ONE schema shared by the form (client) and the Route Handler (server) — Part 15.
 * Name 2–80 chars · valid email · message 20–2000 chars · enquiry type required · consent required.
 */
export const enquiryIds = ENQUIRY_TYPES.map((t) => t.id) as [string, ...string[]];

export const contactSchema = z.object({
  type: z.enum(enquiryIds, { message: "Choose what your enquiry is about." }),
  name: z.string().trim().min(2, "Enter your name (at least 2 characters).").max(80, "Name must be 80 characters or fewer."),
  email: z.string().trim().max(254, "Email is too long.").email("Enter a valid email address."),
  message: z
    .string()
    .trim()
    .min(20, "Tell me a little more — at least 20 characters.")
    .max(2000, "Message must be 2000 characters or fewer."),
  consent: z.literal(true, { message: "Please agree so I can reply to your enquiry." }),
});

/** Anti-spam fields travel with the form but are not part of the message */
export const contactRequestSchema = contactSchema.extend({
  /** Honeypot: humans never see or fill this */
  company: z.string().max(200).optional().default(""),
  /** ms timestamp when the form was first rendered (minimum fill time) */
  startedAt: z.number().int().positive(),
  /** Cloudflare Turnstile token (when enabled) */
  turnstileToken: z.string().max(4096).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactInput;

export function fieldErrors(error: z.ZodError): Partial<Record<ContactField, string>> {
  const out: Partial<Record<ContactField, string>> = {};
  for (const issue of error.issues) {
    const k = issue.path[0] as ContactField;
    if (k && !out[k]) out[k] = issue.message;
  }
  return out;
}

/** HTML-escape every piece of user input before it goes anywhere near HTML. */
export function escapeHtml(s: string): string {
  return s.replace(/[&<>"'`=/]/g, (c) => `&#${c.charCodeAt(0)};`);
}

export const MIN_FILL_MS = 3000;
export const MAX_BODY_BYTES = 10_000;
