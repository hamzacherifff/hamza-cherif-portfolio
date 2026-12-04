import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: { globalNotFound: true },
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 85] },
  /**
   * One canonical host. When NEXT_PUBLIC_SITE_URL is a custom domain, the Vercel production host and
   * the www variant redirect permanently (308) to it, path and query kept. Preview deployments
   * (other *.vercel.app hosts) are untouched; Vercel already serves them with noindex.
   */
  async redirects() {
    const canonical = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://hamzacherif.vercel.app");
    const target = canonical.origin;
    const alternates = ["hamzacherif.vercel.app", canonical.host.startsWith("www.") ? canonical.host.slice(4) : `www.${canonical.host}`].filter(
      (h) => h !== canonical.host,
    );
    if (canonical.host === "hamzacherif.vercel.app") return [];
    return alternates.map((host) => ({ source: "/:path*", has: [{ type: "host" as const, value: host }], destination: `${target}/:path*`, permanent: true }));
  },
  async headers() {
    const security = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
    ];
    if (isProd) security.push({ key: "Content-Security-Policy", value: csp });
    return [
      { source: "/:path*", headers: security },
      { source: "/cv/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=3600, must-revalidate" }] },
    ];
  },
};

export default nextConfig;
