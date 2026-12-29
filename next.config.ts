import type { NextConfig } from "next";

// The browser only talks to this app's own origin. Auth and API calls are
// proxied to the API, so session cookies are first-party on any domain
// (including *.vercel.app, where cross-subdomain cookies are not allowed).
const apiOrigin = process.env.API_ORIGIN ?? "http://localhost:8081";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.ufs.sh",
      },
    ],
  },
  async rewrites() {
    return [
      { source: "/api/auth/:path*", destination: `${apiOrigin}/api/auth/:path*` },
      { source: "/backend/:path*", destination: `${apiOrigin}/:path*` },
    ];
  },
};

export default nextConfig;
