import type { MetadataRoute } from "next";
import { tools } from "@/data/tools";

const base = "https://englishfluencytool.in";
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/tools", "/speaking", "/vocabulary", "/about", "/contact", "/terms"];
  return [...pages.map((path) => ({ url: `${base}${path}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: path === "" ? 1 : 0.7 })), ...tools.map((tool) => ({ url: `${base}/tools/${tool.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 }))];
}
