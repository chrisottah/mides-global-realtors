import type { MetadataRoute } from "next";
import { getAllPropertySlugs } from "@/lib/sanity";

export const revalidate = 3600;

const siteUrl = (process.env.NEXT_PUBLIC_BASE_URL || "https://midesglobalrealtors.com").replace(/\/$/, "");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await getAllPropertySlugs().catch(() => []);
  const pages = ["", "/properties", "/services", "/about", "/contact"];
  return [...pages, ...slugs.map((s) => `/properties/${s}`)].map((path) => ({
    url: `${siteUrl}${path}`,
  }));
}
