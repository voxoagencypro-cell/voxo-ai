import { notFound } from "next/navigation";
import { buildSectorMetadata } from "@/components/sector-landing-page";
import { SectorPageV2 } from "@/components/sector-v2/sector-page-v2";
import { nationalReceptionistLanding } from "@/lib/sector-landings";
import { isLocale, type Locale } from "@/lib/i18n";

const localeCanonical: Record<Locale, string> = {
  fr: "/fr/receptionniste-ia",
  de: "/de/receptionniste-ia",
  en: "/en/receptionniste-ia",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale) || locale !== "fr") {
    return {};
  }
  return buildSectorMetadata(nationalReceptionistLanding);
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const config = {
    ...nationalReceptionistLanding,
    canonicalPath: localeCanonical[locale],
  };

  return <SectorPageV2 locale={locale} config={config} />;
}
