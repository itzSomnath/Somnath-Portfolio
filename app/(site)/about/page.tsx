import { asset } from "@/lib/asset";
import Link from "@/components/ui/Link";
import type { CSSProperties, ReactNode } from "react";
import { about } from "@/content/about";
import { timeline } from "@/content/profile";
import { siteMedia } from "@/content/site-media";
import { getDiscipline } from "@/content/disciplines";
import { pageMetadata } from "@/lib/seo";
import { personSchema, breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { ButtonLink } from "@/components/ui/Button";
import { DownloadCv } from "@/components/cv/DownloadCv";
import { Container, Eyebrow, Section } from "@/components/ui/Primitives";
import { Collaborators } from "@/components/sections/Collaborators";

export const metadata = pageMetadata({
  title: "About Somnath — Creative & Technical Portfolio",
  absoluteTitle: true,
  description:
    "Engineering student, developer, photographer and visual editor in Durgapur, West Bengal — working with ISKCON Durgapur as a photographer and video editor.",
  path: "/about",
  type: "profile",
});

const delay = (i: number) => ({ "--reveal-delay": `${i * 80}ms` }) as CSSProperties;

function SectionHead({ n, eyebrow, title, id, children }: { n: string; eyebrow: string; title: ReactNode; id: string; children?: ReactNode }) {
  return (
    <div className="mb-12 max-w-3xl" data-reveal>
      <p className="t-eyebrow flex items-center gap-3 text-accent-text">
        <span aria-hidden="true" className="decor-num font-display text-[1.75rem] normal-case italic tracking-normal text-accent">{n}</span>
        <span aria-hidden="true" className="h-px w-8 bg-accent" />
        {eyebrow}
      </p>
      <h2 id={id} className="t-h2 mt-4">{title}</h2>
      {children}
    </div>
  );
}

/**
 * About, in Somnath's own words: introduction with portrait, one identity across four
 * disciplines, what he does, his creative philosophy, experience and collaborations,
 * tools, beyond the work, and what's next.
 */
export default function AboutPage() {
  const education = timeline.filter((t) => t.kind === "education");
  return (
    <>
      <JsonLd data={personSchema()} />
      <JsonLd data={breadcrumbSchema([{ name: "About", path: "/about" }])} />

      {/* Introduction */}
      <section aria-labelledby="about-title" className="pb-[var(--section)] pt-10 sm:pt-14">
        <Container className="grid items-start gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="relative mx-3 lg:col-span-5 lg:mx-0">
            <span aria-hidden="true" className="absolute -left-3 -top-3 bottom-3 right-3 border border-accent" />
            <div className="relative aspect-[3/4] overflow-hidden bg-bg-alt">
              <ResponsiveImage media={siteMedia.about} sizes="(min-width:1024px) 520px, 100vw" fill preload />
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-6">
            <Eyebrow>About</Eyebrow>
            <h1 id="about-title" className="t-h1 mt-4">{about.heading}</h1>
            <span className="gold-rule mt-6" aria-hidden="true" />
            <p className="t-lede mt-8 text-ink">{about.intro[0]}</p>
            <div className="mt-5 grid gap-4 text-ink-2">
              {about.intro.slice(1).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <blockquote className="mt-8 border-l-2 border-accent pl-5 font-display text-[1.375rem] italic leading-snug text-ink">
              {about.introCloser}
            </blockquote>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact" className="w-full sm:w-auto">Get in touch</ButtonLink>
              <DownloadCv />
            </div>
          </div>
        </Container>
      </section>

      {/* 01 · One identity */}
      <Section tone="white" labelledBy="identity">
        <Container className="grid gap-0 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <SectionHead n="01" eyebrow="My journey" title={about.identity.title} id="identity" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-12">
            <p className="t-lede text-ink" data-reveal>{about.identity.lede}</p>
            <div className="mt-5 grid gap-4 text-ink-2">
              {about.identity.body.map((p, i) => (
                <p key={i} data-reveal style={delay(i + 1)}>{p}</p>
              ))}
            </div>
            <p className="mt-8 border-t border-line pt-6 font-display text-[1.375rem] italic leading-snug text-ink" data-reveal>
              {about.identity.quote}
            </p>
          </div>
        </Container>
      </Section>

      {/* 02 · What I do */}
      <Section labelledBy="what-i-do">
        <Container>
          <SectionHead n="02" eyebrow="What I do" title="Four disciplines, one practice" id="what-i-do" />
          <ul className="grid gap-6 md:grid-cols-2">
            {about.whatIDo.map((w, i) => {
              const d = getDiscipline(w.id as Parameters<typeof getDiscipline>[0])!;
              return (
                <li key={w.id} className="flex flex-col rounded-card border border-line bg-surface p-6 sm:p-8" data-reveal style={delay(i)}>
                  <div className="flex items-baseline gap-4 border-b border-line pb-5">
                    <span aria-hidden="true" className="decor-num font-display text-[2.5rem] italic leading-none text-accent">{d.number}</span>
                    <h3 className="t-h3">{w.title}</h3>
                  </div>
                  <p className="mt-5">{w.body[0]}</p>
                  <p className="mt-3 text-ink-2">{w.body[1]}</p>
                  <Link href={`/work/${w.id}`} className="group mt-auto inline-flex min-h-11 items-center gap-2 pt-5 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-ink-2 hover:text-ink">
                    <span className="link-draw">See the work</span>
                    <span aria-hidden="true" className="transition-transform duration-[250ms] group-hover:translate-x-1">→</span>
                    <span className="sr-only"> — {w.title}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>

      {/* 03 · Philosophy */}
      <section aria-labelledby="philosophy" className="bg-ink py-[var(--section)] text-bg">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-6" data-reveal>
            <p className="t-eyebrow flex items-center gap-3 text-bg/70">
              <span aria-hidden="true" className="decor-num font-display text-[1.75rem] normal-case italic tracking-normal text-accent">03</span>
              <span aria-hidden="true" className="h-px w-8 bg-accent" />
              My creative philosophy
            </p>
            <h2 id="philosophy" className="t-h1 mt-5 text-bg">
              Every frame has a purpose. <em className="font-medium text-accent">Every detail matters.</em>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 lg:pt-12">
            <p className="t-lede text-bg/85" data-reveal>{about.philosophy.lede}</p>
            <dl className="mt-8 divide-y divide-bg/15 border-y border-bg/15">
              {about.philosophy.values.map((v, i) => (
                <div key={v.label} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6" data-reveal style={delay(i)}>
                  <dt className="t-eyebrow pt-1 text-accent">{v.label}</dt>
                  <dd className="text-bg/85">{v.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* 04 · Experience & collaboration */}
      <Section tone="white" labelledBy="experience">
        <Container>
          <SectionHead n="04" eyebrow="Experience & collaboration" title="Where I work, and who I work with" id="experience" />
          <article className="grid items-center gap-6 rounded-card border border-line bg-surface p-6 sm:grid-cols-[auto_1fr_auto] sm:p-8" data-reveal>
            {/* eslint-disable-next-line @next/next/no-img-element -- small static logo */}
            <img loading="lazy" decoding="async" src={asset(about.role.logo)} alt="" width={88} height={88} className="size-20 rounded-full border border-line bg-white object-cover sm:size-22" />
            <div>
              <p className="t-eyebrow text-accent-text">{about.role.when}</p>
              <h3 className="t-h3 mt-1">{about.role.organisation}</h3>
              <p className="mt-1 font-semibold">{about.role.title}</p>
              <p className="mt-3 max-w-2xl text-ink-2">{about.role.text}</p>
            </div>
            <ButtonLink href="/experience" variant="text" icon={<span aria-hidden="true">→</span>}>
              Full timeline
            </ButtonLink>
          </article>
          <Collaborators className="mt-14" title="Creative collaborations" exclude={["ISKCON Durgapur"]} />
          <p className="mt-6 max-w-2xl text-ink-2" data-reveal>{about.collaborationNote}</p>
          {education.length > 0 && (
            <div className="mt-16">
              <div className="flex items-center gap-4" data-reveal>
                <h3 className="t-eyebrow shrink-0 text-accent-text">Education</h3>
                <span aria-hidden="true" className="h-px flex-1 bg-line" />
              </div>
              <ol className="mt-6 grid gap-4 md:grid-cols-3">
                {education.map((e, i) => (
                  <li key={e.id} className="flex flex-col rounded-card border border-line bg-surface p-6" data-reveal style={delay(i)}>
                    <div className="flex items-start justify-between gap-4">
                      {e.logo ? (
                        // eslint-disable-next-line @next/next/no-img-element -- small static logo
                        <img loading="lazy" decoding="async" src={asset(e.logo)} alt="" width={64} height={64} className="size-16 rounded-full border border-line bg-white object-contain" />
                      ) : (
                        <span aria-hidden="true" className="grid size-16 place-items-center rounded-full border border-line bg-bg-alt text-accent-text">
                          <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 9 12 4 2 9l10 5 10-5Z" />
                            <path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" />
                            <path d="M22 9v6" />
                          </svg>
                        </span>
                      )}
                      {e.level && <p className="t-eyebrow pt-1 text-right text-ink-2">{e.level}</p>}
                    </div>
                    <h4 className="mt-5 font-display text-[1.5rem] leading-tight">{e.organisation || e.title}</h4>
                    {e.organisation && <p className="mt-1 text-[0.9375rem] text-ink-2">{e.title}</p>}
                    {e.result && (
                      <p className="mt-auto pt-5">
                        <span className={e.result.endsWith("%") ? "font-display text-[2.25rem] italic leading-none text-accent-text" : "t-eyebrow text-accent-text"}>
                          {e.result}
                        </span>
                      </p>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          )}
        </Container>
      </Section>

      {/* 05 · Tools */}
      <Section labelledBy="tools">
        <Container>
          <SectionHead n="05" eyebrow="Tools of my work" title="The software behind the work" id="tools">
            <p className="t-lede mt-5 text-ink-2">{about.toolsNote}</p>
          </SectionHead>
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr_2fr] lg:gap-6">
            {about.tools.map((g, gi) => (
              <section key={g.group} aria-labelledby={`tools-${gi}`}>
                <h3 id={`tools-${gi}`} className="t-eyebrow border-b border-ink pb-3 text-ink">{g.group}</h3>
                <ul className={`mt-5 grid gap-3 ${g.items.length > 2 ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-2 lg:grid-cols-1"}`}>
                  {g.items.map((t, i) => (
                    <li key={t.name} className="flex items-center gap-3 rounded-card border border-line bg-surface p-3" data-reveal style={delay(i)}>
                      <span className="flex shrink-0 items-center gap-1">
                        {[t.logo, t.logo2].filter(Boolean).map((src) => (
                          // eslint-disable-next-line @next/next/no-img-element -- small static logo
                          <img loading="lazy" decoding="async" key={src} src={src && asset(src)} alt="" width={28} height={28} className="size-7 rounded-[0.4rem] object-contain" />
                        ))}
                      </span>
                      <span className="text-[0.9375rem] font-semibold leading-tight">{t.name}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </Container>
      </Section>

      {/* 06 · Beyond the work + What's next */}
      <Section tone="white" labelledBy="beyond">
        <Container className="grid gap-16 lg:grid-cols-2 lg:gap-12">
          <div>
            <SectionHead n="06" eyebrow="Beyond the work" title="Curious by nature" id="beyond" />
            <div className="-mt-4 grid gap-4 text-ink-2">
              {about.beyond.map((p, i) => (
                <p key={i} className={i === 0 ? "t-lede text-ink" : ""} data-reveal style={delay(i)}>{p}</p>
              ))}
            </div>
          </div>
          <div className="rounded-card border border-line bg-bg p-6 sm:p-10">
            <SectionHead n="07" eyebrow="What’s next?" title="Open to meaningful work" id="next" />
            <div className="-mt-4 grid gap-4 text-ink-2">
              {about.next.map((p, i) => (
                <p key={i} data-reveal style={delay(i)}>{p}</p>
              ))}
            </div>
            <p className="mt-8 font-display text-[1.625rem] italic leading-snug text-ink" data-reveal>{about.cta}</p>
            <ButtonLink href="/contact" className="mt-6 w-full sm:w-auto" icon={<span aria-hidden="true">→</span>}>
              Get in touch
            </ButtonLink>
          </div>
        </Container>
      </Section>
    </>
  );
}
