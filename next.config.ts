import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [{ source: "/papers", destination: "/practice", permanent: true }];
  },
  // Notes are MDX files read from /content at build time, so every topic page
  // can be statically generated and served from Vercel's edge cache.
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
};

export default nextConfig;
