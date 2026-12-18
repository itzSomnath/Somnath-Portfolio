import type { NextConfig } from "next";

/**
 * next.config.ts
 * - Security headers (Part 19 / Phase 11): enforced basics + CSP in REPORT-ONLY mode.
 *   Tighten to an enforced Content-Security-Policy after watching reports (see docs/SECURITY.md).
 * - Preview deployments get `X-Robots-Tag: noindex` so they never appear in search (Part 21).
 */

const isPreview = process.env.VERCEL_ENV === "preview";

// Origins the site legitimately talks to. Add your demo subdomain / video CDN here.
// itzsomnath.github.io hosts the live coding demos (GitHub Pages).
const demoOrigin = process.env.NEXT_PUBLIC_DEMO_ORIGIN ?? "";
const videoOrigin = process.env.NEXT_PUBLIC_VIDEO_ORIGIN ?? "";

const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://static.cloudflareinsights.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self'",
  `media-src 'self' blob: ${videoOrigin}`.trim(),
  `frame-src 'self' https://challenges.cloudflare.com https://www.youtube-nocookie.com https://player.vimeo.com https://itzsomnath.github.io ${demoOrigin}`.trim(),
  "connect-src 'self' https://cloudflareinsights.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Content-Security-Policy-Report-Only", value: csp },
  ...(isPreview ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] : []),
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [480, 640, 960, 1280, 1600, 2000, 2560],
    imageSizes: [96, 192, 320, 400],
    qualities: [55, 75, 82],
  },
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      {
        // The contact endpoint must never be cached (Part 19).
        source: "/api/:path*",
        headers: [{ key: "Cache-Control", value: "no-store" }],
      },
      {
        // Local demos may be framed by this site only (sandboxed on the page).
        source: "/demos/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
        ],
      },
      {
        source: "/videos/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }],
      },
    ];
  },
  async redirects() {
    return [
      // The site moved from somnathlow.vercel.app to hellosomnath.vercel.app (18 Dec 2026):
      // every old link, any path, lands on the same page at the new address.
      {
        source: "/:path*",
        has: [{ type: "host", value: "somnathlow.vercel.app" }],
        destination: "https://hellosomnath.vercel.app/:path*",
        permanent: true,
      },
      // Stable short link for "the CV" — points at the creative version by default.
      { source: "/cv/somnath-cv.pdf", destination: "/cv/somnath-cv-creative.pdf", permanent: false },
      { source: "/cv", destination: "/resume", permanent: false },
      // Photo series moved out of Visual Edit into their own sections (18 Dec 2026).
      { source: "/work/visual-editing/photo-durga-puja", destination: "/work/photo-editing/durga-puja-clay-to-pandal", permanent: true },
      { source: "/work/visual-editing/photo-kolkata-nights", destination: "/work/photo-editing/kolkata-ghats-lanes-lights", permanent: true },
      { source: "/work/visual-editing/photo-rash-purnima", destination: "/work/photography/rash-purnima", permanent: true },
      { source: "/work/visual-editing/photo-ayodhya", destination: "/work/photography/ayodhya-darshan", permanent: true },
    ];
  },
};

export default nextConfig;
