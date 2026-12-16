import { Hero } from "@/components/sections/Hero";
import { Philosophy } from "@/components/sections/Philosophy";
import { Disciplines } from "@/components/sections/Disciplines";
import { EditorialBand } from "@/components/sections/EditorialBand";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { ContactCta } from "@/components/sections/ContactCta";
import { JsonLd } from "@/components/ui/JsonLd";
import { personSchema, websiteSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { seo } from "@/content/site";

export const metadata = pageMetadata({ title: seo.defaultTitle, absoluteTitle: true, description: seo.description, path: "/" });

export default function HomePage() {
  return (
    <>
      <JsonLd data={personSchema()} />
      <JsonLd data={websiteSchema()} />
      <Hero />
      <Philosophy />
      <Disciplines />
      <EditorialBand />
      <SelectedWork />
      <ContactCta />
    </>
  );
}
