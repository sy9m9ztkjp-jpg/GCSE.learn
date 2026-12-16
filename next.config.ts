import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Notes are MDX files read from /content at build time, so every topic page
  // can be statically generated and served from Vercel's edge cache.
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
};

export default nextConfig;
