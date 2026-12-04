import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.voxo-ai.ch";

  const publicRoutes = ["/portail", "/mentions-legales", "/politique-confidentialite"];

  return publicRoutes.map((route) => ({
    url: `${base}/fr${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/portail" ? "weekly" : "monthly",
    priority: route === "/portail" ? 1 : 0.3,
  }));
}