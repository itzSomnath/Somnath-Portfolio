import Link from "next/link";
import { site } from "@/content/site";
import { disciplines } from "@/content/disciplines";
import { Container, Eyebrow } from "@/components/ui/Primitives";
import { EditText } from "@/components/ui/EditText";

/**
 * Philosophy (Part 06) on Porcelain White: the approved statement in three lines,
 * a short personal paragraph, then the three disciplines tied by one gold line
 * whose nodes link to sections and draw in on scroll (reduced motion: static).
 */
export function Philosophy() {
  return (
    <section aria-labelledby="philosophy-title" className="section bg-surface">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-accent" /> The philosophy
            </Eyebrow>
            <h2 id="philosophy-title" className="t-h1 mt-6" data-reveal>
              {site.philosophy[0]}
              <br />
              {site.philosophy[1]}
              <br />
              <em className="font-medium">{site.philosophy[2]}</em>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 lg:pt-12">
            <p className="t-lede" data-reveal>
              {site.philosophyText} <EditText text="[EDIT]" />
            </p>
            {site.now && (
              <aside aria-label="Now" className="mt-10 border-l-2 border-accent pl-5" data-reveal>
                <p className="t-eyebrow text-accent-text">
                  Now · <EditText text={site.now.date} />
                </p>
                <p className="mt-2 text-ink-2">
                  <EditText text={site.now.text} />
                </p>
              </aside>
            )}
          </div>
        </div>

        {/* Journey line: one 1.5px gold rule with three nodes */}
        <nav aria-label="The three disciplines" className="relative mt-12 lg:mt-16">
          <span aria-hidden="true" className="journey-line absolute left-0 right-0 top-[11px] hidden h-[1.5px] bg-accent sm:block" data-reveal="line" />
          <ol className="grid gap-6 sm:grid-cols-3">
            {disciplines.map((d, i) => (
              <li key={d.id} data-reveal style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}>
                <Link href={`#discipline-${d.id}`} className="group flex items-start gap-4 sm:flex-col">
                  <span aria-hidden="true" className="relative z-10 mt-1 inline-block size-[1.4rem] shrink-0 rounded-full border-[1.5px] border-accent bg-surface transition-colors duration-[250ms] group-hover:bg-accent sm:mt-0" />
                  <span>
                    <span className="t-eyebrow block text-accent-text">{d.number}</span>
                    <span className="mt-1 block text-[1.0625rem] font-semibold"><span className="link-draw">{d.title}</span></span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      </Container>
    </section>
  );
}
