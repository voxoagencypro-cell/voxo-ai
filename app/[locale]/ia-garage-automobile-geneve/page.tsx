import { notFound } from "next/navigation";
import { buildSectorMetadata } from "@/components/sector-landing-page";
import { SectorPageV2 } from "@/components/sector-v2/sector-page-v2";
import { sectorLandings } from "@/lib/sector-landings";
import { isLocale } from "@/lib/i18n";

const config = sectorLandings["ia-garage-automobile-geneve"];

export const metadata = buildSectorMetadata(config);

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <SectorPageV2 locale={locale} config={config} />;
}
