import type { Discipline } from "@/content/disciplines";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export function DisciplineIntro({ d, children }: { d: Discipline; children?: React.ReactNode }) {
  return (
    <header className="container-site pb-10 pt-8 sm:pt-12 lg:pb-14">
      <Breadcrumbs items={[{ name: "Work", href: "/work" }, { name: d.title, href: `/work/${d.id}` }]} />
      <div className="mt-10 flex items-baseline gap-5">
        <span aria-hidden="true" className="t-num">{d.number}</span>
        <h1 className="t-h1">{d.title}</h1>
      </div>
      <span className="gold-rule mt-6" aria-hidden="true" />
      <p className="t-lede mt-6 text-ink-2">{d.intro}</p>
      {children}
    </header>
  );
}
