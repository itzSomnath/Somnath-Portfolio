import type { ElementType, ReactNode } from "react";
import { EditText } from "./EditText";

/** Container — max width 1440, responsive margins (Part 02 grid). */
export function Container({ children, className = "", as: Tag = "div" }: { children: ReactNode; className?: string; as?: ElementType }) {
  return <Tag className={`container-site ${className}`}>{children}</Tag>;
}

/** Section — vertical rhythm from the section-spacing token. `tone` alternates bands. */
export function Section({
  children,
  className = "",
  tone = "cream",
  id,
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  tone?: "cream" | "white" | "ivory";
  id?: string;
  labelledBy?: string;
}) {
  const bg = tone === "white" ? "bg-surface" : tone === "ivory" ? "bg-bg-alt" : "bg-bg";
  return (
    <section id={id} aria-labelledby={labelledBy} className={`section ${bg} ${className}`}>
      {children}
    </section>
  );
}

/** Eyebrow — 11px uppercase Manrope 600, +0.18em, Antique Gold text by default. */
export function Eyebrow({ children, className = "", muted = false }: { children: ReactNode; className?: string; muted?: boolean }) {
  return <p className={`t-eyebrow ${muted ? "text-ink-2" : "text-accent-text"} ${className}`}>{children}</p>;
}

/** Section number — Cormorant italic gold numerals, the signature element. Decorative. */
export function SectionNumber({ n, className = "" }: { n: string; className?: string }) {
  return (
    <span aria-hidden="true" className={`t-num inline-block ${className}`} data-reveal>
      {n}
    </span>
  );
}

/** Heading with the 28 × 2 gold accent rule. */
export function Heading({
  as: Tag = "h2",
  children,
  eyebrow,
  className = "",
  id,
  rule = true,
  size,
}: {
  as?: "h1" | "h2" | "h3";
  children: ReactNode;
  eyebrow?: ReactNode;
  className?: string;
  id?: string;
  rule?: boolean;
  size?: "hero" | "h1" | "h2" | "h3";
}) {
  const cls = size ? `t-${size}` : Tag === "h1" ? "t-h1" : Tag === "h2" ? "t-h2" : "t-h3";
  return (
    <div className={className}>
      {eyebrow && <Eyebrow className="mb-4 flex items-center gap-3">{eyebrow}</Eyebrow>}
      <Tag id={id} className={cls}>
        {children}
      </Tag>
      {rule && <span className="gold-rule mt-5" aria-hidden="true" />}
    </div>
  );
}

/** Outlined stack/software tag — never filled, so status and links stay loudest. */
export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-control border border-line bg-surface px-2.5 py-1 text-[0.75rem] font-medium leading-tight text-ink-2">
      {typeof children === "string" ? <EditText text={children} /> : children}
    </span>
  );
}

export function TagList({ items, label }: { items?: string[]; label: string }) {
  if (!items?.length) return null;
  return (
    <ul className="flex flex-wrap gap-2" aria-label={label}>
      {items.map((t) => (
        <li key={t}>
          <Tag>{t}</Tag>
        </li>
      ))}
    </ul>
  );
}

/** Status — always a dot plus a text label, never colour alone. */
export function StatusBadge({ status }: { status: "live" | "in-progress" | "archived" | "completed" }) {
  const map = {
    live: { label: "Live", dot: "bg-success" },
    "in-progress": { label: "In progress", dot: "bg-accent" },
    archived: { label: "Archived", dot: "bg-taupe" },
    completed: { label: "Completed", dot: "bg-ink" },
  } as const;
  const s = map[status];
  return (
    <span className="inline-flex items-center gap-2 text-[0.8125rem] font-semibold text-ink">
      <span aria-hidden="true" className={`size-2 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  );
}

/** "Sample Project" label — shown on every placeholder project until real work replaces it. */
export function SampleBadge({ className = "" }: { className?: string }) {
  return (
    <span className={`t-eyebrow inline-flex items-center rounded-control border border-accent/60 bg-surface px-2 py-1 text-accent-text ${className}`}>
      Sample Project
    </span>
  );
}

/** Metadata row: label + value (Manrope 11px eyebrow label). Hidden when value is empty. */
export function MetaItem({ label, value }: { label: string; value?: ReactNode }) {
  if (value === undefined || value === null || value === "") return null;
  return (
    <div>
      <dt className="t-eyebrow text-ink-2">{label}</dt>
      <dd className="mt-1.5 text-[0.9375rem] font-medium text-ink">{typeof value === "string" ? <EditText text={value} /> : value}</dd>
    </div>
  );
}
