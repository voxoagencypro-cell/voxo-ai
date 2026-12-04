import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.voxo-ai.ch";

  const marketingRoutes = [
    "",
    "/consulting-ia",
    "/acquisition-publicite",
    "/agents-ia",
    "/crm-automatisation",
    "/demo",
    "/tarifs",
    "/contact",
    "/receptionniste-ia",
    "/politique-confidentialite",
    "/mentions-legales",
  ];

  const mainPages: MetadataRoute.Sitemap = marketingRoutes.map((route) => ({
    url: `${base}/fr${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : route === "/demo" ? "weekly" : route.includes("politique") || route.includes("mentions") ? "monthly" : "weekly",
    priority: route === "" ? 1 : route === "/demo" ? 0.95 : route.includes("politique") || route.includes("mentions") ? 0.3 : 0.85,
  }));

  const localFrPages = [
    "/receptionniste-ia-geneve",
    "/ia-garage-automobile-geneve",
    "/ia-immobilier-geneve",
    "/ia-restaurant-geneve",
    "/ia-salon-coiffure-geneve",
    "/ia-institut-beaute-geneve",
    "/ia-coach-sportif-geneve",
  ];

  const localPages: MetadataRoute.Sitemap = localFrPages.map((route) => ({
    url: `${base}/fr${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  return [...mainPages, ...localPages];
}