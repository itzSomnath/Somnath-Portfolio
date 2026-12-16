import { siteMedia } from "@/content/site-media";
import { ArtDirectedImage } from "@/components/media/ArtDirectedImage";
import { Parallax } from "@/components/ui/Parallax";
import { EditText } from "@/components/ui/EditText";

/** Editorial band (Photograph slot 5): 16:9 desktop, 1:1 mobile — the one parallax band. Top and bottom fade softly into the page. */
export function EditorialBand() {
  return (
    <figure className="relative">
      <div className="band-blend relative aspect-square overflow-hidden sm:aspect-[16/9] lg:aspect-auto lg:h-[min(86svh,56.25vw)]">
        <Parallax max={24} className="absolute -inset-y-6 inset-x-0">
          <ArtDirectedImage desktop={siteMedia.band} mobile={siteMedia.bandMobile} breakpoint={640} desktopSizes="100vw" />
        </Parallax>
      </div>
      <figcaption className="container-site t-caption py-4">
        <EditText text={siteMedia.band.alt} />
      </figcaption>
    </figure>
  );
}
