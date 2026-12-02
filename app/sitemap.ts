import type { MetadataRoute } from "next";
import { sets } from "@/data/catalog";

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://scent-discovery-x2nv.vercel.app";
const lastModified = new Date("2026-12-02");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/quiz",
    "/sets",
    "/about",
    "/faq",
    "/shipping",
    "/disclaimer",
    "/preorder",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.7,
  }));

  const setRoutes = sets.map((set) => ({
    url: `${baseUrl}/sets/${set.slug}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...setRoutes];
}
