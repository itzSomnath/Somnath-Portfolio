import Link from "next/link";
import { site } from "@/content/site";
import { disciplines } from "@/content/disciplines";
import { siteMedia } from "@/content/site-media";
import { ArtDirectedImage } from "@/components/media/ArtDirectedImage";
import { ButtonLink } from "@/components/ui/Button";
import { DownloadCv } from "@/components/cv/DownloadCv";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { EditText } from "@/components/ui/EditText";
import { Parallax } from "@/components/ui/Parallax";

/**
 * Hero (Part 06): split editorial composition — typography left, the portrait right,
 * contained in the grid (balanced on wide screens) with a thin gold frame 12px behind
 * and a caption line. Fills the first screen on laptops and desktops.
 * Mobile: 3:4 crop above the headline, primary actions in the lower half.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative -mt-[var(--header-h)] overflow-x-clip pt-[var(--header-h)]">
      <div className="container-site grid items-center gap-10 pb-16 pt-6 lg:min-h-[calc(100svh-var(--header-h))] lg:grid-cols-12 lg:gap-8 lg:py-16">
        {/* Portrait — first on mobile, right on desktop */}
        <figure className="relative order-first mx-auto w-full max-w-[34rem] lg:order-last lg:col-span-5 lg:col-start-8 lg:max-w-none">
          <Parallax className="relative">
            <span aria-hidden="true" className="absolute -left-3 -top-3 bottom-3 right-3 border border-accent lg:-left-3" />
            <div className="relative aspect-[3/4] overflow-hidden bg-ink shadow-[0_30px_60px_-30px_rgba(48,47,43,0.55)] lg:aspect-[4/5]">
              <ArtDirectedImage
                desktop={siteMedia.hero}
                mobile={siteMedia.heroMobile}
                desktopSizes="(min-width:1440px) 640px, 45vw"
                mobileSizes="(min-width:640px) 80vw, 100vw"
                preload
              />
            </div>
          </Parallax>
          <figcaption className="mt-5 flex items-center gap-3 text-[0.8125rem] text-ink-2">
            <span aria-hidden="true" className="h-px w-6 bg-accent" />
            <span>
              <span className="font-semibold text-ink">{site.name}</span> · {site.location}
            </span>
          </figcaption>
        </figure>

        <div className="relative z-10 lg:col-span-7">
          <p className="t-eyebrow text-accent-text">
            <span className="sm:hidden">{site.roles.slice(0, 2).join(" · ")}</span>
            <span className="hidden sm:inline">{site.roles.join(" · ")}</span>
          </p>
          <h1 id="hero-title" className="t-hero mt-5 lg:text-[clamp(3.5rem,1rem+5vw,6rem)]">
            {site.headline.line1}
            <br />
            <em className="font-medium">{site.headline.line2}</em>
          </h1>
          <p className="t-lede mt-7 text-ink-2">
            {site.intro} <EditText text="[EDIT]" />
          </p>

          <ol className="mt-8 grid grid-cols-2 gap-x-6 gap-y-1 border-t border-line pt-5 sm:grid-cols-3">
            {disciplines.map((d) => (
              <li key={d.id}>
                <Link href={`#discipline-${d.id}`} className="group flex min-h-12 items-baseline gap-2 py-1">
                  <span aria-hidden="true" className="font-display text-xl italic text-accent-text">{d.number}</span>
                  <span className="text-[0.875rem] font-semibold leading-snug"><span className="link-draw">{d.title}</span></span>
                </Link>
              </li>
            ))}
          </ol>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink href="/work" variant="primary" className="w-full sm:w-auto">
              Explore portfolio
            </ButtonLink>
            <DownloadCv variant="secondary" className="w-full sm:w-auto" />
          </div>
          <SocialLinks className="mt-6" />
          {site.availability && (
            <p className="mt-4 flex items-center gap-2 text-[0.8125rem] text-ink-2">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-success" />
              <EditText text={site.availability} />
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
