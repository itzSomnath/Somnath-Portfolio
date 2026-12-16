import { siteMedia } from "@/content/site-media";
import { ArtDirectedImage } from "@/components/media/ArtDirectedImage";
import { Parallax } from "@/components/ui/Parallax";
import { EditText } from "@/components/ui/EditText";

/** Editorial band (Photograph slot 5): 16:9 desktop, 4:5 mobile — the one parallax band. */
export function EditorialBand() {
  return (
    <figure className="relative bg-bg-alt">
      <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[16/9] lg:aspect-[21/9] lg:max-h-[34rem] lg:w-full">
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
