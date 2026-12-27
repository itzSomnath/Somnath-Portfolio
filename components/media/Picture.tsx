import Image, { getImageProps, type ImageProps } from "next/image";
import { preload as preloadFile } from "react-dom";
import { avifLoader } from "@/lib/image-loader";

/** next/image with an AVIF source in front of the WebP fallback. All files exist before the first visit. */
export function Picture({ preload = false, ...props }: ImageProps & { src: string }) {
  const loader = avifLoader(props.src);
  if (!loader) return <Image {...props} alt={props.alt} preload={preload} />;
  const { props: avif } = getImageProps({ ...props, placeholder: "empty", blurDataURL: undefined, loader });
  if (preload) preloadFile(avif.src, { as: "image", type: "image/avif", imageSrcSet: avif.srcSet, imageSizes: avif.sizes, fetchPriority: "high" });
  return (
    <picture className="contents">
      <source type="image/avif" srcSet={avif.srcSet} sizes={avif.sizes} />
      <Image {...props} alt={props.alt} />
    </picture>
  );
}
