import { describe, expect, it } from "vitest";
import { distribute } from "@/lib/gallery";
import { trim155 } from "@/lib/seo";
import { getProjects, getProjectsByDiscipline, getNextProject, validateProjects } from "@/lib/projects";
import { projectInputs } from "@/content/projects";
import { disciplines } from "@/content/disciplines";

describe("content validation", () => {
  it("all project files pass the schema and category checks", () => {
    expect(() => validateProjects(projectInputs)).not.toThrow();
  });
  it("slugs are unique per discipline", () => {
    const keys = getProjects().map((p) => `${p.discipline}/${p.slug}`);
    expect(new Set(keys).size).toBe(keys.length);
  });
  it("every discipline has work to show", () => {
    for (const d of disciplines) expect(getProjectsByDiscipline(d.id).length).toBeGreaterThan(0);
  });
  it("rejects an unknown category and duplicate slug", () => {
    const one = projectInputs[0];
    expect(() => validateProjects([{ ...one, category: "nope" }])).toThrow();
    expect(() => validateProjects([one, one])).toThrow();
  });
  it("every image has alt text and dimensions", () => {
    for (const p of getProjects()) {
      for (const m of [p.cover, ...(p.images ?? [])]) {
        expect(m.alt.length, `${p.slug} ${m.src}`).toBeGreaterThan(2);
        expect(m.w).toBeGreaterThan(0);
      }
    }
  });
  it("next project wraps within its discipline", () => {
    const list = getProjectsByDiscipline("coding");
    const last = list[list.length - 1];
    expect(getNextProject(last)?.discipline).toBe("coding");
  });
  it("the CV document filters out sample projects", async () => {
    const fs = await import("node:fs/promises");
    const src = await fs.readFile("components/cv/CvDocument.tsx", "utf8");
    expect(src).toMatch(/filter\(\(p\) => !p\.sample/);
  });
});

describe("distribute", () => {
  it("keeps every image exactly once and balances columns", () => {
    const items = Array.from({ length: 12 }, (_, i) => ({ w: 1000, h: i % 3 === 0 ? 1500 : 667 }));
    const cols = distribute(items, [420, 540, 336]);
    const idx = cols.flat().map((x) => x.index).sort((a, b) => a - b);
    expect(idx).toEqual([...Array(12).keys()]);
    expect(cols.every((c) => c.length > 0)).toBe(true);
  });
});

describe("trim155", () => {
  it("strips [EDIT] markers and caps at 155 chars on a word boundary", () => {
    expect(trim155("Hello [EDIT] world")).toBe("Hello world");
    const long = trim155("word ".repeat(60));
    expect(long.length).toBeLessThanOrEqual(155);
    expect(long.endsWith("…")).toBe(true);
  });
});
