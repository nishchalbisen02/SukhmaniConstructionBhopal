import type { NextConfig } from "next";
import path from "node:path";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: { root: path.resolve(".") },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [70, 75, 80],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/admin/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/assets/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=604800" }] },
      { source: "/designs/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=604800" }] },
    ];
  },
  async redirects() {
    // URLs from the old static site keep working.
    return [
      // Old Vercel address -> main domain, so Google sees one website.
      {
        source: "/:path*",
        has: [{ type: "host", value: "sukhmani-construction-bhopal.vercel.app" }],
        destination: "https://sukhmaniconstruction.com/:path*",
        permanent: true,
      },
      // www -> main domain (bare sukhmaniconstruction.com).
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.sukhmaniconstruction.com" }],
        destination: "https://sukhmaniconstruction.com/:path*",
        permanent: true,
      },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/admin.html", destination: "/admin", permanent: true },
    ];
  },
};

export default nextConfig;
