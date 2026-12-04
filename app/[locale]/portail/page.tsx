import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ProspectGateForm } from "@/components/prospect-gate-form";
import { isLocale } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Voyons ce que l'IA peut faire pour votre entreprise",
  description:
    "4 étapes, moins d'une minute : questionnaire portail VOXO AI. Ensuite, le site s'ouvre pour découvrir comment l'IA peut vous aider.",
  robots: {
    index: false,
    follow: true,
  },
};

export default async function PortailPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return (
    <Suspense
      fallback={
        <main className="grid min-h-screen place-items-center bg-[#02050b] text-zinc-400">
          Chargement…
        </main>
      }
    >
      <ProspectGateForm locale={locale} />
    </Suspense>
  );
}