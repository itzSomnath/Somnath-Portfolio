"use client";

import Link from "@/components/ui/Link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { nav, site } from "@/content/site";
import { disciplines } from "@/content/disciplines";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { SocialLinks } from "./SocialLinks";
import { buttonClass } from "@/components/ui/Button";

/**
 * Sticky navigation (Part 06). Wordmark left, six links right.
 * Transparent at the top; cream with a hairline border after 24px of scroll.
 * Active: 2px gold underline + graphite text (never colour alone).
 * Work menu opens on click/Enter/Space (not hover), arrow keys move, Esc closes.
 * < 1024px: 56px bar + full-screen cream menu with focus trap.
 */
export function Header() {
  const pathname = usePathname() ?? "/";
  const [scrolled, setScrolled] = useState(false);
  const [workOpen, setWorkOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const workBtn = useRef<HTMLButtonElement>(null);
  const workMenu = useRef<HTMLUListElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const workId = useId();
  const sheetId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus whenever the route changes (state is preserved across navigations).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setWorkOpen(false);
    setMobileOpen(false);
  }

  // Work menu: outside click + Escape
  useEffect(() => {
    if (!workOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!workMenu.current?.contains(e.target as Node) && !workBtn.current?.contains(e.target as Node)) setWorkOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setWorkOpen(false);
        workBtn.current?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [workOpen]);

  useFocusTrap(sheet, mobileOpen, () => setMobileOpen(false), menuBtn);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));

  const focusItem = (i: number) => {
    const items = workMenu.current?.querySelectorAll<HTMLAnchorElement>("a");
    if (!items?.length) return;
    items[(i + items.length) % items.length].focus();
  };

  const onWorkMenuKey = (e: React.KeyboardEvent) => {
    const items = Array.from(workMenu.current?.querySelectorAll<HTMLAnchorElement>("a") ?? []);
    const i = items.indexOf(document.activeElement as HTMLAnchorElement);
    if (e.key === "ArrowDown") { e.preventDefault(); focusItem(i + 1); }
    if (e.key === "ArrowUp") { e.preventDefault(); focusItem(i - 1); }
    if (e.key === "Home") { e.preventDefault(); focusItem(0); }
    if (e.key === "End") { e.preventDefault(); focusItem(items.length - 1); }
    if (e.key === "Tab") setWorkOpen(false);
  };

  const linkBase =
    "t-nav relative inline-flex h-11 items-center transition-colors duration-[250ms] ease-brand after:absolute after:inset-x-0 after:bottom-1.5 after:h-0.5 after:origin-left after:transition-transform after:duration-[250ms] after:ease-brand";
  const linkState = (active: boolean) =>
    active
      ? "text-ink after:scale-x-100 after:bg-accent"
      : "text-ink-2 hover:text-ink after:scale-x-0 hover:after:scale-x-100 after:bg-ink";

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className={`sticky top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-[250ms] ease-brand ${
        // No backdrop-filter while the menu is open: it would make the header the containing
        // block of the fixed full-screen sheet and collapse it to the header's height.
        // At the top: a cream gradient so the wordmark and menu stay readable over the dark
        // portrait; once scrolled: solid cream with a soft blur.
        mobileOpen
          ? "border-b border-line bg-bg"
          : scrolled
            ? "border-b border-line bg-bg/95 backdrop-blur-sm"
            : "border-b border-transparent bg-gradient-to-b from-bg via-bg/85 to-bg/0"
      }`}
    >
      <div className="container-site flex h-[var(--header-h)] items-center justify-between gap-6">
        <Link href="/" className="t-wordmark inline-flex min-h-11 items-center text-[1.0625rem] lg:text-[1.25rem]" aria-label={`${site.wordmark} — home`}>
          {site.wordmark}
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7 xl:gap-9">
            {nav.map((item) =>
              item.href === "/work" ? (
                <li key={item.href} className="relative">
                  <button
                    ref={workBtn}
                    type="button"
                    aria-expanded={workOpen}
                    aria-controls={workId}
                    onClick={() => setWorkOpen((o) => !o)}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowDown") {
                        e.preventDefault();
                        setWorkOpen(true);
                        requestAnimationFrame(() => focusItem(0));
                      }
                    }}
                    className={`${linkBase} ${linkState(isActive("/work"))} gap-1`}
                    {...(isActive("/work") ? { "aria-current": "page" as const } : {})}
                  >
                    Work
                    <ChevronDown aria-hidden="true" size={14} strokeWidth={1.5} className={`transition-transform duration-[250ms] ${workOpen ? "rotate-180" : ""}`} />
                  </button>
                  <ul
                    ref={workMenu}
                    id={workId}
                    hidden={!workOpen}
                    onKeyDown={onWorkMenuKey}
                    className="absolute left-1/2 top-full mt-3 w-72 -translate-x-1/2 rounded-card border border-line bg-surface p-2 shadow-lift"
                  >
                    <li>
                      <Link href="/work" onClick={() => setWorkOpen(false)} className="flex min-h-11 items-center gap-4 rounded-control px-3 text-[0.9375rem] font-semibold hover:bg-bg-alt focus-visible:bg-bg-alt">
                        <span className="w-7 font-display italic text-accent-text">—</span> All work
                      </Link>
                    </li>
                    {disciplines.map((d) => (
                      <li key={d.id}>
                        <Link
                          href={`/work/${d.id}`}
                          onClick={() => setWorkOpen(false)}
                          aria-current={pathname.startsWith(`/work/${d.id}`) ? "page" : undefined}
                          className="flex min-h-11 items-center gap-4 rounded-control px-3 text-[0.9375rem] font-medium hover:bg-bg-alt focus-visible:bg-bg-alt aria-[current=page]:font-semibold"
                        >
                          <span className="w-7 font-display text-lg italic text-accent-text">{d.number}</span>
                          {d.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.href}>
                  <Link href={item.href} aria-current={isActive(item.href) ? "page" : undefined} className={`${linkBase} ${linkState(isActive(item.href))}`}>
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        {/* Mobile menu button */}
        <button
          ref={menuBtn}
          type="button"
          className="-mr-2 inline-flex size-12 items-center justify-center lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls={sheetId}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((o) => !o)}
        >
          {mobileOpen ? <X aria-hidden="true" size={24} strokeWidth={1.5} /> : <Menu aria-hidden="true" size={24} strokeWidth={1.5} />}
        </button>
      </div>

      {/* Full-screen cream sheet */}
      <div
        ref={sheet}
        id={sheetId}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!mobileOpen}
        className="fixed inset-x-0 bottom-0 top-[var(--header-h)] z-40 overflow-y-auto bg-bg lg:hidden"
      >
        <nav aria-label="Mobile" className="container-site flex min-h-full flex-col pb-10 pt-6">
          <ul className="flex flex-col">
            {nav.map((item, i) => (
              <li key={item.href} className="border-b border-line">
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="flex min-h-16 items-baseline gap-4 py-2 font-display text-[2.5rem] font-medium leading-tight aria-[current=page]:italic"
                >
                  <span aria-hidden="true" className="w-8 font-sans text-[0.6875rem] font-semibold tracking-[0.18em] text-accent-text">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-col gap-6 pt-10">
            <SocialLinks />
            <Link href="/contact" onClick={() => setMobileOpen(false)} className={buttonClass("primary", "w-full")}>
              Get in touch
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
