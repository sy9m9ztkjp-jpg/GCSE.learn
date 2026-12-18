import type { MetadataRoute } from "next";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://gcse-learn-bice.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/settings", "/onboarding", "/review", "/planner", "/xp", "/learn/", "/bank/"] },
    sitemap: `${BASE}/sitemap.xml`,
  };
}
