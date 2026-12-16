import { cv, type CvVariant } from "@/content/cv";
import { getProjects } from "@/lib/projects";
import { getDiscipline } from "@/content/disciplines";
import { formatDate } from "@/lib/projects";
import { site } from "@/content/site";

/** Highlights [EDIT] markers in the CV preview and PDF so nothing unconfirmed slips through. */
function T({ text }: { text: string }) {
  const parts = text.split(/(\[EDIT[^\]]*\])/g);
  return <>{parts.map((p, i) => (p.startsWith("[EDIT") ? <span key={i} className="cv-edit">{p}</span> : p))}</>;
}

/**
 * The CV (Part 13) — A4, print-ready, selectable text. Two targeted versions from one
 * data file: each leads with its own discipline; both are identical in fact.
 * Sample projects are NEVER listed in the CV.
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
  const projects = getProjects().filter((p) => !p.sample && (v.projectDisciplines as readonly string[]).includes(p.discipline));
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
            <T text={cv.fullName} />
          </p>
          <p className="cv-muted" style={{ margin: "1mm 0 0" }}>
            {cv.location} · <T text={cv.contactLine} />
          </p>
        </div>
        {cv.passportPhoto ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="cv-photo" src={cv.passportPhoto.src} alt={cv.passportPhoto.alt} />
        ) : (
          <div className="cv-photo-placeholder">Passport photograph 35 × 45 mm [EDIT]</div>
        )}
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
                <T text={r.start} />{r.end ? <> – {r.end}</> : null}
              </span>
            </div>
            {r.location && <p className="cv-muted" style={{ margin: 0 }}>{r.location}</p>}
            {r.bullets && (
              <ul>{r.bullets.map((b, i) => <li key={i}><T text={b} /></li>)}</ul>
            )}
          </div>
        ))}
      </section>

      <section>
        <H2 className="cv-h2">{v.projectsHeading}</H2>
        {projects.length ? (
          projects.map((p) => (
            <div key={p.slug} className="cv-item">
              <H3 className="cv-h3">
                {p.title} <span className="cv-muted" style={{ fontWeight: 500 }}>· {getDiscipline(p.discipline)?.title}{p.date ? ` · ${formatDate(p.date)}` : ""}</span>
              </H3>
              <p style={{ margin: 0 }}><T text={p.summary} /></p>
              {p.stack?.length ? <p className="cv-muted" style={{ margin: 0 }}>{p.stack.join(" · ")}</p> : null}
              <p className="cv-muted" style={{ margin: 0 }}>{site.url.replace(/^https?:\/\//, "")}/work/{p.discipline}/{p.slug}</p>
            </div>
          ))
        ) : (
          <p className="cv-edit" style={{ margin: 0 }}>[EDIT: add real projects — sample projects are never listed in the CV]</p>
        )}
      </section>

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

      <section>
        <H2 className="cv-h2">Education</H2>
        {education.map((e) => (
          <div key={e.id} className="cv-item" style={{ display: "flex", justifyContent: "space-between", gap: "4mm" }}>
            <span><T text={e.organisation} /></span>
            <span className="cv-muted"><T text={e.start} /></span>
          </div>
        ))}
      </section>

      <section>
        <H2 className="cv-h2">Achievements</H2>
        {achievements.map((e) => (
          <div key={e.id} className="cv-item" style={{ display: "flex", justifyContent: "space-between", gap: "4mm" }}>
            <span>{e.title} — <T text={e.organisation} /></span>
            <span className="cv-muted"><T text={e.start} /></span>
          </div>
        ))}
      </section>

      <footer className="cv-muted" style={{ marginTop: "8mm", fontSize: "7.5pt", display: "flex", justifyContent: "space-between" }}>
        <span>{site.url.replace(/^https?:\/\//, "")}</span>
        <span>Last updated: {formatDate(cv.lastUpdated)}</span>
      </footer>
    </article>
  );
}
