import Link from "@/components/ui/Link";
import { nav, site } from "@/content/site";
import { SocialLinks } from "./SocialLinks";

/** Footer: wordmark, descriptor, six links, three social links, privacy link, copyright. Cream with hairline top border. */
export function Footer() {
  return (
    <footer className="border-t border-line bg-bg">
      <div className="container-site grid gap-10 py-14 md:grid-cols-12 md:py-16">
        <div className="md:col-span-5">
          <Link href="/" className="t-wordmark inline-flex min-h-11 items-center text-xl">
            {site.wordmark}
          </Link>
          <p className="t-eyebrow mt-2 text-ink-2">{site.descriptor}</p>
          <p className="t-caption mt-6 max-w-sm">{site.location}</p>
        </div>
        <nav aria-label="Footer" className="md:col-span-4">
          <ul className="grid grid-cols-2 gap-x-8 gap-y-1 sm:grid-cols-3">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="group inline-flex min-h-11 items-center text-[0.9375rem] text-ink-2 hover:text-ink">
                  <span className="link-draw">{n.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-3 md:justify-self-end">
          <SocialLinks className="md:ml-0 md:-mr-3 md:justify-end" />
        </div>
      </div>
      <div className="container-site flex flex-col gap-2 border-t border-line py-6 text-[0.8125rem] text-ink-2 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {site.copyrightYear} {site.name}. All rights reserved.
        </p>
        <p className="flex gap-6">
          <Link href="/privacy" className="group inline-flex min-h-11 items-center hover:text-ink">
            <span className="link-draw">Privacy notice</span>
          </Link>
        </p>
      </div>
    </footer>
  );
}
