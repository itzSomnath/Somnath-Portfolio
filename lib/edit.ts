/**
 * "[EDIT …]" markers stay in the content files (so `npm run check:content` can list what is
 * still missing) but are never shown on the site, in metadata or in the CV PDFs.
 * Text around a marker is kept; a field that was only a marker becomes empty and is hidden.
 */
const MARKER = /\s*(?:[·—–:]\s*)?\[EDIT[^\]]*\]/g;

export function stripEditText(s: string): string {
  if (!s.includes("[EDIT")) return s;
  return s
    .replace(MARKER, "")
    .replace(/\(\s*\)/g, "")
    .replace(/\s{2,}/g, " ")
    .replace(/^[\s·—–:,]+|[\s·—–:,(]+$/g, "")
    .trim();
}

/** Deep-cleans a content object: strings lose their markers, marker-only list items are dropped. */
export function stripEdits<T>(value: T): T {
  if (typeof value === "string") return stripEditText(value) as T;
  if (Array.isArray(value)) {
    return value
      .filter((v) => !(typeof v === "string" && v.includes("[EDIT") && stripEditText(v) === ""))
      .map((v) => stripEdits(v)) as T;
  }
  if (value && typeof value === "object" && Object.getPrototypeOf(value) === Object.prototype) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) out[k] = stripEdits(v);
    return out as T;
  }
  return value;
}
