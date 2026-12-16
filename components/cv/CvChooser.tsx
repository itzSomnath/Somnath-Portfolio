"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Download } from "lucide-react";
import { buttonClass, type ButtonVariant } from "@/components/ui/Button";

type Option = { label: string; href: string; description: string };

/**
 * "Download CV" opens a small chooser (Creative / Technical) with the exact
 * last-updated date (Part 13). Disclosure pattern: Esc / outside click closes.
 */
export function CvChooser({
  options,
  lastUpdated,
  variant = "secondary",
  className = "",
  align = "left",
}: {
  options: Option[];
  lastUpdated: string;
  variant?: ButtonVariant;
  className?: string;
  align?: "left" | "right";
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const btn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!panel.current?.contains(e.target as Node) && !btn.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className={`relative inline-block ${className}`}>
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className={buttonClass(variant, "w-full sm:w-auto")}
      >
        Download CV
        <Download aria-hidden="true" size={16} strokeWidth={1.5} />
      </button>
      <div
        ref={panel}
        id={id}
        hidden={!open}
        className={`cv-menu absolute z-30 mt-2 w-[min(20rem,calc(100vw-2.5rem))] rounded-card border border-line bg-surface p-2 shadow-lift ${
          align === "right" ? "right-0" : "left-0"
        }`}
      >
        <p className="t-eyebrow px-3 pb-1 pt-2 text-ink-2">Choose a version · PDF</p>
        <ul>
          {options.map((o) => (
            <li key={o.href}>
              <a
                href={o.href}
                download
                onClick={() => setOpen(false)}
                className="flex min-h-14 flex-col justify-center rounded-control px-3 py-2 hover:bg-bg-alt focus-visible:bg-bg-alt"
              >
                <span className="text-[0.9375rem] font-semibold text-ink">{o.label}</span>
                <span className="text-[0.8125rem] text-ink-2">{o.description}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="border-t border-line px-3 pb-2 pt-3 text-[0.75rem] text-ink-2">Last updated: {lastUpdated}</p>
      </div>
    </div>
  );
}
