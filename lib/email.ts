import "server-only";
import { ENQUIRY_TYPES } from "@/content/disciplines";
import { escapeHtml, type ContactInput } from "./validators";

/**
 * Sends the enquiry through a transactional-email API (Resend) using server-only
 * environment variables. Every user value is HTML-escaped; reply-to is the visitor.
 */
export type SendResult = { ok: true; id?: string; dev?: boolean } | { ok: false; reason: "not-configured" | "provider-error" };

export async function sendEnquiry(input: ContactInput): Promise<SendResult> {
  const key = process.env.EMAIL_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>";
  const typeLabel = ENQUIRY_TYPES.find((t) => t.id === input.type)?.label ?? input.type;

  if (!key || !to) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] Email API not configured — development mode, message not sent:", {
        type: typeLabel,
        name: input.name,
        email: input.email,
        length: input.message.length,
      });
      return { ok: true, dev: true };
    }
    return { ok: false, reason: "not-configured" };
  }

  const html = `
    <div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#302F2B">
      <p style="font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#73644D">New enquiry · ${escapeHtml(typeLabel)}</p>
      <p><strong>Name:</strong> ${escapeHtml(input.name)}<br><strong>Email:</strong> ${escapeHtml(input.email)}</p>
      <p style="white-space:pre-wrap;border-left:2px solid #B99B70;padding-left:12px">${escapeHtml(input.message)}</p>
    </div>`;
  const text = `New enquiry (${typeLabel})\nName: ${input.name}\nEmail: ${input.email}\n\n${input.message}`;

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: input.email,
        subject: `Portfolio enquiry · ${typeLabel} · ${input.name.slice(0, 60)}`,
        html,
        text,
      }),
      cache: "no-store",
    });
    if (!r.ok) {
      console.error("[contact] email provider error", r.status);
      return { ok: false, reason: "provider-error" };
    }
    const data = (await r.json().catch(() => ({}))) as { id?: string };
    return { ok: true, id: data.id };
  } catch (e) {
    console.error("[contact] email provider unreachable", e instanceof Error ? e.message : e);
    return { ok: false, reason: "provider-error" };
  }
}
