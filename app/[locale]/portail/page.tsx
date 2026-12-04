import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Logo } from "@/components/logo";
import {
  PortailPageIntro,
  PortailTrustSignals,
  PortailValueBullets,
  PortailValuePropositionAside,
} from "@/components/portail-marketing-static";
import { ProspectGateForm } from "@/components/prospect-gate-form";
import { VoxoContainer } from "@/components/voxo/container";
import { WorkflowMockup } from "@/components/workflow-mockup";
import { isLocale, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "/portail",
  "VOXO AI | Systèmes IA pour PME : clients, devis et suivi",
  "Publicité, messages, appels, rendez-vous, devis et factures reliés dans un seul système. 4 étapes pour découvrir VOXO AI.",
);

function PortailFormFallback() {
  return (
    <div className="voxo-card mt-5 animate-pulse p-5 sm:p-6" aria-hidden>
      <div className="h-6 w-2/3 rounded bg-white/10" />
      <div className="mt-4 space-y-3">
        <div className="h-10 rounded bg-white/5" />
        <div className="h-10 rounded bg-white/5" />
        <div className="h-10 rounded bg-white/5" />
      </div>
    </div>
  );
}

export default async function PortailPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const typedLocale = locale as Locale;

  return (
    <main className="hero-noise relative min-h-screen bg-[#02050b] py-5 sm:py-8">
      <VoxoContainer size="wide" className="relative">
        <div className="flex justify-center">
          <Logo locale={typedLocale} />
        </div>

        <PortailPageIntro />
        <PortailTrustSignals />

        <div className="mt-8 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start lg:gap-10 xl:gap-14">
          <div className="lg:max-w-xl lg:justify-self-end lg:w-full">
            <Suspense fallback={<PortailFormFallback />}>
              <ProspectGateForm locale={typedLocale} />
            </Suspense>
            <div className="mt-8 lg:hidden">
              <PortailValueBullets className="space-y-3" />
            </div>
          </div>

          <aside className="mt-10 hidden lg:mt-2 lg:block">
            <PortailValuePropositionAside />
            <div className="mt-6">
              <WorkflowMockup />
            </div>
          </aside>
        </div>
      </VoxoContainer>
    </main>
  );
}