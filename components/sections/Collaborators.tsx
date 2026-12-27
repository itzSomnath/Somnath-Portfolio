import { asset } from "@/lib/asset";
import type { CSSProperties } from "react";
import { collaborators } from "@/content/collaborators";
import { SocialIcon, SOCIAL_NAME, type SocialKind } from "@/components/ui/SocialIcon";

/** "Collaborated with": logo, name, what we made together and their official pages. */
export function Collaborators({ className = "", title = "Collaborated with", exclude = [] }: { className?: string; title?: string; exclude?: string[] }) {
  return (
    <section aria-labelledby="collab-title" className={className}>
      <div className="flex items-center gap-4" data-reveal>
        <h2 id="collab-title" className="t-eyebrow shrink-0 text-accent-text">{title}</h2>
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
      </div>
      <ul className={`mt-6 grid gap-4 sm:grid-cols-2 ${exclude.length ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
        {collaborators.filter((c) => !exclude.includes(c.name)).map((c, i) => {
          const initials = c.name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2);
          const links: { kind: SocialKind; href: string }[] = [
            ...(c.instagram ? [{ kind: "instagram" as const, href: `https://www.instagram.com/${c.instagram}/` }] : []),
            ...(c.links ?? []),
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
                <img loading="lazy" decoding="async" src={asset(c.logo)} alt="" width={56} height={56} className="size-14 shrink-0 rounded-full border border-line bg-white object-cover" />
              ) : (
                <span aria-hidden="true" className="grid size-14 shrink-0 place-items-center rounded-full border border-line bg-bg-alt font-display text-xl italic text-accent-text">
                  {initials}
                </span>
              )}
              <div className="min-w-0">
                <h3 className="font-semibold leading-snug">{c.name}</h3>
                <p className="text-[0.8125rem] text-ink-2">{c.what}</p>
                {links.length > 0 && (
                  <ul className="mt-2.5 flex gap-2" aria-label={`${c.name} online`}>
                    {links.map((l) => (
                      <li key={l.href}>
                        <a
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${c.name} on ${SOCIAL_NAME[l.kind]} (opens in a new tab)`}
                          title={SOCIAL_NAME[l.kind]}
                          className="grid size-9 place-items-center rounded-full border border-line text-ink-2 transition-colors duration-[250ms] hover:border-accent hover:bg-accent hover:text-white focus-visible:border-accent"
                        >
                          <SocialIcon kind={l.kind} className="size-[1.0625rem]" />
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
