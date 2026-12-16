import Link from "next/link";
import type { Project } from "@/content/schema";
import { getDiscipline, categoryLabel } from "@/content/disciplines";
import { formatDate, getNextProject, projectHref, projectYear } from "@/lib/projects";
import { getGithubFacts } from "@/lib/github";
import { Container, Eyebrow, MetaItem, SampleBadge, StatusBadge, TagList } from "@/components/ui/Primitives";
import { EditText } from "@/components/ui/EditText";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { VideoPlayer } from "@/components/media/VideoPlayer";
import { EmbedFacade } from "@/components/media/EmbedFacade";
import { Gallery } from "@/components/media/Gallery";
import { VideoManagerProvider } from "@/hooks/VideoManager";
import { PreviewFrame } from "./PreviewFrame";
import { ProjectLinks } from "./ProjectLinks";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

/**
 * Reusable case-study template (Parts 07–10). One template, four layouts:
 * 1 Hero · 2 Lead media · 3 Overview + objective · 4 Approach + process · 5 Software/tools ·
 * 6 Final output · 7 Stills/gallery · 8 Credits · 9 Next project.
 * Empty optional fields are hidden, never shown as "N/A".
 */
export function CaseStudy({ project: p }: { project: Project }) {
  const d = getDiscipline(p.discipline)!;
  const next = getNextProject(p);
  const year = projectYear(p);

  return (
    <article>
      {/* 1 · HERO */}
      <header className="pb-10 pt-8 sm:pt-12 lg:pb-14">
        <Container>
          <Breadcrumbs
            items={[
              { name: "Work", href: "/work" },
              { name: d.title, href: `/work/${d.id}` },
              { name: p.title, href: projectHref(p) },
            ]}
          />
          <Eyebrow className="mt-10">
            {d.number} · {d.title} · {categoryLabel(p.discipline, p.category)}
            {year && <> · <EditText text={year} /></>}
          </Eyebrow>
          <h1 className="t-h1 mt-4 max-w-4xl">{p.title}</h1>
          <span className="gold-rule mt-6" aria-hidden="true" />
          <p className="t-lede mt-6 text-ink-2">
            <EditText text={p.summary} />
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {p.sample && <SampleBadge />}
            {p.personal && <span className="t-eyebrow rounded-control border border-line bg-surface px-2 py-1 text-ink-2">Personal project</span>}
            {p.status && <StatusBadge status={p.status} />}
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-6 sm:grid-cols-4">
            <MetaItem label="Role" value={p.role} />
            <MetaItem label="Date" value={p.date ? formatDate(p.date) : p.sample ? "[EDIT — exact date]" : undefined} />
            {p.discipline === "photography" && <MetaItem label="Location" value={p.location} />}
            {p.discipline === "photography" && <MetaItem label="Camera & lens" value={p.camera} />}
            {p.discipline === "photography" && <MetaItem label="Images" value={p.images?.length ? String(p.images.length) : undefined} />}
            {p.discipline === "visual-editing" && <MetaItem label="Software" value={p.software?.join(", ")} />}
          </dl>
        </Container>
      </header>

      {/* 2 · LEAD MEDIA */}
      <LeadMedia project={p} />

      {p.discipline === "engineering" ? <EngineeringBody project={p} /> : <StandardBody project={p} />}

      {/* 8 · CREDITS — only real credits */}
      {!!p.credits?.length && (
        <section aria-labelledby="credits" className="section bg-bg pt-0">
          <Container>
            <h2 id="credits" className="t-eyebrow text-ink-2">Credits</h2>
            <dl className="mt-6 grid gap-4 sm:grid-cols-3">
              {p.credits.map((c) => (
                <div key={c.name + c.role}>
                  <dt className="text-[0.8125rem] text-ink-2">{c.role}</dt>
                  <dd className="font-semibold">{c.name}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>
      )}

      {/* 9 · NEXT PROJECT */}
      {next && (
        <nav aria-label="Next project" className="border-t border-line bg-bg-alt">
          <Container>
            <Link href={projectHref(next)} className="group grid items-center gap-6 py-14 sm:grid-cols-[1fr_auto] lg:py-20">
              <div>
                <p className="t-eyebrow text-accent-text">Next project · {d.title}</p>
                <p className="t-h2 mt-3">
                  <span className="link-draw">{next.title}</span> <span aria-hidden="true">→</span>
                </p>
              </div>
              <div className="relative hidden w-48 overflow-hidden bg-bg sm:block" style={{ aspectRatio: "3 / 2" }}>
                <ResponsiveImage media={next.cover} sizes="192px" fill decorative className="transition-transform duration-[450ms] group-hover:scale-[1.03]" />
              </div>
            </Link>
          </Container>
        </nav>
      )}
    </article>
  );
}

function LeadMedia({ project: p }: { project: Project }) {
  if (p.discipline === "coding") {
    return (
      <section aria-label="Live preview" className="pb-6">
        <Container>
          {p.preview ? (
            <PreviewFrame preview={p.preview} demo={p.links?.find((l) => l.kind === "demo" && l.href)} title={p.title} />
          ) : (
            <div className="relative overflow-hidden bg-bg-alt" style={{ aspectRatio: "16 / 10" }}>
              <ResponsiveImage media={p.cover} sizes="(min-width:1280px) 1280px, 100vw" fill preload />
            </div>
          )}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <ProjectLinks links={p.links} />
            <GithubFacts repo={p.repo} />
          </div>
        </Container>
      </section>
    );
  }
  if (p.video) {
    const isTall = p.video.aspect === "9:16";
    return (
      <section aria-label="Video" className="pb-6">
        <Container className={isTall ? "max-w-[30rem]" : ""}>
          {p.video.src ? (
            <VideoManagerProvider>
              <VideoPlayer video={p.video} title={p.title} mode="auto" variant="featured" posterSizes={isTall ? "480px" : "(min-width:1280px) 1280px, 100vw"} eagerPoster />
            </VideoManagerProvider>
          ) : (
            <EmbedFacade video={p.video} title={p.title} sizes="(min-width:1280px) 1280px, 100vw" />
          )}
          <p className="t-caption mt-3">Keyboard: Space or K play/pause · M mute · F fullscreen · ←/→ seek on the scrubber.</p>
        </Container>
      </section>
    );
  }
  const lead = p.discipline === "photography" ? p.images?.[0] ?? p.cover : p.cover;
  return (
    <section aria-label="Lead image" className="pb-6">
      <Container>
        <figure>
          <div className="overflow-hidden bg-bg-alt">
            <ResponsiveImage media={lead} sizes="(min-width:1280px) 1280px, 100vw" preload quality={82} />
          </div>
          {lead.caption && (
            <figcaption className="t-caption mt-3">
              <EditText text={lead.caption} />
            </figcaption>
          )}
        </figure>
      </Container>
    </section>
  );
}

function TextBlock({ title, text, id }: { title: string; text?: string; id?: string }) {
  if (!text) return null;
  return (
    <div id={id}>
      <h2 className="t-eyebrow text-accent-text">{title}</h2>
      <p className="mt-4 text-[1.0625rem] leading-relaxed">
        <EditText text={text} />
      </p>
    </div>
  );
}

function Steps({ steps }: { steps?: string[] }) {
  if (!steps?.length) return null;
  return (
    <ol className="mt-6 grid gap-4 sm:grid-cols-2">
      {steps.map((s, i) => (
        <li key={i} className="flex gap-4 rounded-card border border-line bg-surface p-5">
          <span aria-hidden="true" className="font-display text-3xl italic leading-none text-accent-text">{String(i + 1).padStart(2, "0")}</span>
          <span className="pt-1"><EditText text={s} /></span>
        </li>
      ))}
    </ol>
  );
}

function StandardBody({ project: p }: { project: Project }) {
  const cs = p.caseStudy ?? {};
  const approach = cs.creativeApproach ?? cs.designApproach;
  const tools = p.discipline === "coding" ? p.stack : p.software;
  const stills = p.images;
  return (
    <>
      {/* 3 · OVERVIEW + OBJECTIVE */}
      {(cs.overview || cs.objective || cs.problem) && (
        <section aria-label="Overview" className="section bg-bg">
          <Container className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <TextBlock title="Overview" text={cs.overview} />
            <div className="grid gap-10">
              <TextBlock title="Problem" text={cs.problem} />
              <TextBlock title="Objective" text={cs.objective} />
            </div>
          </Container>
        </section>
      )}

      {/* 4 · APPROACH + PROCESS */}
      {(approach || cs.process?.length) && (
        <section aria-labelledby="approach" className="section bg-surface">
          <Container>
            <h2 id="approach" className="t-h2">{p.discipline === "visual-editing" ? "Approach & editing process" : "Approach & process"}</h2>
            <span className="gold-rule mt-5" aria-hidden="true" />
            {approach && (
              <p className="t-body mt-8 text-[1.0625rem]">
                <EditText text={approach} />
              </p>
            )}
            <Steps steps={cs.process} />
          </Container>
        </section>
      )}

      {/* 5 · SOFTWARE / TOOLS  ·  6 · FINAL OUTPUT */}
      {(tools?.length || cs.technologies?.length || cs.output?.length || cs.challenges?.length || cs.result) && (
        <section aria-label="Tools and output" className="section bg-bg">
          <Container className="grid gap-12 lg:grid-cols-2">
            {(tools?.length || cs.technologies?.length) && (
              <div>
                <h2 className="t-eyebrow text-accent-text">{p.discipline === "coding" ? "Technologies / stack" : "Software & tools"}</h2>
                <div className="mt-5">
                  <TagList items={[...(tools ?? []), ...(cs.technologies ?? []).filter((t) => !tools?.includes(t))]} label="Tools" />
                </div>
              </div>
            )}
            {!!cs.output?.length && (
              <div>
                <h2 className="t-eyebrow text-accent-text">Final output</h2>
                <dl className="mt-5 grid grid-cols-3 gap-6">
                  {cs.output.map((o) => (
                    <MetaItem key={o.label} label={o.label} value={o.value} />
                  ))}
                </dl>
              </div>
            )}
            {!!cs.challenges?.length && (
              <div className="lg:col-span-2">
                <h2 className="t-eyebrow text-accent-text">Challenges & solutions</h2>
                <ul className="mt-5 grid gap-4 md:grid-cols-2">
                  {cs.challenges.map((c, i) => (
                    <li key={i} className="rounded-card border border-line bg-surface p-5">
                      <p className="font-semibold"><EditText text={c.challenge} /></p>
                      <p className="mt-2 text-ink-2"><EditText text={c.solution} /></p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {cs.result && (
              <div className="lg:col-span-2">
                <TextBlock title="Result" text={cs.result} />
              </div>
            )}
          </Container>
        </section>
      )}

      {/* 7 · STILLS / GALLERY */}
      {!!stills?.length && (
        <section aria-labelledby="gallery" className="section bg-surface">
          <Container>
            <h2 id="gallery" className="t-h2">{p.discipline === "photography" ? "The series" : "Stills"}</h2>
            <span className="gold-rule mb-10 mt-5" aria-hidden="true" />
            <Gallery images={stills} title={p.title} syncHash={p.discipline === "photography"} />
          </Container>
        </section>
      )}
    </>
  );
}

const ENG_SECTIONS = [
  ["overview", "Overview"],
  ["problem", "Problem"],
  ["objective", "Objective"],
  ["designApproach", "Design approach"],
  ["components", "Components"],
  ["technologies", "Technologies"],
  ["process", "Process"],
  ["challenges", "Challenges"],
  ["result", "Result"],
  ["documentation", "Documentation"],
] as const;

function EngineeringBody({ project: p }: { project: Project }) {
  const cs = p.caseStudy ?? {};
  const has = (k: (typeof ENG_SECTIONS)[number][0]) => {
    if (k === "documentation") return !!p.links?.length;
    const v = cs[k as keyof typeof cs];
    return Array.isArray(v) ? v.length > 0 : !!v;
  };
  const sections = ENG_SECTIONS.filter(([k]) => has(k));
  return (
    <section aria-label="Technical case study" className="section bg-bg">
      <Container className="grid gap-12 lg:grid-cols-[14rem_1fr] lg:gap-16">
        {/* Sticky section list mirrors the required structure */}
        <nav aria-label="Sections" className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
          <ol className="flex flex-wrap gap-x-5 gap-y-1 lg:flex-col">
            {sections.map(([k, label], i) => (
              <li key={k}>
                <a href={`#${k}`} className="group inline-flex min-h-11 items-center gap-3 text-[0.9375rem] text-ink-2 hover:text-ink">
                  <span aria-hidden="true" className="font-display italic text-accent-text">{String(i + 1).padStart(2, "0")}</span>
                  <span className="link-draw">{label}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="grid min-w-0 gap-14">
          {sections.map(([k, label], i) => (
            <div key={k} id={k} className="scroll-mt-28">
              <h2 className="flex items-baseline gap-4">
                <span aria-hidden="true" className="font-display text-3xl italic text-accent-text">{String(i + 1).padStart(2, "0")}</span>
                <span className="t-h3">{label}</span>
              </h2>
              <div className="mt-5">
                <EngSection k={k} project={p} />
              </div>
            </div>
          ))}
          {!!cs.figures?.length && (
            <div className="grid gap-8 md:grid-cols-2">
              {[...(p.images ?? []), ...cs.figures].map((f) => (
                <figure key={f.src}>
                  <div className="overflow-hidden border border-line bg-surface">
                    <ResponsiveImage media={f} sizes="(min-width:1024px) 40vw, 100vw" />
                  </div>
                  <figcaption className="t-caption mt-2">{f.caption ? <EditText text={f.caption} /> : null}</figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

function EngSection({ k, project: p }: { k: (typeof ENG_SECTIONS)[number][0]; project: Project }) {
  const cs = p.caseStudy ?? {};
  switch (k) {
    case "components":
      return (
        <ul className="divide-y divide-line rounded-card border border-line bg-surface">
          {cs.components!.map((c, i) => (
            <li key={i} className="flex gap-4 px-5 py-3">
              <span className="w-8 tabular-nums text-ink-2">{String(i + 1).padStart(2, "0")}</span>
              <EditText text={c} />
            </li>
          ))}
        </ul>
      );
    case "technologies":
      return <TagList items={cs.technologies} label="Technologies" />;
    case "process":
      return <Steps steps={cs.process} />;
    case "challenges":
      return (
        <ul className="grid gap-4">
          {cs.challenges!.map((c, i) => (
            <li key={i} className="rounded-card border border-line bg-surface p-5">
              <p className="font-semibold"><EditText text={c.challenge} /></p>
              <p className="mt-2 text-ink-2"><EditText text={c.solution} /></p>
            </li>
          ))}
        </ul>
      );
    case "documentation":
      return (
        <ul className="flex flex-wrap gap-3">
          {p.links!.map((l) =>
            l.href ? (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-control border border-line bg-surface px-4 font-semibold hover:border-taupe">
                  {l.label} <span aria-hidden="true">↗</span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ) : (
              <li key={l.label}>
                <span aria-disabled="true" className="inline-flex min-h-11 items-center gap-2 rounded-control border border-dashed border-taupe px-4 text-ink-2">
                  {l.label} <span className="edit-mark">[EDIT]</span>
                </span>
              </li>
            ),
          )}
        </ul>
      );
    default: {
      const text = cs[k as "overview" | "problem" | "objective" | "designApproach" | "result"];
      return (
        <p className="t-body text-[1.0625rem]">
          <EditText text={text ?? ""} />
        </p>
      );
    }
  }
}

function GithubFacts({ repo }: { repo?: string }) {
  const facts = getGithubFacts(repo);
  if (!facts) return null;
  return (
    <dl className="flex flex-wrap gap-6 text-[0.8125rem] text-ink-2">
      {facts.language && (
        <div className="flex gap-2"><dt>Language</dt><dd className="font-semibold text-ink">{facts.language}</dd></div>
      )}
      {facts.pushedAt && (
        <div className="flex gap-2"><dt>Last updated</dt><dd className="font-semibold text-ink">{formatDate(facts.pushedAt.slice(0, 10))}</dd></div>
      )}
      {typeof facts.stars === "number" && (
        <div className="flex gap-2"><dt>Stars</dt><dd className="font-semibold text-ink">{facts.stars}</dd></div>
      )}
    </dl>
  );
}
