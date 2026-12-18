import { collaborators } from "@/content/collaborators";

/** "Collaborated with": logo, name, what we made together and an Instagram link when known. */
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
          const body = (
            <>
              {c.logo ? (
                // eslint-disable-next-line @next/next/no-img-element -- small static logo
                <img src={c.logo} alt="" width={56} height={56} className="size-14 shrink-0 rounded-full border border-line bg-white object-cover" />
              ) : (
                <span aria-hidden="true" className="grid size-14 shrink-0 place-items-center rounded-full border border-line bg-bg-alt font-display text-xl italic text-accent-text">
                  {initials}
                </span>
              )}
              <span className="min-w-0">
                <span className="block font-semibold leading-snug">{c.name}</span>
                <span className="block text-[0.8125rem] text-ink-2">{c.what}</span>
                {c.instagram && (
                  <span className="mt-1 block truncate text-[0.8125rem] font-medium text-accent-text">
                    <span className="link-draw">@{c.instagram}</span> <span aria-hidden="true">↗</span>
                  </span>
                )}
              </span>
            </>
          );
          const cls = "flex h-full items-center gap-4 rounded-card border border-line bg-surface p-4";
          return (
            <li key={c.name} data-reveal style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}>
              {c.instagram ? (
                <a
                  href={`https://www.instagram.com/${c.instagram}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group ${cls} transition-[border-color,box-shadow] duration-[250ms] hover:border-taupe hover:shadow-lift`}
                >
                  {body}
                  <span className="sr-only"> on Instagram (opens in a new tab)</span>
                </a>
              ) : (
                <div className={cls}>{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
