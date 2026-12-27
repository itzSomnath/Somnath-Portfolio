import Link from "@/components/ui/Link";

/** Visible breadcrumb trail (BreadcrumbList JSON-LD is added by the page). */
export function Breadcrumbs({ items }: { items: { name: string; href: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 text-[0.8125rem] text-ink-2">
        {items.map((it, i) => {
          const last = i === items.length - 1;
          return (
            <li key={it.href} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className="text-ink">{it.name}</span>
              ) : (
                <>
                  <Link href={it.href} className="group inline-flex min-h-11 items-center hover:text-ink">
                    <span className="link-draw">{it.name}</span>
                  </Link>
                  <span aria-hidden="true" className="text-taupe">/</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
