import type { NextConfig } from "next";
import { LEGACY_BLOG_EXCLUDED } from "./src/lib/legacy-blog";

const isDev = process.env.NODE_ENV !== "production";

// Content-Security-Policy. Everything the site loads is served from our own
// origin (fonts are self-hosted by next/font, images are local). Next.js and
// motion still need inline scripts and styles, so those stay allowed.
// frame-ancestors 'none' stops the site being framed (clickjacking).
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "media-src 'self' data: blob:",
  `connect-src 'self'${isDev ? " ws:" : ""}`,
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { minimumCacheTTL: 86400 },
  async redirects() {
    // Pages of the old Intelligent AI System site, whose domain now forwards here path for path.
    const oldSitePages = [
      { source: "/services", destination: "/pricing", permanent: true },
      { source: "/services/google-business-profile", destination: "/websites", permanent: true },
      { source: "/features", destination: "/websites", permanent: true },
      { source: "/projects", destination: "/work", permanent: true },
      { source: "/privacy-policy", destination: "/privacy", permanent: true },
      { source: "/terms-and-conditions", destination: "/terms", permanent: true },
    ];
    return [
      ...oldSitePages,
      ...LEGACY_BLOG_EXCLUDED.map((p) => ({ source: `/blog/${p.slug}`, destination: p.to, permanent: false })),
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Screenshots and brand files are not fingerprinted, so cache for a day
      // and refresh in the background rather than forever.
      { source: "/work/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
      { source: "/brand/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
    ];
  },
};

export default nextConfig;
