import type { ReactNode } from "react";

/**
 * External links open in a new tab with rel="noopener noreferrer" and a visible ↗ cue.
 * An empty href (not yet supplied) renders as plain, non-interactive text.
 */
export function ExternalLink({
  href,
  children,
  className = "",
  cue = true,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  cue?: boolean;
}) {
  if (!href) {
    return (
      <span className={`${className} cursor-default text-ink-2 decoration-dashed`} title="Link not added yet [EDIT]">
        {children}
        <span className="sr-only"> (link not added yet)</span>
      </span>
    );
  }
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      className={className}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      {external && cue && (
        <>
          <span aria-hidden="true" className="ml-1">↗</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </>
      )}
    </a>
  );
}
