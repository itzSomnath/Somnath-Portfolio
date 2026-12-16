import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { cormorant, manrope } from "@/lib/fonts";
import { seo, site } from "@/content/site";
import "@/styles/globals.css";

const isProd = process.env.VERCEL_ENV ? process.env.VERCEL_ENV === "production" : process.env.NODE_ENV === "production";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: seo.defaultTitle, template: seo.titleTemplate },
  description: seo.description,
  applicationName: `${site.name} — ${site.descriptor}`,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: `${site.name} — ${site.descriptor}`,
    locale: "en_IN",
    title: seo.defaultTitle,
    description: seo.description,
  },
  twitter: { card: "summary_large_image" },
  // Previews and local builds are never indexed (Part 21: noindex on staging).
  robots: isProd && process.env.NEXT_PUBLIC_NOINDEX !== "1" ? { index: true, follow: true } : { index: false, follow: false },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#F7F4ED",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

const cfToken = process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${cormorant.variable} ${manrope.variable} no-js`} suppressHydrationWarning>
      <head>
        {/* Remove .no-js before paint so reveal animations only apply when JS runs */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.remove('no-js')" }} />
      </head>
      <body className="bg-bg text-ink antialiased">
        {children}
        {cfToken && (
          // Cookie-free analytics (Cloudflare Web Analytics) — loads only when a token is configured.
          <Script
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: cfToken })}
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
