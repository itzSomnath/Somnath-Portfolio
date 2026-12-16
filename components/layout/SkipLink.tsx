/** "Skip to content" — appears on the first Tab press. */
export function SkipLink() {
  return (
    <a
      href="#main"
      className="t-button fixed left-4 top-3 z-50 -translate-y-24 rounded-control bg-ink px-5 py-4 text-white transition-transform focus:translate-y-0"
    >
      Skip to content
    </a>
  );
}
