import type { MetadataRoute } from "next";
import { getSubjects } from "@/lib/content";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://gcse-learn-bice.vercel.app";

/** Every public page: home, subjects, subject hubs and every topic page. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: `${BASE}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/subjects`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/practice`, changeFrequency: "weekly", priority: 0.8 },
  ];
  for (const s of getSubjects()) {
    pages.push({ url: `${BASE}/subjects/${s.id}`, changeFrequency: "weekly", priority: 0.8 });
    for (const [board, spec] of Object.entries(s.boards))
      for (const p of spec!.papers) for (const t of p.topics) pages.push({ url: `${BASE}/subjects/${s.id}/${board}/${t.id}`, changeFrequency: "monthly", priority: 0.6 });
  }
  return pages;
}
