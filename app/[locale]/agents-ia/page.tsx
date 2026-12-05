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
    "/agents-ia",
    "Agents IA WhatsApp, appels et rendez-vous | VOXO AI",
    "Un agent IA répond à vos messages et à vos appels, qualifie la demande, prend le rendez-vous et passe la main à votre équipe si besoin.",
  );
}

export default async function AgentsIAPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <ServicePageV2 locale={locale} slug="agents-ia" />;
}