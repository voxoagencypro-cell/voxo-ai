import type { Metadata } from "next";

const SITE_ORIGIN = "https://www.voxo-ai.ch";

function frCanonicalUrl(path: string): string {
  const normalized = path === "" || path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `${SITE_ORIGIN}/fr${normalized}`;
}

/** Métadonnées SEO pour une page marketing FR (`path` sans préfixe /fr). */
export function pageMetadata(
  path: string,
  title: string,
  description: string,
): Metadata {
  const url = frCanonicalUrl(path);

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        "fr-CH": url,
        "x-default": url,
      },
    },
    openGraph: {
      url,
      title,
      description,
      siteName: "VOXO AI",
      locale: "fr_CH",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export { SITE_ORIGIN };