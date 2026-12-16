import Link from "next/link";
import { getProjects, projectHref } from "@/lib/projects";
import { getDiscipline } from "@/content/disciplines";
import { Container, Eyebrow } from "@/components/ui/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { VideoPlayer } from "@/components/media/VideoPlayer";
import { VideoManagerProvider } from "@/hooks/VideoManager";
import { EditText } from "@/components/ui/EditText";

/**
 * Selected work (Part 06, 3 of 3): mixed formats on purpose — one wide cinematic
 * piece (plays muted when visible), two tall reels (start on hover/tap only, so one
 * stream at a time), two photographs at different crops, a visibly technical
 * engineering card and a coding row.
 */
export function SelectedWork() {
  const all = getProjects();
  const cinematic = all.find((p) => p.discipline === "visual-editing" && p.video?.aspect === "16:9" && p.video.src && p.featured);
  const reels = all.filter((p) => p.discipline === "visual-editing" && p.video?.aspect === "9:16" && p.video.src).slice(0, 2);
  const photos = all.filter((p) => p.discipline === "photography" && p.featured).slice(0, 2);
  const eng = all.find((p) => p.discipline === "engineering" && p.featured);
  const code = all.find((p) => p.discipline === "coding" && p.featured && p.sample) ?? all.find((p) => p.discipline === "coding");

  const meta = (discipline: Parameters<typeof getDiscipline>[0], year?: string) => {
    const d = getDiscipline(discipline)!;
    return `${d.number} · ${d.title}${year ? ` · ${year}` : ""}`;
  };

  return (
    <section aria-labelledby="selected-title" className="section bg-bg">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-accent" /> Selected work
            </Eyebrow>
            <h2 id="selected-title" className="t-h1 mt-5">Selected work</h2>
          </div>
          <ButtonLink href="/work" variant="text" icon={<span aria-hidden="true">→</span>}>
            All work
          </ButtonLink>
        </div>

        <VideoManagerProvider>
          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            {cinematic?.video && (
              <article className="lg:col-span-8" data-reveal>
                <VideoPlayer video={cinematic.video} title={cinematic.title} mode="auto" posterSizes="(min-width:1024px) 840px, 100vw" />
                <Link href={projectHref(cinematic)} className="group mt-4 block">
                  <p className="t-eyebrow text-accent-text">{meta("visual-editing")} {cinematic.sample && <span className="text-ink-2">· Sample Project</span>}</p>
                  <h3 className="t-h3 mt-2"><span className="link-draw">{cinematic.title}</span></h3>
                </Link>
              </article>
            )}
            <div className="grid grid-cols-2 gap-6 lg:col-span-4">
              {reels.map((r, i) => (
                <article key={r.slug} data-reveal style={{ "--reveal-delay": `${(i + 1) * 80}ms` } as React.CSSProperties}>
                  <VideoPlayer video={r.video!} title={r.title} mode="hover" variant="reel" posterSizes="(min-width:1024px) 200px, 50vw" />
                  <Link href={projectHref(r)} className="group mt-3 block">
                    <p className="t-eyebrow text-ink-2">Reel</p>
                    <h3 className="mt-1 text-[0.9375rem] font-semibold"><span className="link-draw">{r.title}</span></h3>
                  </Link>
                </article>
              ))}
            </div>

            {photos[0] && (
              <Link href={projectHref(photos[0])} className="group lg:col-span-7" data-reveal>
                <div className="relative aspect-[3/2] overflow-hidden bg-bg-alt">
                  <ResponsiveImage media={photos[0].cover.w / photos[0].cover.h > 2 ? photos[0].images?.[0] ?? photos[0].cover : photos[0].cover} sizes="(min-width:1024px) 730px, 100vw" fill decorative className="transition-transform duration-[450ms] group-hover:scale-[1.03]" />
                </div>
                <p className="t-eyebrow mt-4 text-accent-text">{meta("photography")}</p>
                <h3 className="t-h3 mt-2"><span className="link-draw">{photos[0].title}</span></h3>
              </Link>
            )}
            {photos[1] && (
              <Link href={projectHref(photos[1])} className="group lg:col-span-5" data-reveal style={{ "--reveal-delay": "80ms" } as React.CSSProperties}>
                <div className="relative aspect-[4/5] overflow-hidden bg-bg-alt">
                  <ResponsiveImage media={photos[1].images?.[0] ?? photos[1].cover} sizes="(min-width:1024px) 520px, 100vw" fill decorative className="transition-transform duration-[450ms] group-hover:scale-[1.03]" />
                </div>
                <p className="t-eyebrow mt-4 text-accent-text">{meta("photography")}</p>
                <h3 className="t-h3 mt-2"><span className="link-draw">{photos[1].title}</span></h3>
              </Link>
            )}

            {eng && (
              <Link href={projectHref(eng)} className="group rounded-card border border-line bg-surface p-6 transition-colors hover:border-taupe sm:p-8 lg:col-span-7" data-reveal>
                <p className="t-eyebrow text-accent-text">{meta("engineering")}</p>
                <h3 className="t-h3 mt-2"><span className="link-draw">{eng.title}</span></h3>
                <dl className="mt-6 divide-y divide-line border-y border-line">
                  {(
                    [
                      ["Problem", eng.caseStudy?.problem],
                      ["Approach", eng.caseStudy?.designApproach],
                      ["Components", eng.caseStudy?.components?.join(", ")],
                      ["Result", eng.caseStudy?.result],
                    ] as const
                  )
                    .filter(([, v]) => v)
                    .map(([k, v]) => (
                      <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-4 py-3 text-[0.875rem]">
                        <dt className="t-eyebrow pt-0.5 text-ink-2">{k}</dt>
                        <dd className="line-clamp-2"><EditText text={v!} /></dd>
                      </div>
                    ))}
                </dl>
              </Link>
            )}
            {code && (
              <Link href={projectHref(code)} className="group flex flex-col justify-between rounded-card border border-line bg-surface p-6 transition-colors hover:border-taupe sm:p-8 lg:col-span-5" data-reveal style={{ "--reveal-delay": "80ms" } as React.CSSProperties}>
                <div className="relative aspect-[16/10] overflow-hidden border border-line bg-bg-alt">
                  <ResponsiveImage media={code.cover} sizes="(min-width:1024px) 460px, 100vw" fill decorative />
                </div>
                <p className="mt-5 flex items-center justify-between gap-4 font-semibold">
                  <span>
                    <span className="t-eyebrow mr-2 text-accent-text">04 · Coding</span>
                    <span className="link-draw">{code.title}</span>
                  </span>
                  <span aria-hidden="true">→</span>
                </p>
              </Link>
            )}
          </div>
        </VideoManagerProvider>
      </Container>
    </section>
  );
}
