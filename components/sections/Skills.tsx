import Link from "next/link";
import { LEVEL_MEANING, skills, type SkillLevel } from "@/content/profile";
import { EditText } from "@/components/ui/EditText";

/**
 * Skills shown as evidence, not decoration (Part 12): name, what it was used for,
 * a link to the work. No progress bars; levels in words only when supportable.
 */
export function Skills() {
  return (
    <div>
      <div className="grid gap-12 lg:grid-cols-3 lg:gap-8">
        {skills.map((g) => (
          <section key={g.group} aria-labelledby={`skills-${g.group}`}>
            <h3 id={`skills-${g.group}`} className="t-eyebrow border-b border-ink pb-3 text-ink">{g.group}</h3>
            <ul className="divide-y divide-line">
              {g.items.map((s) => (
                <li key={s.name} className="py-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="flex items-center gap-3 font-semibold">
                      {s.logo && (
                        // eslint-disable-next-line @next/next/no-img-element -- tiny static logo
                        <img src={s.logo} alt="" width={28} height={28} className="size-7 shrink-0 rounded-[0.4rem] object-contain" />
                      )}
                      <EditText text={s.name} />
                    </span>
                    {s.level && <span className="t-eyebrow text-accent-text">{s.level}</span>}
                  </div>
                  {s.note && <p className="mt-1 text-[0.875rem] text-ink-2"><EditText text={s.note} /></p>}
                  <p className="mt-1.5 text-[0.8125rem] text-ink-2">
                    Used in:{" "}
                    {s.evidence.map((ev, i) => (
                      <span key={ev.href}>
                        {i > 0 && ", "}
                        <Link href={ev.href} className="group font-semibold text-accent-text">
                          <span className="link-draw">{ev.label}</span> <span aria-hidden="true">›</span>
                        </Link>
                      </span>
                    ))}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <details className="mt-12 rounded-card border border-line bg-surface p-5 open:pb-6">
        <summary className="t-eyebrow flex min-h-11 cursor-pointer items-center text-ink">How levels are described on this site</summary>
        <dl className="mt-4 grid gap-4 md:grid-cols-2">
          {(Object.keys(LEVEL_MEANING) as SkillLevel[]).map((l) => (
            <div key={l}>
              <dt className="font-semibold">{l}</dt>
              <dd className="text-[0.875rem] text-ink-2">{LEVEL_MEANING[l]}</dd>
            </div>
          ))}
        </dl>
      </details>
    </div>
  );
}
