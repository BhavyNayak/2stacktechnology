import type { NextConfig } from "next";

// STATIC_EXPORT=1 builds plain HTML into out/ for static hosts such as GitHub Pages.
// Redirects, headers, image optimisation and the /api routes need a server, so they are off there.
const isStatic = process.env.NEXT_PUBLIC_STATIC_EXPORT === "1";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  // Lets a production check build into another folder while `next dev` uses .next
  distDir: process.env.NEXT_DIST_DIR || ".next",
  poweredByHeader: false,
  ...(isStatic
    ? { output: "export", basePath, trailingSlash: true, images: { unoptimized: true } }
    : {
        images: { formats: ["image/avif", "image/webp"] },
        // One canonical host: https://2stacktechnologies.com. www is permanently redirected to it.
        async redirects() {
          return [
            {
              source: "/:path*",
              has: [{ type: "host", value: "www.2stacktechnologies.com" }],
              destination: "https://2stacktechnologies.com/:path*",
              permanent: true,
            },
          ];
        },
        async headers() {
          return [
            {
              source: "/:path*",
              headers: [
                { key: "X-Content-Type-Options", value: "nosniff" },
                { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
                { key: "X-Frame-Options", value: "SAMEORIGIN" },
                { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
              ],
            },
          ];
        },
      }),
};

export default nextConfig;
