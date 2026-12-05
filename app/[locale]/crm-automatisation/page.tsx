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
    "/crm-automatisation",
    "CRM, devis, factures et relances automatisés | VOXO AI",
    "Fiches clients, devis, factures, relances et rappels de rendez-vous centralisés et automatisés. Plus aucun prospect ni devis oublié.",
  );
}

export default async function CrmPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <ServicePageV2 locale={locale} slug="crm-automatisation" />;
}