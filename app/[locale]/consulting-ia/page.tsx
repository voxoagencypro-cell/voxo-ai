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
    "/consulting-ia",
    "Consulting IA pour PME : par où commencer ? | VOXO AI",
    "Nous analysons comment vous trouvez, traitez et suivez vos clients, puis nous vous proposons un plan concret, par étapes.",
  );
}

export default async function ConsultingIAPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <ServicePageV2 locale={locale} slug="consulting-ia" />;
}