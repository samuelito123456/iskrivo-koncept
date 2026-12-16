import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "/", priority: 1 },
    { path: "/sluzby/", priority: 0.9 },
    { path: "/havarijna-sluzba/", priority: 0.9 },
    { path: "/kontakt/", priority: 0.8 },
  ];
  return pages.map((p) => ({
    url: `${SITE_URL}${p.path}`,
    lastModified: new Date("2026-12-16"),
    changeFrequency: "monthly",
    priority: p.priority,
  }));
}
