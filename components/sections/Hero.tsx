import Link from "@/components/ui/Link";
import type { CSSProperties } from "react";
import { site } from "@/content/site";
import { disciplines } from "@/content/disciplines";
import { siteMedia } from "@/content/site-media";
import { ArtDirectedImage } from "@/components/media/ArtDirectedImage";
import { ButtonLink } from "@/components/ui/Button";
import { DownloadCv } from "@/components/cv/DownloadCv";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { EditText } from "@/components/ui/EditText";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * Hero (Part 06): one dark panel, inset from the page edges. The portrait's own black
 * background dissolves into the panel (left and bottom fade on desktop, bottom fade on
 * mobile) — a global mask only, the photo itself is not altered. Typography sits left.
 * First visit in a session: a cream curtain spells SOMNATH, lifts, and the hero builds in
 * (CSS only; skipped for reduced motion). Mobile/tablet: portrait above the headline, the text
 * tucks just into the photo's faded bottom edge, below the hands (never over the shirt). The side-by-side layout needs a wide AND landscape
 * screen (`hero-wide`), so an upright iPad Pro (1024×1366) also gets the stacked layout.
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

      <section aria-labelledby="hero-title" className="relative -mt-[var(--header-h)] px-2 pb-2 pt-[var(--header-h)] sm:px-3 sm:pb-3">
        <div className="hero-dark relative isolate rounded-[1.25rem] hero-wide:flex hero-wide:min-h-[calc(100svh-var(--header-h)-0.75rem)] hero-wide:items-center">
          {/* Portrait — top on mobile, right side on desktop, fading into the panel */}
          <figure className="hero-photo-in relative aspect-[4/5] w-full overflow-hidden rounded-t-[1.25rem] sm:aspect-[5/4] hero-wide:rounded-l-none hero-wide:rounded-r-[1.25rem] hero-wide:absolute hero-wide:inset-y-0 hero-wide:right-0 hero-wide:aspect-auto hero-wide:w-[min(60%,calc(100svh-var(--header-h)))]">
            <div className="hero-blend absolute inset-0">
              <ArtDirectedImage
                desktop={siteMedia.hero}
                mobile={siteMedia.heroMobile}
                desktopSizes="(min-width:1440px) 820px, 58vw"
                mobileSizes="100vw"
                preload
              />
            </div>
            <figcaption className="hero-in absolute bottom-5 right-5 z-10 hidden items-center gap-3 text-[0.8125rem] text-ink-2 hero-wide:flex" style={d(700)}>
              <span aria-hidden="true" className="h-px w-6 bg-accent" />
              <span>
                <span className="font-semibold text-ink">{site.name}</span> · {site.location}
              </span>
            </figcaption>
          </figure>

          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[1.25rem]">
            <div className="hero-grid absolute inset-0" />
          </div>

          <div className="relative z-10 -mt-16 px-5 pb-10 sm:-mt-4 sm:px-10 sm:pb-14 hero-wide:mt-0 hero-wide:w-[56%] hero-wide:py-20 hero-wide:pl-[max(3rem,calc((100vw-var(--max-width))/2-0.75rem))] hero-wide:pr-0">
            <p className="hero-in t-eyebrow text-accent-text" style={d(0)}>
              <span className="sm:hidden">{site.roles.slice(0, 2).join(" · ")}</span>
              <span className="hidden sm:inline">{site.roles.join(" · ")}</span>
            </p>
            <h1 id="hero-title" className="t-hero mt-5 text-ink hero-wide:text-[clamp(3.75rem,1rem+5vw,6.5rem)]">
              <span className="hero-in block" style={d(80)}>{site.headline.line1}</span>{" "}
              <em className="hero-in block font-medium text-accent-text" style={d(180)}>{site.headline.line2}</em>
            </h1>
            <p className="hero-in t-lede mt-7 max-w-[36rem] text-ink-2" style={d(300)}>
              {/* The opening line ("Curious by nature, creative by passion.") is set a shade brighter. */}
              {(() => {
                const cut = site.intro.indexOf(". ") + 1;
                return cut > 0 ? (
                  <>
                    <span className="text-ink">{site.intro.slice(0, cut)}</span>
                    {site.intro.slice(cut)}
                  </>
                ) : (
                  site.intro
                );
              })()}
            </p>

            <ol className="hero-in mt-8 grid max-w-[40rem] grid-cols-1 gap-x-6 gap-y-1 border-t border-line pt-5 min-[420px]:grid-cols-2 sm:grid-cols-4" style={d(400)}>
              {disciplines.map((dd) => (
                <li key={dd.id}>
                  <Link href={`#discipline-${dd.id}`} className="group flex min-h-12 items-baseline gap-2 py-1 text-ink">
                    <span aria-hidden="true" className="font-display text-xl italic text-accent-text">{dd.number}</span>
                    <span className="text-[0.875rem] font-semibold leading-snug"><span className="link-draw">{dd.title}</span></span>
                  </Link>
                </li>
              ))}
            </ol>

            <div className="hero-in relative z-20 mt-9 flex flex-col gap-3 sm:flex-row sm:items-center" style={d(500)}>
              <ButtonLink href="/work" variant="primary" className="hero-cta-primary w-full sm:w-auto">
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
      </section>
    </>
  );
}
