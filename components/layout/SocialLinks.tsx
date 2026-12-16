import type { ReactNode } from "react";
import { site } from "@/content/site";

type SocialId = (typeof site.socials)[number]["id"];

/** Brand marks drawn at 24×24, inheriting the text colour (no brand colours on the cream site). */
const ICONS: Record<SocialId, ReactNode> = {
  instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5.25" />
      <circle cx="12" cy="12" r="4.25" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  ),
  github: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57l-.02-2.04c-3.34.73-4.04-1.6-4.04-1.6-.55-1.4-1.34-1.77-1.34-1.77-1.08-.74.09-.73.09-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.5 1 .1-.78.42-1.3.76-1.6-2.67-.31-5.47-1.34-5.47-5.94 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.37.81 1.1.81 2.22l-.01 3.29c0 .32.21.7.82.57A12 12 0 0 0 12 .3" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  ),
};

/**
 * Social profiles as icons — Instagram · GitHub (· LinkedIn later), same order everywhere (Part 03).
 * Each is a 44 px target with an accessible name; links open in a new tab. Profiles without an
 * href are not shown.
 */
export function SocialLinks({ className = "", size = 20 }: { className?: string; size?: number }) {
  const items = site.socials.filter((s) => s.href);
  if (!items.length) return null;
  return (
    <ul className={`-ml-3 flex flex-wrap items-center gap-1 ${className}`} aria-label="Social profiles">
      {items.map((s) => (
        <li key={s.id}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer me"
            aria-label={`${s.label} — ${s.handle} (opens in a new tab)`}
            title={`${s.label} · ${s.handle}`}
            className="inline-flex size-11 items-center justify-center rounded-full text-ink-2 transition-colors duration-[250ms] hover:bg-bg-alt hover:text-ink"
          >
            <span aria-hidden="true" className="block" style={{ width: size, height: size }}>
              {ICONS[s.id]}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
