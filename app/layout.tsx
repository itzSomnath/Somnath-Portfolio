import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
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
        {/* Before paint: drop .no-js (reveal animations need JS) and mark the home intro as seen after the first view this session */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "var d=document.documentElement;d.classList.remove('no-js');try{if(sessionStorage.getItem('intro-seen'))d.setAttribute('data-intro-seen','');else if(location.pathname==='/')sessionStorage.setItem('intro-seen','1')}catch(e){d.setAttribute('data-intro-seen','')}",
          }}
        />
      </head>
      <body className="bg-bg text-ink antialiased">
        {children}
        {/* Cookie-free visitor counts (Vercel Web Analytics) — enable in the Vercel dashboard → Analytics. Its script is served only on Vercel. */}
        {process.env.VERCEL && <Analytics />}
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
