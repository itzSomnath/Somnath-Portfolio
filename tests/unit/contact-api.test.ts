import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { POST, GET } from "@/app/api/contact/route";
import { _resetRateLimit } from "@/lib/rate-limit";

const body = (patch: Record<string, unknown> = {}) => ({
  type: "photo",
  name: "Asha Roy",
  email: "asha@example.com",
  message: "Could you photograph our community festival in October?",
  consent: true,
  company: "",
  startedAt: Date.now() - 10_000,
  ...patch,
});
const req = (data: unknown, headers: Record<string, string> = {}) =>
  new NextRequest("http://localhost/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json", "x-real-ip": "203.0.113.7", ...headers },
    body: typeof data === "string" ? data : JSON.stringify(data),
  });

describe("POST /api/contact", () => {
  beforeEach(() => {
    _resetRateLimit();
    vi.spyOn(console, "info").mockImplementation(() => {});
  });

  it("accepts a valid enquiry (development: logged, not sent)", async () => {
    const r = await POST(req(body()));
    expect(r.status).toBe(200);
    expect(await r.json()).toMatchObject({ ok: true, dev: true });
    expect(r.headers.get("cache-control")).toBe("no-store");
  });
  it("returns field errors without echoing input", async () => {
    const r = await POST(req(body({ email: "<b>bad</b>", message: "short" })));
    expect(r.status).toBe(422);
    const j = await r.json();
    expect(Object.keys(j.fields)).toEqual(expect.arrayContaining(["email", "message"]));
    expect(JSON.stringify(j)).not.toContain("<b>bad</b>");
  });
  it("silently drops honeypot submissions", async () => {
    const info = vi.spyOn(console, "info");
    const r = await POST(req(body({ company: "Spam Inc" })));
    expect(r.status).toBe(200);
    expect(info).not.toHaveBeenCalled();
  });
  it("rejects instant submissions", async () => {
    expect((await POST(req(body({ startedAt: Date.now() })))).status).toBe(400);
  });
  it("rejects bad JSON, wrong content type and oversize bodies", async () => {
    expect((await POST(req("{nope"))).status).toBe(400);
    expect((await POST(req(body(), { "content-type": "text/plain" }))).status).toBe(415);
    expect((await POST(req(body({ message: "x".repeat(12_000) })))).status).toBe(413);
  });
  it("rate-limits after 5 messages per IP", async () => {
    for (let i = 0; i < 5; i++) expect((await POST(req(body()))).status).toBe(200);
    const r = await POST(req(body()));
    expect(r.status).toBe(429);
    expect(r.headers.get("retry-after")).toBeTruthy();
  });
  it("stops a flood from many addresses", async () => {
    const from = (i: number) => new NextRequest("http://localhost/api/contact", { method: "POST", body: "{}", headers: { "content-type": "application/json", "x-real-ip": `10.0.0.${i}` } });
    for (let i = 0; i < 60; i++) expect((await POST(from(i))).status).toBe(422);
    expect((await POST(from(61))).status).toBe(429);
  });
  it("GET is not allowed", async () => {
    expect(GET().status).toBe(405);
  });
});
