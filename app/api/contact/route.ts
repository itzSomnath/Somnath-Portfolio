import { NextResponse, type NextRequest } from "next/server";
import { contactRequestSchema, fieldErrors, MAX_BODY_BYTES, MIN_FILL_MS } from "@/lib/validators";
import { rateLimit } from "@/lib/rate-limit";
import { verifyTurnstile } from "@/lib/turnstile";
import { sendEnquiry } from "@/lib/email";

/**
 * POST /api/contact — the site's only form endpoint (Part 15 / Part 19).
 * Order: size limit → JSON → rate limit → schema → honeypot → fill time → Turnstile → email.
 * Never echoes raw input back; errors are readable and generic.
 */
function json(status: number, body: Record<string, unknown>, headers: Record<string, string> = {}) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

function clientIp(req: NextRequest) {
  return (
    req.headers.get("x-real-ip") ??
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    req.headers.get("cf-connecting-ip") ??
    "unknown"
  );
}

export async function POST(req: NextRequest) {
  const len = Number(req.headers.get("content-length") ?? 0);
  if (len > MAX_BODY_BYTES) return json(413, { error: "Your message is too large." });
  if (!(req.headers.get("content-type") ?? "").includes("application/json")) {
    return json(415, { error: "Unsupported request." });
  }

  let raw: string;
  try {
    raw = await req.text();
  } catch {
    return json(400, { error: "Could not read your message." });
  }
  if (raw.length > MAX_BODY_BYTES) return json(413, { error: "Your message is too large." });

  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return json(400, { error: "Could not read your message." });
  }

  const ip = clientIp(req);
  // Per visitor, then for everybody together: a flood from many addresses must not use up the e-mail quota
  const own = rateLimit(`contact:${ip}`);
  const limit = own.ok ? rateLimit("contact:everybody", 60) : own;
  if (!limit.ok) {
    return json(429, { error: "Too many messages in a short time. Please try again later or email me directly." }, { "Retry-After": String(limit.retryAfter) });
  }

  const parsed = contactRequestSchema.safeParse(data);
  if (!parsed.success) {
    return json(422, { error: "Please check the highlighted fields.", fields: fieldErrors(parsed.error) });
  }
  const { company, startedAt, turnstileToken, ...message } = parsed.data;

  // Honeypot filled → pretend success, drop silently.
  if (company) return json(200, { ok: true });

  // Minimum fill time (bots submit instantly). Clock skew tolerance: ignore future timestamps.
  const elapsed = Date.now() - startedAt;
  if (elapsed >= 0 && elapsed < MIN_FILL_MS) {
    return json(400, { error: "That was quick! Please take a moment and send again." });
  }

  if (!(await verifyTurnstile(turnstileToken, ip))) {
    return json(400, { error: "The spam check did not pass. Please try again." });
  }

  const sent = await sendEnquiry(message);
  if (!sent.ok) {
    return json(sent.reason === "not-configured" ? 503 : 502, {
      error: "Your message couldn’t be sent right now. Please email me directly — your text is still in the form.",
    });
  }
  return json(200, { ok: true, ...(sent.dev ? { dev: true } : {}) });
}

export function GET() {
  return json(405, { error: "Method not allowed." }, { Allow: "POST" });
}
