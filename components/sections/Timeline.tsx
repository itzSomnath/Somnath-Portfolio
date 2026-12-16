import Link from "next/link";
import type { TimelineEntry } from "@/content/profile";
import { EditText } from "@/components/ui/EditText";

const KIND_LABEL: Record<TimelineEntry["kind"], string> = {
  role: "Experience",
  engineering: "Engineering",
  coding: "Coding & development",
  education: "Education",
  achievement: "Achievement",
};

/**
 * Journey timeline (Part 11): a semantic ordered list, newest first, exact dates,
 * evidence linked where it exists. Placeholder entries are marked as such.
 */
export function Timeline({ entries, detailed = false }: { entries: TimelineEntry[]; detailed?: boolean }) {
  return (
    <ol className="relative border-l border-line pl-0">
      {entries.map((e) => (
        <li key={e.id} className="relative grid gap-2 pb-12 pl-8 last:pb-0 md:grid-cols-[13rem_1fr] md:gap-8 md:pl-10">
          <span aria-hidden="true" className={`absolute -left-[6.5px] top-1.5 size-3 rounded-full border-[1.5px] border-accent ${e.confirmed ? "bg-accent" : "bg-bg"}`} />
          <p className="text-[0.875rem] font-semibold tabular-nums text-ink-2">
            <EditText text={e.start} />
            {e.end && <> – <EditText text={e.end} /></>}
          </p>
          <div>
            <p className="t-eyebrow text-accent-text">{KIND_LABEL[e.kind]}{!e.confirmed && <span className="text-ink-2"> · placeholder</span>}</p>
            <h3 className="t-h4 mt-1">{e.title}</h3>
            <p className="t-eyebrow mt-1 text-ink-2">
              <EditText text={e.organisation} />
              {e.location && <>, {e.location}</>}
            </p>
            <p className="mt-3 text-ink-2"><EditText text={e.summary} /></p>
            {detailed && !!e.bullets?.length && (
              <ul className="mt-4 grid list-disc gap-1.5 pl-5 marker:text-accent">
                {e.bullets.map((b, i) => (
                  <li key={i}><EditText text={b} /></li>
                ))}
              </ul>
            )}
            {!!e.evidence?.length && (
              <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[0.875rem]">
                <span className="t-eyebrow pt-0.5 text-ink-2">Evidence</span>
                {e.evidence.map((ev) => (
                  <Link key={ev.href} href={ev.href} className="group inline-flex min-h-6 items-center gap-1 font-semibold text-accent-text">
                    <span className="link-draw">{ev.label}</span> <span aria-hidden="true">→</span>
                  </Link>
                ))}
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
