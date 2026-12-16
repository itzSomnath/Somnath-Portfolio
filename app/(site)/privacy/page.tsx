import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { Eyebrow } from "@/components/ui/Primitives";
import { EditText } from "@/components/ui/EditText";

export const metadata = pageMetadata({
  title: "Privacy notice",
  description: "What this website collects, why, who sees it, how long it is kept and how to ask for deletion.",
  path: "/privacy",
});

const LAST_UPDATED = "16 December 2026";

/** Privacy notice (Part 15 / Part 19). Short, plain and specific. */
export default function PrivacyPage() {
  return (
    <article className="container-site pb-[var(--section)] pt-12 sm:pt-16">
      <Eyebrow>Last updated: {LAST_UPDATED}</Eyebrow>
      <h1 className="t-h1 mt-4">Privacy notice</h1>
      <span className="gold-rule mt-6" aria-hidden="true" />
      <div className="t-body mt-10 grid gap-10 text-[1.0625rem]">
        <section>
          <h2 className="t-h3">Who is responsible</h2>
          <p className="mt-3">
            This website belongs to {site.name} (<EditText text="[EDIT: full legal name]" />), {site.location}. Contact:{" "}
            <a className="text-accent-text underline underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </section>
        <section>
          <h2 className="t-h3">What the contact form collects — and why</h2>
          <p className="mt-3">
            When you send a message, the form collects your <strong>name</strong>, <strong>email address</strong>, <strong>enquiry type</strong> and <strong>message</strong>. They are used only to reply to your enquiry. Nothing else is collected through the form.
          </p>
        </section>
        <section>
          <h2 className="t-h3">Who sees it</h2>
          <p className="mt-3">
            Only {site.name}. The message is delivered by a transactional email service (Resend) and protected from spam by Cloudflare Turnstile, which checks that the form is used by a person without tracking cookies. These services process the data only to deliver and protect the message.
          </p>
        </section>
        <section>
          <h2 className="t-h3">How long it is kept</h2>
          <p className="mt-3">
            Enquiry emails are kept for <EditText text="[EDIT: retention period, e.g. 12 months]" /> and then deleted, unless we start working together.
          </p>
        </section>
        <section>
          <h2 className="t-h3">Analytics and cookies</h2>
          <p className="mt-3">
            This site uses cookie-free, privacy-friendly analytics that count visits without identifying you. No advertising cookies are used, and no analytics are tied to the contact form.
          </p>
        </section>
        <section>
          <h2 className="t-h3">Embedded media</h2>
          <p className="mt-3">
            Long-form videos from YouTube or Vimeo and live project previews load only after you click them. Until then, no third-party code runs.
          </p>
        </section>
        <section>
          <h2 className="t-h3">Your rights · deletion</h2>
          <p className="mt-3">
            You can ask what information I hold about you, and ask for it to be corrected or deleted, by writing to{" "}
            <a className="text-accent-text underline underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </section>
        <section>
          <h2 className="t-h3">Photographs of people</h2>
          <p className="mt-3">
            Photographs and videos of people and events are published only with the appropriate permissions. If you appear in an image and would like it removed, please get in touch.
          </p>
        </section>
      </div>
    </article>
  );
}
