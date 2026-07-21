import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/**
 * Starter-safe Content Security Policy.
 *
 * - `unsafe-inline` scripts are required by Next.js inline bootstrap scripts
 *   (tighten to nonce-based CSP via middleware if you need strict CSP).
 * - `unsafe-eval` is only allowed in dev (React Fast Refresh needs it).
 * - Widen `img-src` / `connect-src` when you add external images or APIs.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  // Only meaningful over HTTPS; browsers ignore it on localhost.
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  // Redundant with CSP frame-ancestors, kept for older browsers.
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
];

const nextConfig = {
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
} satisfies NextConfig;

export default nextConfig;
