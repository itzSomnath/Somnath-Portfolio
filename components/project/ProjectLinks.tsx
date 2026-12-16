import type { ProjectLink } from "@/content/schema";
import { buttonClass } from "@/components/ui/Button";

/**
 * Live demo (solid) and GitHub (outline) side by side; new tab with rel="noopener noreferrer".
 * Links without an href yet render as disabled buttons labelled [EDIT].
 */
export function ProjectLinks({ links, size = "md" }: { links?: ProjectLink[]; size?: "sm" | "md" }) {
  if (!links?.length) return null;
  const pad = size === "sm" ? "!min-h-11 !px-4" : "";
  return (
    <ul className="flex flex-wrap gap-3">
      {links.map((l) => {
        const variant = l.kind === "demo" ? "primary" : "secondary";
        if (!l.href) {
          return (
            <li key={l.label}>
              <span aria-disabled="true" title="Link not added yet [EDIT]" className={buttonClass(variant, `${pad} !cursor-not-allowed !border-taupe !bg-bg-alt !text-taupe`)}>
                {l.label} <span className="sr-only">(not available yet)</span>
              </span>
            </li>
          );
        }
        const external = /^https?:/.test(l.href);
        return (
          <li key={l.label}>
            <a href={l.href} className={buttonClass(variant, pad)} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              {l.label}
              {external && (
                <>
                  <span aria-hidden="true">↗</span>
                  <span className="sr-only">(opens in a new tab)</span>
                </>
              )}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
