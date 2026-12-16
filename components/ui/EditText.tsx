import { stripEditText } from "@/lib/edit";

/**
 * Renders text from data files. "[EDIT …]" placeholders are kept in the content files (run
 * `npm run check:content` to list them) but never shown: the marker is removed and a field
 * that was only a marker renders nothing.
 */
export function EditText({ text }: { text: string }) {
  const clean = stripEditText(text);
  return clean ? <>{clean}</> : null;
}

export const isPlaceholder = (s?: string) => !s || s.includes("[EDIT");
