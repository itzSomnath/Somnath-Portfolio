import Link from "@/components/ui/Link";
import type { Project } from "@/content/schema";
import { getDiscipline } from "@/content/disciplines";
import { projectHref } from "@/lib/projects";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { EditText } from "@/components/ui/EditText";

const CARD_RATIO: Record<Project["discipline"], string> = {
  "visual-editing": "9 / 16",
  "photo-editing": "3 / 2",
  photography: "3 / 2",
  coding: "16 / 10",
};

/**
 * Project card family (Part 02): media first, discipline number + category eyebrow,
 * serif title, two-line description, "View project". Nothing else.
 * The whole card is ONE link with one accessible name.
 * Hover: image scales to 103 % (450ms), border darkens to Soft Taupe, underline draws in.
 */
export function ProjectCard({ project, sizes, ratio, index }: { project: Project; sizes: string; ratio?: string; index?: number }) {
  const d = getDiscipline(project.discipline)!;
  const r = ratio ?? (project.discipline === "visual-editing" && project.video?.aspect === "16:9" ? "16 / 9" : project.discipline === "visual-editing" && !project.video ? "3 / 2" : CARD_RATIO[project.discipline]);
  return (
    <Link
      href={projectHref(project)}
      className="group flex h-full flex-col rounded-card border border-line bg-surface transition-[border-color,box-shadow] duration-[250ms] ease-brand hover:border-taupe hover:shadow-lift"
      data-reveal
      style={index !== undefined ? ({ "--reveal-delay": `${(index % 4) * 80}ms` } as React.CSSProperties) : undefined}
    >
      <div className="relative overflow-hidden rounded-t-card bg-bg-alt" style={{ aspectRatio: r }}>
        <ResponsiveImage media={project.cover} sizes={sizes} fill decorative className="transition-transform duration-[450ms] ease-brand group-hover:scale-[1.03]" />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="t-eyebrow text-accent-text">
          {d.number} · {d.shortTitle}
          {project.sample && <span className="text-ink-2"> · Sample Project</span>}
        </p>
        <h3 className="t-h3 mt-3">{project.title}</h3>
        <p className="mt-2 line-clamp-2 text-[0.9375rem] text-ink-2">
          <EditText text={project.summary} />
        </p>
        <span className="t-button mt-auto inline-flex items-center gap-2 pt-5 text-ink">
          <span className="link-draw">View project</span>
          <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}
