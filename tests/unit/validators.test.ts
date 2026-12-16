import { describe, expect, it } from "vitest";
import { contactSchema, contactRequestSchema, escapeHtml, fieldErrors } from "@/lib/validators";

const valid = { type: "video", name: "Asha", email: "asha@example.com", message: "I would like a reel edited for our festival.", consent: true as const };

describe("contactSchema", () => {
  it("accepts a valid enquiry", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });
  it.each([
    ["name too short", { name: "A" }, "name"],
    ["name too long", { name: "x".repeat(81) }, "name"],
    ["bad email", { email: "not-an-email" }, "email"],
    ["short message", { message: "too short" }, "message"],
    ["long message", { message: "x".repeat(2001) }, "message"],
    ["unknown type", { type: "crypto" }, "type"],
    ["no consent", { consent: false }, "consent"],
  ])("rejects %s", (_l, patch, field) => {
    const r = contactSchema.safeParse({ ...valid, ...patch });
    expect(r.success).toBe(false);
    if (!r.success) expect(Object.keys(fieldErrors(r.error))).toContain(field);
  });
  it("trims whitespace before measuring", () => {
    const r = contactSchema.safeParse({ ...valid, name: "   A   " });
    expect(r.success).toBe(false);
  });
});

describe("contactRequestSchema", () => {
  it("requires startedAt and defaults the honeypot to empty", () => {
    expect(contactRequestSchema.safeParse(valid).success).toBe(false);
    const r = contactRequestSchema.parse({ ...valid, startedAt: 1 });
    expect(r.company).toBe("");
  });
});

describe("escapeHtml", () => {
  it("neutralises markup and attribute breakouts", () => {
    const out = escapeHtml(`<script>alert("x")</script> ' \` =`);
    expect(out).not.toMatch(/[<>"'`=]/);
    expect(out).toContain("&#60;script&#62;");
  });
  it("leaves plain text readable", () => {
    expect(escapeHtml("Hello Somnath")).toBe("Hello Somnath");
  });
});
