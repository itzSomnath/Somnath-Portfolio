import { ProjectSchema, type DisciplineId, type Project } from "@/content/schema";
import { stripEdits } from "@/lib/edit";
import { projectInputs } from "@/content/projects";
import { disciplines } from "@/content/disciplines";

/**
 * The ONLY way pages read projects (Part 18). Swapping data files for a CMS later
 * means changing this file and nothing else.
 */

let cache: Project[] | null = null;

export function validateProjects(inputs = projectInputs): Project[] {
  const out: Project[] = [];
  const seen = new Set<string>();
  for (const input of inputs) {
    const parsed = ProjectSchema.safeParse(input);
    if (!parsed.success) {
      const where = (input as { slug?: string }).slug ?? "unknown project";
      throw new Error(`Invalid project data in "${where}":\n${parsed.error.issues.map((i) => `  • ${i.path.join(".")}: ${i.message}`).join("\n")}`);
    }
    const p = stripEdits(parsed.data);
    const key = `${p.discipline}/${p.slug}`;
    if (seen.has(key)) throw new Error(`Duplicate project slug: ${key}`);
    seen.add(key);
    const d = disciplines.find((x) => x.id === p.discipline)!;
    if (!d.categories.some((c) => c.id === p.category)) {
      throw new Error(`Project "${key}" uses unknown category "${p.category}". Allowed: ${d.categories.map((c) => c.id).join(", ")}`);
    }
    out.push(p);
  }
  return out.sort(byOrder);
}

function byOrder(a: Project, b: Project) {
  const ao = a.order ?? 999;
  const bo = b.order ?? 999;
  if (ao !== bo) return ao - bo;
  return (b.date ?? "").localeCompare(a.date ?? "");
}

export function getProjects(): Project[] {
  if (!cache) cache = validateProjects();
  return cache;
}

export function getProjectsByDiscipline(discipline: DisciplineId): Project[] {
  return getProjects().filter((p) => p.discipline === discipline);
}

export function getProject(discipline: string, slug: string): Project | undefined {
  return getProjects().find((p) => p.discipline === discipline && p.slug === slug);
}

export function getFeatured(discipline?: DisciplineId): Project[] {
  return getProjects().filter((p) => p.featured && (!discipline || p.discipline === discipline));
}

/** Next project inside the same discipline (wraps around) */
export function getNextProject(p: Project): Project | undefined {
  const list = getProjectsByDiscipline(p.discipline);
  if (list.length < 2) return undefined;
  const i = list.findIndex((x) => x.slug === p.slug);
  return list[(i + 1) % list.length];
}

export function projectHref(p: Pick<Project, "discipline" | "slug">): string {
  return `/work/${p.discipline}/${p.slug}`;
}

/** "2026-12-14" → "14 December 2026"; "2026-12" → "December 2026". Formatted in UTC so dates never shift by a day. */
export function formatDate(date?: string, fallback = ""): string {
  if (!date) return fallback;
  const [y, m, d] = date.split("-").map(Number);
  if (!m) return String(y);
  const dt = new Date(Date.UTC(y, m - 1, d ?? 1));
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC",
    year: "numeric",
    month: "long",
    ...(d ? { day: "numeric" } : {}),
  }).format(dt);
}

export function projectYear(p: Project): string {
  return p.date ? p.date.slice(0, 4) : "";
}

export const STATUS_LABEL: Record<NonNullable<Project["status"]>, string> = {
  live: "Live",
  "in-progress": "In progress",
  archived: "Archived",
  completed: "Completed",
};
