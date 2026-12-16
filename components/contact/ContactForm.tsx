"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import Script from "next/script";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { ENQUIRY_TYPES } from "@/content/disciplines";
import { contactSchema, fieldErrors, type ContactField } from "@/lib/validators";
import { buttonClass } from "@/components/ui/Button";

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: Record<string, unknown>) => string;
      reset: (id?: string) => void;
    };
  }
}

type Status = "idle" | "sending" | "success" | "error";

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

/**
 * Contact form (Part 15): visible labels, errors beside each field with text + icon +
 * aria-describedby, same Zod schema as the server. Success panel receives focus; on
 * failure an error panel shows the direct email and a retry that keeps the typed text.
 */
export function ContactForm({ email }: { email: string }) {
  const uid = useId();
  const [values, setValues] = useState({ type: "", name: "", email: "", message: "", consent: false, company: "" });
  const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const [token, setToken] = useState<string | undefined>();
  const startedAt = useRef(0);
  const successRef = useRef<HTMLDivElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);
  const turnstileEl = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | undefined>(undefined);

  // Pre-select the enquiry type from ?type=video (Home CTA chips)
  useEffect(() => {
    startedAt.current = Date.now();
    const t = new URLSearchParams(window.location.search).get("type");
    // Syncing from the URL (an external system) once on mount; useSearchParams would force a Suspense boundary.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (t && ENQUIRY_TYPES.some((e) => e.id === t)) setValues((v) => ({ ...v, type: t }));
  }, []);

  const renderTurnstile = () => {
    if (!SITE_KEY || !turnstileEl.current || !window.turnstile || widgetId.current) return;
    widgetId.current = window.turnstile.render(turnstileEl.current, {
      sitekey: SITE_KEY,
      theme: "light",
      appearance: "interaction-only",
      callback: (t: string) => setToken(t),
      "expired-callback": () => setToken(undefined),
      "error-callback": () => setToken(undefined),
    });
  };

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
    if (status === "error") errorRef.current?.focus();
  }, [status]);

  const set = (k: keyof typeof values, v: string | boolean) => {
    setValues((s) => ({ ...s, [k]: v }));
    if (errors[k as ContactField]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const fe = fieldErrors(parsed.error);
      setErrors(fe);
      const first = (["type", "name", "email", "message", "consent"] as ContactField[]).find((k) => fe[k]);
      if (first) document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    setServerError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...parsed.data, company: values.company, startedAt: startedAt.current || Date.now() - 60_000, turnstileToken: token }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string; fields?: Partial<Record<ContactField, string>> };
      if (!res.ok) {
        if (data.fields) setErrors(data.fields);
        setServerError(data.error ?? "Something went wrong.");
        setStatus("error");
        if (widgetId.current) window.turnstile?.reset(widgetId.current);
        return;
      }
      setStatus("success");
    } catch {
      setServerError("You seem to be offline. Check your connection and try again — your text is still here.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="rounded-card border border-line bg-surface p-8 outline-none">
        <CheckCircle2 aria-hidden="true" size={28} strokeWidth={1.5} className="text-success" />
        <h2 className="t-h3 mt-4">Thank you — your message is on its way.</h2>
        <p className="mt-3 text-ink-2">I’ll reply to {values.email} as soon as I can.</p>
        <button
          type="button"
          className={buttonClass("secondary", "mt-8")}
          onClick={() => {
            setValues({ type: "", name: "", email: "", message: "", consent: false, company: "" });
            startedAt.current = Date.now();
            setStatus("idle");
          }}
        >
          Send another message
        </button>
      </div>
    );
  }

  const describedBy = (k: ContactField, extra?: string) => [errors[k] ? `${uid}-${k}-error` : "", extra ?? ""].filter(Boolean).join(" ") || undefined;
  const fieldCls = (k: ContactField) =>
    `mt-2 block w-full rounded-control border bg-surface px-4 text-[1rem] text-ink transition-[border-color,box-shadow] duration-[150ms] placeholder:text-taupe hover:border-taupe focus:border-ink focus:shadow-[0_0_0_3px_rgba(185,155,112,0.35)] focus:outline-none ${
      errors[k] ? "border-error" : "border-line"
    }`;

  return (
    <form noValidate onSubmit={onSubmit} aria-describedby={`${uid}-intro`} className="rounded-card border border-line bg-surface p-6 sm:p-8">
      {SITE_KEY && <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="lazyOnload" onReady={renderTurnstile} />}
      <p id={`${uid}-intro`} className="t-caption mb-6">All fields are required.</p>

      <fieldset aria-describedby={describedBy("type")}>
        <legend className="t-eyebrow text-ink">Enquiry type</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {ENQUIRY_TYPES.map((t, i) => (
            <label key={t.id} className="relative inline-flex">
              <input
                id={i === 0 ? `${uid}-type` : undefined}
                type="radio"
                name="type"
                value={t.id}
                checked={values.type === t.id}
                onChange={() => set("type", t.id)}
                className="peer absolute inset-0 cursor-pointer opacity-0"
              />
              <span className="inline-flex min-h-11 items-center rounded-full border border-line bg-surface px-4 text-[0.8125rem] font-semibold text-ink-2 transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-hover:border-taupe peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-accent-text">
                {t.label}
              </span>
            </label>
          ))}
        </div>
        <FieldError id={`${uid}-type-error`} msg={errors.type} />
      </fieldset>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className="t-eyebrow text-ink">Name</label>
          <input id={`${uid}-name`} name="name" autoComplete="name" value={values.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!errors.name} aria-describedby={describedBy("name")} maxLength={80} className={`${fieldCls("name")} h-12`} placeholder="Your name" />
          <FieldError id={`${uid}-name-error`} msg={errors.name} />
        </div>
        <div>
          <label htmlFor={`${uid}-email`} className="t-eyebrow text-ink">Email</label>
          <input id={`${uid}-email`} name="email" type="email" inputMode="email" autoComplete="email" value={values.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!errors.email} aria-describedby={describedBy("email")} maxLength={254} className={`${fieldCls("email")} h-12`} placeholder="you@example.com" />
          <FieldError id={`${uid}-email-error`} msg={errors.email} />
        </div>
      </div>

      <div className="mt-6">
        <div className="flex items-baseline justify-between">
          <label htmlFor={`${uid}-message`} className="t-eyebrow text-ink">Message</label>
          <span id={`${uid}-count`} className="t-caption tabular-nums">{values.message.trim().length} / 2000</span>
        </div>
        <textarea id={`${uid}-message`} name="message" rows={6} value={values.message} onChange={(e) => set("message", e.target.value)} aria-invalid={!!errors.message} aria-describedby={describedBy("message", `${uid}-count`)} maxLength={2000} className={`${fieldCls("message")} min-h-40 py-3`} placeholder="A video edit, a photography commission, an engineering idea or a piece of software…" />
        <FieldError id={`${uid}-message-error`} msg={errors.message} />
      </div>

      {/* Honeypot — hidden from people and assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${uid}-company`}>Company (leave empty)</label>
        <input id={`${uid}-company`} name="company" tabIndex={-1} autoComplete="off" value={values.company} onChange={(e) => set("company", e.target.value)} />
      </div>

      <div className="mt-6">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            id={`${uid}-consent`}
            type="checkbox"
            checked={values.consent}
            onChange={(e) => set("consent", e.target.checked)}
            aria-invalid={!!errors.consent}
            aria-describedby={describedBy("consent")}
            className="mt-0.5 size-5 shrink-0 cursor-pointer accent-[#302F2B]"
          />
          <span className="text-[0.9375rem]">I agree to my details being used to reply to this enquiry.</span>
        </label>
        <FieldError id={`${uid}-consent-error`} msg={errors.consent} />
      </div>

      {SITE_KEY && <div ref={turnstileEl} className="mt-6" aria-label="Spam check" />}

      {status === "error" && (
        <div ref={errorRef} tabIndex={-1} role="alert" className="mt-6 flex gap-3 rounded-card border border-error/40 bg-bg p-4 outline-none">
          <AlertCircle aria-hidden="true" size={20} strokeWidth={1.5} className="mt-0.5 shrink-0 text-error" />
          <div className="text-[0.9375rem]">
            <p className="font-semibold text-error">{serverError}</p>
            <p className="mt-1 text-ink-2">
              You can also email me directly at{" "}
              <a href={`mailto:${email}`} className="font-semibold text-accent-text underline underline-offset-4">{email}</a>.
            </p>
          </div>
        </div>
      )}

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={status === "sending"} className={buttonClass("primary", "w-full sm:w-auto")}>
          {status === "sending" ? "Sending…" : status === "error" ? "Try again" : "Send message"}
        </button>
        <a href="/privacy" className="group inline-flex min-h-11 items-center text-[0.875rem] font-semibold text-ink-2 hover:text-ink">
          <span className="link-draw">Privacy notice</span> <span aria-hidden="true">›</span>
        </a>
      </div>
    </form>
  );
}

function FieldError({ id, msg }: { id: string; msg?: string }) {
  if (!msg) return null;
  return (
    <p id={id} className="mt-2 flex items-start gap-1.5 text-[0.8125rem] font-semibold text-error">
      <AlertCircle aria-hidden="true" size={16} strokeWidth={1.5} className="mt-px shrink-0" />
      {msg}
    </p>
  );
}
