"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Opens a page at the top when you reach it by clicking a link. The page view transition
 * keeps the old page in the DOM for a moment, so Next's own scroll could measure the new
 * page in the wrong place (Home → About landed one screen down). Only link clicks to
 * another page count: back/forward keeps the browser's restored position, and links to an
 * #anchor are left alone.
 */
export function ScrollToTop() {
  const pathname = usePathname();
  const pending = useRef(false);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.hash || url.pathname === location.pathname) return;
      pending.current = true;
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    if (!pending.current) return;
    pending.current = false;
    const top = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    top();
    // Again once the transition has settled and Next has run its own scroll.
    const raf = requestAnimationFrame(() => requestAnimationFrame(top));
    const t = window.setTimeout(top, 350);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t);
    };
  }, [pathname]);

  return null;
}
