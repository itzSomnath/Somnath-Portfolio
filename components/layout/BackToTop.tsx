"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/** Back-to-top: appears after two screens; instant scroll for reduced motion. */
export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 2);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      type="button"
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "instant" : "smooth" });
        document.getElementById("main")?.focus({ preventScroll: true });
      }}
      className={`fixed bottom-5 right-5 z-30 inline-flex size-12 items-center justify-center rounded-control border border-line bg-surface text-ink shadow-lift transition-[opacity,transform] duration-[250ms] ease-brand hover:border-taupe ${
        show ? "opacity-100" : "pointer-events-none translate-y-2 opacity-0"
      }`}
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
    >
      <ArrowUp aria-hidden="true" size={20} strokeWidth={1.5} />
    </button>
  );
}
