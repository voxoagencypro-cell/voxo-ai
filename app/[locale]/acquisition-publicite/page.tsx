import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePageV2 } from "@/components/service-v2/service-page-v2";
import { isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale) || locale !== "fr") return {};
  return pageMetadata(
    "/acquisition-publicite",
    "Publicité Meta et Google Ads pour PME | VOXO AI",
    "Campagnes Meta Ads et Google Ads, pages de conversion et suivi des prospects jusqu'au rendez-vous. Des demandes qualifiées, pas seulement des clics.",
  );
}

export default async function AcquisitionPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <ServicePageV2 locale={locale} slug="acquisition-publicite" />;
}