import { Suspense } from "react";
import { notFound } from "next/navigation";
import localFont from "next/font/local";
import { Logo } from "@/components/logo";
import {
  PortailPageIntro,
  PortailTrustSignals,
  PortailValueBullets,
  PortailValuePropositionAside,
} from "@/components/portail-marketing-static";
import { PortailWorkflowCard } from "@/components/portail-workflow-card";
import { ProspectGateForm } from "@/components/prospect-gate-form";
import { VoxoContainer } from "@/components/voxo/container";
import { isLocale, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import "./portail-vx.css";

const sora = localFont({
  src: "../../fonts/sora-variable.woff2",
  display: "swap",
  weight: "400 700",
});

export const metadata = pageMetadata(
  "/portail",
  "VOXO AI | Systèmes IA pour PME : clients, devis et suivi",
  "Publicité, messages, appels, rendez-vous, devis et factures reliés dans un seul système. 4 étapes pour découvrir VOXO AI.",
);

function PortailFormFallback() {
  return (
    <div className="vx-skeleton-card" aria-hidden>
      <div className="h-6 w-2/3 rounded bg-white/20" />
      <div className="mt-4 space-y-3">
        <div className="h-16 rounded-xl bg-white/10" />
        <div className="h-16 rounded-xl bg-white/10" />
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
    <main className={`vx-portail ${sora.className}`}>
      <div className="vx-portail-orbit" aria-hidden />
      <VoxoContainer size="wide" className="vx-portail-inner">
        <div className="vx-logo-wrap">
          <Logo locale={typedLocale} />
        </div>

        <PortailPageIntro />
        <PortailTrustSignals />

        <div className="mt-8 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start lg:gap-10 xl:gap-14">
          <div className="lg:max-w-xl lg:justify-self-end lg:w-full">
            <Suspense fallback={<PortailFormFallback />}>
              <ProspectGateForm locale={typedLocale} />
            </Suspense>
            <div className="vx-mobile-bullets mt-8 lg:hidden">
              <PortailValueBullets className="space-y-3" variant="mobile" />
            </div>
          </div>

          <aside className="mt-10 hidden lg:mt-2 lg:block">
            <PortailValuePropositionAside />
            <PortailWorkflowCard />
          </aside>
        </div>
      </VoxoContainer>
    </main>
  );
}