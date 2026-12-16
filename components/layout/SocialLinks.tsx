import { site } from "@/content/site";
import { ExternalLink } from "@/components/ui/ExternalLink";

/** Instagram · GitHub · LinkedIn — same order everywhere (Part 03). */
export function SocialLinks({
  className = "",
  separator = false,
  itemClassName = "t-nav text-ink-2 hover:text-ink transition-colors duration-[250ms] inline-flex items-center min-h-11",
}: {
  className?: string;
  separator?: boolean;
  itemClassName?: string;
}) {
  return (
    <ul className={`flex flex-wrap items-center gap-x-6 gap-y-1 ${className}`} aria-label="Social profiles">
      {site.socials.map((s, i) => (
        <li key={s.id} className="flex items-center gap-6">
          {separator && i > 0 && <span aria-hidden="true" className="text-taupe">·</span>}
          <ExternalLink href={s.href} className={itemClassName}>
            {s.label}
          </ExternalLink>
        </li>
      ))}
    </ul>
  );
}
