import { ArrowDown, ArrowRight, BookOpen, ChartColumn, Clapperboard, Database, FileText, Image as ImageIcon, LayoutDashboard, Mic, Music, PenLine, PhoneCall, QrCode, RotateCcw, ScanSearch, Send, ShieldCheck, Share2, Star, Stamp, type LucideIcon } from "lucide-react";
import type { Flow } from "@/content/schema";

const ICONS: Record<Flow["lanes"][number]["steps"][number]["icon"], LucideIcon> = {
  story: BookOpen, script: PenLine, voice: Mic, picture: ImageIcon, animate: Clapperboard, sound: Music, check: ScanSearch, approve: Stamp,
  publish: Send, learn: ChartColumn, qr: QrCode, star: Star, share: Share2, database: Database, privacy: ShieldCheck, dashboard: LayoutDashboard, call: PhoneCall, report: FileText,
};
/** Steps sit side by side from 1024px; the lane label takes the first column. */
const COLS: Record<number, string> = { 1: "lg:grid-cols-1", 2: "lg:grid-cols-2", 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" };

/**
 * "How it works" diagram: one lane per stage, read from top to bottom, steps from left to right
 * (top to bottom on phones). Real text, not a picture, so it stays readable at any size and for
 * screen readers: the arrows are decoration, the order is in the nested lists.
 */
export function FlowDiagram({ flow }: { flow: Flow }) {
  return (
    <div>
      <ol>
        {flow.lanes.map((lane, l) => (
          <li key={lane.label}>
            {l > 0 && (
              <span aria-hidden="true" className="flex h-12 items-center justify-center text-accent-text">
                <ArrowDown size={22} strokeWidth={1.5} />
              </span>
            )}
            <div className="grid gap-6 rounded-card border border-line bg-bg p-5 sm:p-7 lg:grid-cols-[11rem_1fr] lg:gap-8">
              <div>
                <span aria-hidden="true" className="font-display text-3xl italic leading-none text-accent-text">{String(l + 1).padStart(2, "0")}</span>
                <h3 className="t-h3 mt-2">{lane.label}</h3>
                {lane.note && <p className="mt-2 text-[0.875rem] text-ink-2">{lane.note}</p>}
              </div>
              <ol className={`grid gap-9 ${COLS[lane.steps.length] ?? COLS[4]}`}>
                {lane.steps.map((s, i) => {
                  const Icon = ICONS[s.icon];
                  return (
                    <li key={s.title} className="relative rounded-card border border-line bg-surface p-5">
                      {i > 0 && (
                        <span aria-hidden="true" className="absolute -top-9 left-1/2 flex h-9 -translate-x-1/2 items-center text-accent-text lg:-left-9 lg:top-1/2 lg:h-auto lg:w-9 lg:-translate-y-1/2 lg:translate-x-0 lg:justify-center">
                          <ArrowDown size={18} strokeWidth={1.5} className="lg:hidden" />
                          <ArrowRight size={18} strokeWidth={1.5} className="hidden lg:block" />
                        </span>
                      )}
                      <span className="inline-flex size-10 items-center justify-center rounded-full border border-accent/60 text-accent-text">
                        <Icon aria-hidden="true" size={18} strokeWidth={1.5} />
                      </span>
                      <h4 className="mt-4 font-semibold">{s.title}</h4>
                      <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-2">{s.text}</p>
                    </li>
                  );
                })}
              </ol>
            </div>
          </li>
        ))}
      </ol>
      {flow.loop && (
        <p className="mt-6 flex items-start gap-3 rounded-card border border-dashed border-accent p-5 text-[0.9375rem]">
          <RotateCcw aria-hidden="true" size={18} strokeWidth={1.5} className="mt-1 shrink-0 text-accent-text" />
          <span>{flow.loop}</span>
        </p>
      )}
    </div>
  );
}
