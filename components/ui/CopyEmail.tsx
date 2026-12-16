"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

/** One-click "Copy email" with a polite live-region confirmation. */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
          } catch {
            window.location.href = `mailto:${email}`;
          }
        }}
        className="inline-flex min-h-11 items-center gap-2 rounded-control border border-line bg-surface px-3 text-[0.8125rem] font-semibold text-ink transition-colors hover:border-taupe"
      >
        {copied ? <Check aria-hidden="true" size={16} strokeWidth={1.5} /> : <Copy aria-hidden="true" size={16} strokeWidth={1.5} />}
        {copied ? "Copied" : "Copy email"}
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? "Email address copied to clipboard" : ""}
      </span>
    </>
  );
}
