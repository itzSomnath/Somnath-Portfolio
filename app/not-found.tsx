import Link from "@/components/ui/Link";
import { disciplines } from "@/content/disciplines";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SkipLink } from "@/components/layout/SkipLink";
import { buttonClass } from "@/components/ui/Button";

export const metadata = { title: "Page not found", robots: { index: false } };

/** Custom 404 (Part 16 #13): cream page, wordmark, search-free links to the four disciplines. */
export default function NotFound() {
  return (
    <>
      <SkipLink />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <section className="container-site pb-[var(--section)] pt-16 sm:pt-24">
          <p className="t-eyebrow text-accent-text">404 · Page not found</p>
          <h1 className="t-h1 mt-4 max-w-3xl">
            This page isn’t here — <em className="font-medium">the work is.</em>
          </h1>
          <span className="gold-rule mt-6" aria-hidden="true" />
          <p className="t-lede mt-6 text-ink-2">The link may be old or mistyped. Pick up the journey from one of the four disciplines:</p>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2">
            {disciplines.map((d) => (
              <li key={d.id} className="bg-surface">
                <Link href={`/work/${d.id}`} className="group flex min-h-24 items-baseline gap-4 p-6 hover:bg-bg-alt">
                  <span aria-hidden="true" className="font-display text-3xl italic text-accent-text">{d.number}</span>
                  <span>
                    <span className="block text-[1.125rem] font-semibold"><span className="link-draw">{d.title}</span></span>
                    <span className="mt-1 block text-[0.875rem] text-ink-2">{d.tagline}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/" className={buttonClass("primary", "mt-10")}>Back to home</Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
