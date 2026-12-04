import { siteInfo } from "@/config/site-info";
import { VOXO_BRAND } from "@/lib/brand-assets";
import { isSiteInfoFilled } from "@/lib/site-contact";
import { SITE_ORIGIN } from "@/lib/seo";

export function ProfessionalServiceJsonLd() {
  const payload: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "VOXO AI",
    url: `${SITE_ORIGIN}/fr`,
    logo: `${SITE_ORIGIN}${VOXO_BRAND.logoFull.src}`,
    telephone: "+41795251381",
    areaServed: "CH",
    sameAs: [
      "https://www.instagram.com/voxo_ai/",
      "https://www.linkedin.com/company/voxo-ai/",
    ],
  };

  if (isSiteInfoFilled(siteInfo.email)) {
    payload.email = siteInfo.email.trim();
  }

  if (isSiteInfoFilled(siteInfo.adresse) || isSiteInfoFilled(siteInfo.ville)) {
    payload.address = {
      "@type": "PostalAddress",
      ...(isSiteInfoFilled(siteInfo.adresse) && {
        streetAddress: siteInfo.adresse.trim(),
      }),
      ...(isSiteInfoFilled(siteInfo.ville) && {
        addressLocality: siteInfo.ville.trim(),
      }),
      addressCountry: "CH",
    };
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}