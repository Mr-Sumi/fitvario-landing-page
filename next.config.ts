import type { NextConfig } from "next";
import path from "node:path";

// Add a path here when a page is removed for good; it will answer 410 instead of 404
const GONE_PATHS: string[] = [];

// Safe defaults that do not interfere with the Razorpay-free marketing site, GA or Turnstile.
// No Content-Security-Policy yet: GA and Turnstile need a carefully tested allow-list first.
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

// Members get their invoice PDF from the API without seeing its address
const INVOICE_PATH = "/invoice/:id([0-9a-fA-F-]{36})";
const API_ORIGIN = process.env.API_ORIGIN ?? "https://api.fitvario.com";

const nextConfig: NextConfig = {
  // Pinned so a stray package.json higher up the disk can't change where modules are resolved
  turbopack: { root: path.join(__dirname) },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    // The site lives on www. app-ads.txt is the exception: ad networks only read
    // it at the bare domain, and not all of them follow a redirect from there.
    // Invoice links are sent with the bare domain, so they open there too.
    return [
      {
        source: "/:path((?!app-ads\\.txt$|invoice/).*)",
        has: [{ type: "host", value: "fitvario.com" }],
        destination: "https://www.fitvario.com/:path",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      ...GONE_PATHS.map((source) => ({ source, destination: "/gone" })),
      { source: INVOICE_PATH, destination: `${API_ORIGIN}/invoice/:id` },
    ];
  },
};

export default nextConfig;
