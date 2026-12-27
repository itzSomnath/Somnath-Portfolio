import { cacheLife } from "next/cache";
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

/**
 * Open Graph images (Part 03 / Part 20): 1200 × 630, cream background, wordmark left,
 * portrait right, headline below. Generated at build time.
 */
export const OG_SIZE = { width: 1200, height: 630 };

async function fonts() {
  const dir = join(process.cwd(), "assets/og-fonts");
  const [display, displayItalic, sans, sansMedium] = await Promise.all([
    readFile(join(dir, "cormorant-garamond-latin-600-normal.woff")),
    readFile(join(dir, "cormorant-garamond-latin-500-italic.woff")),
    readFile(join(dir, "manrope-latin-600-normal.woff")),
    readFile(join(dir, "manrope-latin-500-normal.woff")),
  ]);
  return [
    { name: "Cormorant", data: display, weight: 600 as const, style: "normal" as const },
    { name: "Cormorant", data: displayItalic, weight: 500 as const, style: "italic" as const },
    { name: "Manrope", data: sans, weight: 600 as const, style: "normal" as const },
    { name: "Manrope", data: sansMedium, weight: 500 as const, style: "normal" as const },
  ];
}

/** Satori can't read WebP — convert a public image to a PNG data URL. */
async function publicImageAsPng(src: string, width: number, height: number) {
  try {
    const buf = await readFile(join(process.cwd(), "public", src));
    const png = await sharp(buf).resize(width, height, { fit: "cover" }).png().toBuffer();
    return `data:image/png;base64,${png.toString("base64")}`;
  } catch {
    return null;
  }
}

type OgText = { eyebrow: string; title: string; italic?: string; footer?: string; image?: string };

/** The finished picture. Cached, so each one is drawn once at build time and never during a visit. */
async function drawOg(text: OgText) {
  "use cache";
  cacheLife("max");
  return (await imageOf(text)).arrayBuffer();
}

export async function renderOg(text: OgText) {
  return new Response(await drawOg(text), { headers: { "Content-Type": "image/png" } });
}

async function imageOf({ eyebrow, title, italic, footer, image }: OgText) {
  const img = image ? await publicImageAsPng(image, 400, 500) : null;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#F7F4ED", color: "#302F2B", fontFamily: "Manrope", padding: 64 }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, paddingRight: img ? 48 : 0 }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontFamily: "Cormorant", fontWeight: 600, fontSize: 34, letterSpacing: 6 }}>SOMNATH</div>
            <div style={{ fontSize: 15, letterSpacing: 3, color: "#676659", marginTop: 10 }}>CREATIVE &amp; TECHNICAL PORTFOLIO</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 17, letterSpacing: 3.2, color: "#73644D", marginBottom: 18 }}>{eyebrow.toUpperCase()}</div>
            <div style={{ display: "flex", flexDirection: "column", fontFamily: "Cormorant", fontWeight: 600, fontSize: title.length > 28 ? 64 : 80, lineHeight: 1.02 }}>
              <span>{title}</span>
              {italic && <span style={{ fontStyle: "italic", fontWeight: 500 }}>{italic}</span>}
            </div>
            <div style={{ width: 40, height: 3, background: "#B99B70", marginTop: 26 }} />
            {footer && <div style={{ fontSize: 18, color: "#676659", marginTop: 22 }}>{footer}</div>}
          </div>
        </div>
        {img && (
          <div style={{ display: "flex", position: "relative", width: 400, height: 502 }}>
            <div style={{ position: "absolute", left: -12, top: -12, width: 388, height: 490, border: "1.5px solid #B99B70" }} />
            {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
            <img src={img} width={400} height={500} style={{ objectFit: "cover" }} />
          </div>
        )}
      </div>
    ),
    { ...OG_SIZE, fonts: await fonts() },
  );
}
