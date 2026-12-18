import type { CSSProperties } from "react";
import { collaborators } from "@/content/collaborators";

const linkCls =
  "inline-flex min-h-6 items-center gap-1 text-[0.8125rem] font-medium text-accent-text";

/** "Collaborated with": logo, name, what we made together and their official pages. */
export function Collaborators({ className = "" }: { className?: string }) {
  return (
    <section aria-labelledby="collab-title" className={className}>
      <div className="flex items-center gap-4" data-reveal>
        <h2 id="collab-title" className="t-eyebrow shrink-0 text-accent-text">Collaborated with</h2>
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
      </div>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {collaborators.map((c, i) => {
          const initials = c.name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2);
          const links = [
            ...(c.instagram ? [{ label: `@${c.instagram}`, href: `https://www.instagram.com/${c.instagram}/`, sr: "on Instagram" }] : []),
            ...(c.links ?? []).map((l) => ({ ...l, sr: "" })),
          ];
          return (
            <li
              key={c.name}
              className="flex h-full items-center gap-4 rounded-card border border-line bg-surface p-4 transition-[border-color,box-shadow] duration-[250ms] hover:border-taupe hover:shadow-lift"
              data-reveal
              style={{ "--reveal-delay": `${i * 80}ms` } as CSSProperties}
            >
              {c.logo ? (
                // eslint-disable-next-line @next/next/no-img-element -- small static logo
                <img src={c.logo} alt="" width={56} height={56} className="size-14 shrink-0 rounded-full border border-line bg-white object-cover" />
              ) : (
                <span aria-hidden="true" className="grid size-14 shrink-0 place-items-center rounded-full border border-line bg-bg-alt font-display text-xl italic text-accent-text">
                  {initials}
                </span>
              )}
              <div className="min-w-0">
                <h3 className="font-semibold leading-snug">{c.name}</h3>
                <p className="text-[0.8125rem] text-ink-2">{c.what}</p>
                {links.length > 0 && (
                  <ul className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5" aria-label={`${c.name} links`}>
                    {links.map((l) => (
                      <li key={l.href} className="min-w-0">
                        <a href={l.href} target="_blank" rel="noopener noreferrer" className={`group ${linkCls} max-w-full`}>
                          <span className="truncate underline decoration-accent/40 underline-offset-4 transition-colors group-hover:decoration-accent">{l.label}</span> <span aria-hidden="true">↗</span>
                          <span className="sr-only">
                            {l.sr ? ` ${c.name} ${l.sr}` : ` — ${c.name}`} (opens in a new tab)
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
