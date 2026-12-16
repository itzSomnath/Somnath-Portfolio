import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { ContactForm } from "@/components/contact/ContactForm";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { EditText } from "@/components/ui/EditText";
import { Eyebrow } from "@/components/ui/Primitives";

export const metadata = pageMetadata({
  title: "Contact Somnath",
  absoluteTitle: true,
  description: "Start a project or collaboration — video editing, photography, engineering or software development.",
  path: "/contact",
});

/** Contact (Part 15): warm, short, professional. One form, one email link, no private details exposed. */
export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Contact", path: "/contact" }])} />
      <div className="container-site grid gap-12 pb-[var(--section)] pt-12 sm:pt-16 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-5">
          <Eyebrow>Contact</Eyebrow>
          <h1 className="t-h1 mt-4">
            Let’s work
            <br />
            <em className="font-medium">together.</em>
          </h1>
          <span className="gold-rule mt-6" aria-hidden="true" />
          <p className="t-lede mt-6 text-ink-2">
            Tell me about your project — a video edit, a photography commission, an engineering idea or a piece of software. I usually reply within{" "}
            <EditText text={site.replyWithin} /> working days.
          </p>
          <dl className="mt-10 grid gap-8">
            <div>
              <dt className="t-eyebrow text-ink-2">Email</dt>
              <dd className="mt-2 flex flex-wrap items-center gap-3">
                <a href={`mailto:${site.email}`} className="group text-[1.125rem] font-semibold">
                  <span className="link-draw">{site.email}</span>
                </a>
                <CopyEmail email={site.email} />
              </dd>
            </div>
            <div>
              <dt className="t-eyebrow text-ink-2">Elsewhere</dt>
              <dd className="mt-1">
                <SocialLinks />
              </dd>
            </div>
            <div>
              <dt className="t-eyebrow text-ink-2">Based in</dt>
              <dd className="mt-2">{site.location}</dd>
            </div>
          </dl>
        </div>
        <div className="lg:col-span-7 lg:col-start-6 xl:col-span-6 xl:col-start-7">
          <ContactForm email={site.email} />
        </div>
      </div>
    </>
  );
}
