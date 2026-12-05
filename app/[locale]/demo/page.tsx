import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DemoRequest } from "../../../components/demo-request";
import { PageHeroV2, PageRootV2 } from "@/components/page-v2/simple-page-v2";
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
    "/demo",
    "Démo gratuite de votre système IA | VOXO AI",
    "Décrivez votre activité : nous vous montrons en direct comment VOXO AI gère vos demandes, rendez-vous, devis et relances. Gratuit, sans engagement.",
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
    <PageRootV2 locale={locale}>
      <PageHeroV2 locale={locale} className="vxp-demo">
        <DemoRequest locale={locale} />
      </PageHeroV2>
    </PageRootV2>
  );
}