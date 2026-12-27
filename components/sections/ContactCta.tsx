import Link from "@/components/ui/Link";
import { site } from "@/content/site";
import { ENQUIRY_TYPES } from "@/content/disciplines";
import { ButtonLink } from "@/components/ui/Button";
import { CopyEmail } from "@/components/ui/CopyEmail";

/**
 * Contact call to action (Part 06) on Vanilla Ivory with enquiry-type chips that
 * pre-select the category on the form.
 */
export function ContactCta() {
  return (
    <section aria-labelledby="cta-title" className="section bg-bg-alt">
      <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <h2 id="cta-title" className="t-h1" data-reveal>
            Let’s make something
            <br />
            <em className="font-medium">together.</em>
          </h2>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href={`mailto:${site.email}`} className="group text-[1.125rem] font-semibold">
              <span className="link-draw">{site.email}</span>
            </a>
            <CopyEmail email={site.email} />
          </div>
        </div>
        <div className="lg:col-span-5">
          <p className="t-eyebrow text-ink-2">What is it about?</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {ENQUIRY_TYPES.filter((t) => t.id !== "other").map((t) => (
              <li key={t.id}>
                <Link
                  href={`/contact?type=${t.id}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-line bg-surface px-4 text-[0.8125rem] font-semibold text-ink-2 transition-colors hover:border-ink hover:text-ink"
                >
                  {t.label}
                </Link>
              </li>
            ))}
          </ul>
          <ButtonLink href="/contact" variant="primary" className="mt-8 w-full sm:w-auto">
            Start a conversation
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
