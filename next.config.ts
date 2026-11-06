import type { NextConfig } from "next";

// cacheComponents is intentionally OFF: every page renders per-user private data,
// so all routes render dynamically and nothing private is prerendered or cached.
const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "same-origin" },
  { key: "Permissions-Policy", value: "camera=(), geolocation=(), microphone=(self)" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  serverExternalPackages: ["sharp"],
  // Size the worker pool by free memory, so low-RAM machines don't crash
  // workers ("Jest worker encountered child process exceptions").
  experimental: { memoryBasedWorkersCount: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // Standalone deployment: the site root shows the existing early-access page
  // (the address bar stays on "/"). /early-access and /early-access/privacy work as before.
  async rewrites() {
    return [{ source: "/", destination: "/early-access" }];
  },
};

export default nextConfig;
