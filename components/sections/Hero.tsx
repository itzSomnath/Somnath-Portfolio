import Link from "next/link";
import type { CSSProperties } from "react";
import { site } from "@/content/site";
import { disciplines } from "@/content/disciplines";
import { siteMedia } from "@/content/site-media";
import { ArtDirectedImage } from "@/components/media/ArtDirectedImage";
import { ButtonLink } from "@/components/ui/Button";
import { DownloadCv } from "@/components/cv/DownloadCv";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { EditText } from "@/components/ui/EditText";
import { Parallax } from "@/components/ui/Parallax";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/** Words for the ribbon — only confirmed facts (disciplines, study, stack used for this site). */
const RIBBON = [
  "Coding Projects",
  "B.Tech Engineering",
  "Video Editing",
  "Photography",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Durgapur, West Bengal",
];

/**
 * Hero (Part 06): split editorial composition — typography left, the portrait right in a
 * thin gold frame, over a faint engineering grid; an animated ribbon closes the first screen.
 * First visit in a session: a cream curtain spells SOMNATH, lifts, and the hero builds in
 * (CSS only; skipped for reduced motion). Mobile: 3:4 portrait above the headline.
 */
export function Hero() {
  return (
    <>
      <div className="intro" aria-hidden="true">
        <div className="text-center">
          <p className="intro-word t-wordmark justify-center text-[clamp(2.25rem,1.5rem+3vw,3.75rem)] text-ink">
            {site.wordmark.split("").map((ch, i) => (
              <span key={i} style={{ "--i": i } as CSSProperties}>
                {ch}
              </span>
            ))}
          </p>
          <span className="intro-rule" />
          <p className="intro-sub t-eyebrow mt-4 text-ink-2">{site.descriptor}</p>
        </div>
      </div>

      <section aria-labelledby="hero-title" className="relative -mt-[var(--header-h)] flex flex-col overflow-x-clip pt-[var(--header-h)] lg:min-h-svh">
        <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />

        <div className="container-site relative grid w-full flex-1 items-center gap-10 pb-12 pt-6 lg:grid-cols-12 lg:gap-8 lg:py-10">
          {/* Portrait — first on mobile, right on desktop */}
          <figure className="relative order-first mx-auto w-full max-w-[34rem] lg:order-last lg:col-span-5 lg:col-start-8 lg:mr-0 lg:max-w-[min(100%,calc((100svh-var(--header-h)-15rem)*0.8))]">
            <Parallax className="relative">
              <span aria-hidden="true" className="hero-frame-in absolute -left-3 -top-3 bottom-3 right-3 border border-accent" />
              <div className="hero-photo-in relative aspect-[3/4] overflow-hidden bg-ink shadow-[0_30px_60px_-30px_rgba(48,47,43,0.55)] lg:aspect-[4/5]">
                <ArtDirectedImage
                  desktop={siteMedia.hero}
                  mobile={siteMedia.heroMobile}
                  desktopSizes="(min-width:1440px) 640px, 45vw"
                  mobileSizes="(min-width:640px) 80vw, 100vw"
                  preload
                />
              </div>
            </Parallax>
            <figcaption className="hero-in mt-5 flex items-center gap-3 text-[0.8125rem] text-ink-2" style={d(700)}>
              <span aria-hidden="true" className="h-px w-6 bg-accent" />
              <span>
                <span className="font-semibold text-ink">{site.name}</span> · {site.location}
              </span>
            </figcaption>
          </figure>

          <div className="relative z-10 lg:col-span-7">
            <p className="hero-in t-eyebrow text-accent-text" style={d(0)}>
              <span className="sm:hidden">{site.roles.slice(0, 2).join(" · ")}</span>
              <span className="hidden sm:inline">{site.roles.join(" · ")}</span>
            </p>
            <h1 id="hero-title" className="t-hero mt-5 lg:text-[clamp(3.5rem,1rem+5vw,6rem)]">
              <span className="hero-in block" style={d(80)}>{site.headline.line1}</span>{" "}
              <em className="hero-in block font-medium" style={d(180)}>{site.headline.line2}</em>
            </h1>
            <p className="hero-in t-lede mt-7 text-ink-2" style={d(300)}>
              {site.intro} <EditText text="[EDIT]" />
            </p>

            <ol className="hero-in mt-8 grid grid-cols-1 gap-x-6 gap-y-1 border-t border-line pt-5 min-[420px]:grid-cols-3" style={d(400)}>
              {disciplines.map((dd) => (
                <li key={dd.id}>
                  <Link href={`#discipline-${dd.id}`} className="group flex min-h-12 items-baseline gap-2 py-1">
                    <span aria-hidden="true" className="font-display text-xl italic text-accent-text">{dd.number}</span>
                    <span className="text-[0.875rem] font-semibold leading-snug"><span className="link-draw">{dd.title}</span></span>
                  </Link>
                </li>
              ))}
            </ol>

            <div className="hero-in mt-9 flex flex-col gap-3 sm:flex-row sm:items-center" style={d(500)}>
              <ButtonLink href="/work" variant="primary" className="w-full sm:w-auto">
                Explore portfolio
              </ButtonLink>
              <DownloadCv variant="secondary" className="w-full sm:w-auto" />
            </div>
            <div className="hero-in mt-6 flex flex-wrap items-center gap-x-6 gap-y-2" style={d(600)}>
              <SocialLinks />
              {site.availability && (
                <p className="flex items-center gap-2 text-[0.8125rem] text-ink-2">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-success" />
                  <EditText text={site.availability} />
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Ribbon — decorative restatement of the disciplines; pauses on hover, static for reduced motion */}
        <div aria-hidden="true" className="hero-in ribbon relative overflow-hidden border-y border-line bg-surface/70 py-4" style={d(750)}>
          <div className="ribbon-track">
            {[0, 1].map((copy) => (
              <ul key={copy} className="flex shrink-0 items-center">
                {RIBBON.map((w) => (
                  <li key={w} className="flex items-center whitespace-nowrap px-6 font-display text-[1.375rem] italic text-ink-2 lg:text-[1.625rem]">
                    {w}
                    <span className="decor-num ml-12 text-[0.75rem] not-italic text-accent">✦</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
