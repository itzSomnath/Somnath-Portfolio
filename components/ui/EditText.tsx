import { Fragment } from "react";

/**
 * Renders text from data files, highlighting any "[EDIT …]" placeholder so it is
 * impossible to miss before launch (content integrity rules).
 */
export function EditText({ text }: { text: string }) {
  if (!text.includes("[EDIT")) return <>{text}</>;
  const parts = text.split(/(\[EDIT[^\]]*\])/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("[EDIT") ? (
          <span key={i} className="edit-mark" title="Placeholder — replace with real content">
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

export const isPlaceholder = (s?: string) => !s || s.includes("[EDIT");
