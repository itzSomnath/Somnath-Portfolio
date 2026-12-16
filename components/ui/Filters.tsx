"use client";

import { createContext, useContext, useEffect, useId, useState, type ReactNode } from "react";

/**
 * Interactive filters (Part 16 #7): client-side, in place, no reload. The URL hash
 * holds the state (e.g. /work/visual-editing#reels) so a filtered view can be shared.
 * Items are server-rendered; <FilterItem> only toggles visibility — no layout jump.
 */

type Ctx = { active: string; counts: Record<string, number> };
const FilterCtx = createContext<Ctx>({ active: "all", counts: {} });

export function Filterable({
  categories,
  counts,
  label = "Filter projects",
  children,
  className = "",
}: {
  categories: { id: string; label: string }[];
  counts: Record<string, number>;
  label?: string;
  children: ReactNode;
  className?: string;
}) {
  const [active, setActive] = useState("all");
  const labelId = useId();

  useEffect(() => {
    const read = () => {
      const h = decodeURIComponent(window.location.hash.replace(/^#/, ""));
      setActive(categories.some((c) => c.id === h) ? h : "all");
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [categories]);

  const choose = (id: string) => {
    setActive(id);
    const url = id === "all" ? window.location.pathname + window.location.search : `#${id}`;
    window.history.replaceState(null, "", url);
  };

  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const shown = active === "all" ? total : counts[active] ?? 0;
  const pills = [{ id: "all", label: "All" }, ...categories.filter((c) => (counts[c.id] ?? 0) > 0)];

  return (
    <FilterCtx.Provider value={{ active, counts }}>
      <div className={className}>
        <div role="group" aria-labelledby={labelId} className="rail -mx-[var(--margin)] flex gap-2 overflow-x-auto px-[var(--margin)] pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          <span id={labelId} className="sr-only">
            {label}
          </span>
          {pills.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={active === c.id}
              onClick={() => choose(c.id)}
              className="inline-flex min-h-11 shrink-0 items-center rounded-full border px-4 text-[0.8125rem] font-semibold transition-colors duration-[250ms] aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white aria-[pressed=false]:border-line aria-[pressed=false]:bg-surface aria-[pressed=false]:text-ink-2 aria-[pressed=false]:hover:border-taupe aria-[pressed=false]:hover:text-ink"
            >
              {c.label}
            </button>
          ))}
        </div>
        <p className="sr-only" role="status" aria-live="polite">
          Showing {shown} {shown === 1 ? "project" : "projects"}
        </p>
      </div>
      {children}
    </FilterCtx.Provider>
  );
}

export function FilterItem({ category, children, className = "", as: Tag = "div" }: { category: string | string[]; children: ReactNode; className?: string; as?: "div" | "li" }) {
  const { active } = useContext(FilterCtx);
  const cats = Array.isArray(category) ? category : [category];
  const visible = active === "all" || cats.includes(active);
  return (
    <Tag className={className} hidden={!visible}>
      {children}
    </Tag>
  );
}

export function useActiveFilter() {
  return useContext(FilterCtx).active;
}
