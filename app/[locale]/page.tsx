import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomeV2Page } from "@/components/home-v2/home-v2-page";
import { ProfessionalServiceJsonLd } from "@/components/professional-service-jsonld";
import { isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale) || locale !== "fr") {
    return {};
  }

  return pageMetadata(
    "",
    "VOXO AI | Agence IA : clients, devis et suivi automatisés",
    "Publicité, WhatsApp, appels, rendez-vous, devis et factures : VOXO AI relie tout dans un seul système pour les PME suisses. Démo gratuite.",
  );
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return (
    <>
      {locale === "fr" ? <ProfessionalServiceJsonLd /> : null}
      <HomeV2Page locale={locale} />
    </>
  );
}