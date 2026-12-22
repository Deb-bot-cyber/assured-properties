import type { MetadataRoute } from "next";
import { readStore } from "@/lib/store";

/** Clean URLs + sitemap (Brand Guide p.5). Set NEXT_PUBLIC_SITE_URL in production. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.assuredproperties.com.na";
  const now = new Date();
  const statics = ["", "/buy", "/rent", "/sell", "/management", "/about", "/contact", "/privacy"];
  const props = readStore().properties
    .filter(p => p.publication === "published")
    .map(p => ({ url: `${base}/properties/${p.slug}`, lastModified: new Date(p.updatedAt), changeFrequency: "weekly" as const, priority: 0.8 }));
  return [
    ...statics.map((p, i) => ({ url: `${base}${p}`, lastModified: now, changeFrequency: "weekly" as const, priority: i === 0 ? 1 : 0.7 })),
    ...props,
  ];
}
