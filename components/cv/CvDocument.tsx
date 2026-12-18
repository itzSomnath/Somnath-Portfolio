import { stripEditText } from "@/lib/edit";
import { cv, type CvVariant } from "@/content/cv";
import { getProjects } from "@/lib/projects";
import { getDiscipline } from "@/content/disciplines";
import { formatDate } from "@/lib/projects";
import { site } from "@/content/site";

/** CV text: "[EDIT]" markers are never printed (they stay in content/cv.ts for check:content). */
function T({ text }: { text: string }) {
  return <>{stripEditText(text)}</>;
}

/**
 * The CV (Part 13) — A4, print-ready, selectable text. Two targeted versions from one
 * data file: each leads with its own discipline; both are identical in fact.
 * Sample projects are NEVER listed in the CV; only featured projects (max 6) are.
 */
/**
 * `embedded`: shown inside the /resume page, so heading levels shift down by two
 * (the page keeps a single h1 and a logical outline). Print/PDF uses h1–h3.
 */
export function CvDocument({ variant, embedded = false }: { variant: CvVariant; embedded?: boolean }) {
  const H1 = embedded ? "h3" : "h1";
  const H2 = embedded ? "h4" : "h2";
  const H3 = embedded ? "h5" : "h3";
  const v = cv.variants[variant];
  // Featured projects only (max 6), so the CV stays one page; the full list lives on the site.
  const projects = getProjects()
    .filter((p) => !p.sample && p.featured && (v.projectDisciplines as readonly string[]).includes(p.discipline))
    .slice(0, 6);
  const roles = cv.timeline.filter((t) => t.kind === "role");
  const education = cv.timeline.filter((t) => t.kind === "education");
  const achievements = cv.timeline.filter((t) => t.kind === "achievement");
  const skillGroups = v.skillGroups.map((g) => cv.skills.find((s) => s.group === g)!).filter(Boolean);

  return (
    <article className="cv-page" aria-label={`${v.label} of ${site.name}`}>
      <header style={{ display: "flex", justifyContent: "space-between", gap: "8mm", alignItems: "flex-start" }}>
        <div>
          <H1 className="cv-h1">{site.wordmark}</H1>
          <p style={{ margin: "2mm 0 0", fontSize: "7.5pt", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "#73644d" }}>{v.roleLine}</p>
          <p className="cv-muted" style={{ margin: "3mm 0 0" }}>
            {[cv.fullName !== site.wordmark && cv.fullName !== site.name ? cv.fullName : "", cv.location, cv.contactLine].filter(Boolean).join(" · ")}
          </p>
        </div>
        {cv.passportPhoto ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="cv-photo" src={cv.passportPhoto.src} alt={cv.passportPhoto.alt} />
        ) : null}
      </header>

      <section>
        <H2 className="cv-h2">Profile</H2>
        <p style={{ margin: 0 }}><T text={v.profile} /></p>
      </section>

      <section>
        <H2 className="cv-h2">Experience</H2>
        {roles.map((r) => (
          <div key={r.id} className="cv-item">
            <div style={{ display: "flex", justifyContent: "space-between", gap: "4mm" }}>
              <H3 className="cv-h3">{r.title} — {r.organisation}</H3>
              <span className="cv-muted" style={{ whiteSpace: "nowrap" }}>
                {[r.start, r.end].filter(Boolean).join(" – ")}
              </span>
            </div>
            {r.location && <p className="cv-muted" style={{ margin: 0 }}>{r.location}</p>}
            {r.bullets && (
              <ul>{r.bullets.map((b, i) => <li key={i}><T text={b} /></li>)}</ul>
            )}
          </div>
        ))}
      </section>

      {projects.length ? (
      <section>
        <H2 className="cv-h2">{v.projectsHeading}</H2>
        {projects.map((p) => (
            <div key={p.slug} className="cv-item">
              <H3 className="cv-h3">
                {p.title}
                {v.projectDisciplines.length > 1 || p.date ? (
                  <span className="cv-muted" style={{ fontWeight: 500 }}>
                    {v.projectDisciplines.length > 1 ? ` · ${getDiscipline(p.discipline)?.title}` : ""}
                    {p.date ? ` · ${formatDate(p.date)}` : ""}
                  </span>
                ) : null}
              </H3>
              <p style={{ margin: 0 }}><T text={p.summary} /></p>
              {/* stack and link share one line to keep the CV to a single page */}
              <p className="cv-muted" style={{ margin: 0 }}>
                {[p.stack?.join(" · "), `${site.url.replace(/^https?:\/\//, "")}/work/${p.discipline}/${p.slug}`].filter(Boolean).join("  —  ")}
              </p>
            </div>
          ))}
      </section>
      ) : null}

      <section>
        <H2 className="cv-h2">{v.skillsHeading}</H2>
        {skillGroups.map((g) => (
          <p key={g.group} style={{ margin: "0 0 1.5mm" }}>
            <strong>{g.group}: </strong>
            {g.items.map((s, i) => (
              <span key={s.name}>{i > 0 && ", "}<T text={s.name} />{s.level ? ` (${s.level})` : ""}</span>
            ))}
          </p>
        ))}
      </section>

      {education.length ? (
        <section>
          <H2 className="cv-h2">Education</H2>
          {education.map((e) => (
            <div key={e.id} className="cv-item" style={{ display: "flex", justifyContent: "space-between", gap: "4mm" }}>
              <span>{[e.title, e.organisation].filter(Boolean).join(" — ")}</span>
              <span className="cv-muted">{[[e.start, e.end].filter(Boolean).join(" – "), e.result].filter(Boolean).join(" · ")}</span>
            </div>
          ))}
        </section>
      ) : null}

      {achievements.length ? (
        <section>
          <H2 className="cv-h2">Achievements</H2>
          {achievements.map((e) => (
            <div key={e.id} className="cv-item" style={{ display: "flex", justifyContent: "space-between", gap: "4mm" }}>
              <span>{[e.title, e.organisation].filter(Boolean).join(" — ")}</span>
              <span className="cv-muted">{e.start}</span>
            </div>
          ))}
        </section>
      ) : null}

      <footer className="cv-muted" style={{ marginTop: "8mm", fontSize: "7.5pt", display: "flex", justifyContent: "space-between" }}>
        <span>{site.url.replace(/^https?:\/\//, "")}</span>
        <span>Last updated: {formatDate(cv.lastUpdated)}</span>
      </footer>
    </article>
  );
}
