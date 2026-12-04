"use client";

import {
  ArrowRight,
  CalendarCheck,
  FileText,
  Megaphone,
  MessageSquare,
  PhoneCall,
  Workflow,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import {
  MarketingCard,
  MarketingEyebrow,
  MarketingH1,
  MarketingLead,
  MarketingSection,
  SectionIntro,
} from "@/components/marketing-primitives";
import Image from "next/image";
import { siteInfo } from "@/config/site-info";
import { VoxoIllustration } from "@/components/voxo-illustration";
import { JourneyStrip, WorkflowMockup } from "@/components/workflow-mockup";
import { HomeMarketingFaq } from "@/components/home-marketing-faq";
import { VoxoContainer } from "@/components/voxo/container";
import { isSiteInfoFilled } from "@/lib/site-contact";
import { VOXO_ILLUSTRATIONS } from "@/lib/voxo-marketing-assets";
import type { Locale } from "@/lib/i18n";

const pains = [
  {
    title: "Pas assez de clients",
    text: "Des campagnes Meta et Google qui amènent des demandes concrètes, pas seulement des clics.",
    href: "acquisition-publicite",
    icon: Megaphone,
    highlight: true,
  },
  {
    title: "Messages sans réponse",
    text: "Une réponse immédiate sur WhatsApp, Instagram, Messenger, SMS et e-mail, même en dehors de vos horaires.",
    href: "agents-ia",
    icon: MessageSquare,
  },
  {
    title: "Appels manqués",
    text: "Chaque appel est pris en charge, la demande est notée et les urgences vous sont transmises.",
    href: "agents-ia",
    icon: PhoneCall,
  },
  {
    title: "Rendez-vous à organiser",
    text: "Le client choisit son créneau, reçoit un rappel, et votre agenda se remplit sans allers-retours.",
    href: "agents-ia#rendez-vous",
    icon: CalendarCheck,
  },
  {
    title: "Devis et factures qui traînent",
    text: "Devis relancés, factures suivies, prospects recontactés : plus rien ne tombe entre deux chaises.",
    href: "crm-automatisation#devis-factures",
    icon: FileText,
  },
  {
    title: "Trop de tâches répétitives",
    text: "On repère ce qui vous fait perdre du temps et on l'automatise, en commençant par ce qui rapporte le plus.",
    href: "consulting-ia",
    icon: Workflow,
  },
];

const steps = [
  "Comprendre votre activité et vos difficultés.",
  "Concevoir le système adapté.",
  "Connecter vos outils et automatiser.",
  "Tester, accompagner et améliorer.",
];

const heroAudience =
  "Pour les restaurants, instituts de beauté, garages, artisans, agences immobilières, hôtels et coachs en Suisse.";

function MarketingFinePrint({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-3 text-xs leading-6 text-zinc-500 sm:text-[13px]">
      {children}
    </p>
  );
}

export function MarketingHomePage({ locale }: { locale: Locale }) {
  const demoHref = `/${locale}/demo`;
  const showBehindVoxo =
    isSiteInfoFilled(siteInfo.responsable) && isSiteInfoFilled(siteInfo.ville);
  const behindText = showBehindVoxo
    ? `VOXO AI est une agence basée à ${siteInfo.ville.trim()}, fondée par ${siteInfo.responsable.trim()}. Nous construisons des systèmes simples qui font gagner des clients et du temps aux PME et aux indépendants : publicité, réponses automatiques, rendez-vous, devis et suivi.`
    : "";

  const accompagnementDescription = (
    <>
      Quatre étapes claires, sans jargon — de l&apos;analyse à l&apos;amélioration
      continue.
      {isSiteInfoFilled(siteInfo.delaiMiseEnPlace) ? (
        <span className="mt-2 block text-zinc-300">
          Mise en place en {siteInfo.delaiMiseEnPlace.trim()} en moyenne.
        </span>
      ) : null}
    </>
  );

  return (
    <main className="relative overflow-hidden">
      <section className="hero-noise relative border-b border-white/[0.07] pt-[72px] sm:pt-[78px]">
        <div className="hero-grid absolute inset-0 opacity-90" />
        <VoxoContainer
          size="wide"
          className="relative grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14 lg:py-20"
        >
          <Reveal>
            <MarketingEyebrow>Systèmes IA pour PME et indépendants</MarketingEyebrow>
            <MarketingH1 className="mt-5">
              Ne perdez plus un client parce que vous étiez occupé.
            </MarketingH1>
            <MarketingLead>
              Publicité, messages, appels, rendez-vous, devis et factures : VOXO
              AI relie tout dans un seul système qui répond, relance et organise
              pour vous, et qui vous passe la main quand il faut décider.
            </MarketingLead>
            <MarketingFinePrint>{heroAudience}</MarketingFinePrint>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href={demoHref} className="h-12 px-8">
                Réserver une démo gratuite
              </Button>
              <Button href="#parcours" variant="outline" className="h-12 px-8">
                Voir comment ça marche
              </Button>
            </div>
            <MarketingFinePrint>Gratuit · Sans engagement</MarketingFinePrint>
          </Reveal>

          <Reveal>
            <WorkflowMockup />
          </Reveal>
        </VoxoContainer>
      </section>

      <MarketingSection>
        <SectionIntro
          title="Ce qui vous fait perdre des clients"
          description="Choisissez ce qui vous coûte le plus aujourd'hui : on vous montre comment le régler."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {pains.map(({ title, text, href, icon: Icon, highlight }) => (
            <MarketingCard
              key={title}
              as="a"
              href={`/${locale}/${href}`}
              className={cnHighlight(highlight)}
            >
              <span
                className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${
                  highlight
                    ? "border-brand-400/30 bg-brand-500/15 text-brand-200"
                    : "border-white/10 bg-white/[0.04] text-brand-400"
                }`}
              >
                <Icon size={18} aria-hidden />
              </span>
              <h3 className="mt-4 text-base font-semibold text-white sm:text-[17px]">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-zinc-400">{text}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-300">
                En savoir plus
                <ArrowRight
                  size={15}
                  className="transition group-hover:translate-x-0.5"
                  aria-hidden
                />
              </span>
            </MarketingCard>
          ))}
        </div>
      </MarketingSection>

      <MarketingSection id="parcours" muted className="scroll-mt-24">
        <SectionIntro
          title="Du premier contact au suivi client, sans silos"
          description="Acquisition, réponses, qualification, rendez-vous et CRM dans un seul parcours — avec reprise humaine quand la décision l'exige."
        />
        <JourneyStrip finalStep="Devis & suivi" />
        <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-10">
          <div className="voxo-card p-5 sm:p-6">
            <p className="text-sm leading-7 text-zinc-300">
              Lorsqu&apos;une demande nécessite une décision humaine, elle est
              transmise à la bonne personne avec le contexte utile : historique,
              canal, qualification et prochaines actions.
            </p>
          </div>
          <VoxoIllustration
            asset={VOXO_ILLUSTRATIONS.agentsN8n}
            aspect="aspect-[4/3]"
            showCaption={false}
          />
        </div>
      </MarketingSection>

      <MarketingSection>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div>
            <SectionIntro
              title="Notre accompagnement"
              description={accompagnementDescription}
            />
            <ol className="space-y-3">
              {steps.map((item, i) => (
                <li
                  key={item}
                  className="flex gap-4 rounded-xl border border-white/[0.08] bg-white/[0.025] p-4 sm:p-5"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-sm font-semibold tabular-nums text-brand-200">
                    {i + 1}
                  </span>
                  <p className="text-sm leading-6 text-zinc-200 sm:text-[15px]">
                    {item}
                  </p>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={demoHref} className="h-11 px-7">
                Réserver une démo gratuite
              </Button>
              <Button
                href={`/${locale}/consulting-ia`}
                variant="outline"
                className="h-11 px-7"
              >
                Consulting IA
              </Button>
            </div>
          </div>
          {isSiteInfoFilled(siteInfo.photoEquipe) ? (
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10">
                <Image
                  src={siteInfo.photoEquipe.trim()}
                  alt="Équipe VOXO AI"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </figure>
          ) : (
            <VoxoIllustration
              asset={VOXO_ILLUSTRATIONS.crmVoxo}
              aspect="aspect-[4/3]"
              showCaption={false}
            />
          )}
        </div>
      </MarketingSection>

      <MarketingSection muted>
        <SectionIntro title="Exemple concret : un coach professionnel" />
        <p className="max-w-3xl text-sm leading-7 text-zinc-300 sm:text-base">
          Pour un coach professionnel, nous avons automatisé trois moments clés
          : la prise en charge des prospects qui arrivent en ligne, le suivi
          après l&apos;appel découverte et la planification des séances en
          présentiel.
        </p>
        {isSiteInfoFilled(siteInfo.casClientResultat) ? (
          <p className="mt-5 max-w-3xl text-sm font-medium text-zinc-200 sm:text-base">
            Résultat : {siteInfo.casClientResultat.trim()}
          </p>
        ) : null}
        {isSiteInfoFilled(siteInfo.casClientCitation) ? (
          <blockquote className="mt-5 max-w-3xl border-l-2 border-brand-400/40 pl-4 text-sm italic leading-7 text-zinc-400 sm:text-base">
            {siteInfo.casClientCitation.trim()}
          </blockquote>
        ) : null}
        <div className="mt-8">
          <Button href={demoHref} className="h-11 px-7">
            Réserver une démo gratuite
          </Button>
        </div>
      </MarketingSection>

      {showBehindVoxo ? (
        <MarketingSection>
          <SectionIntro title="Qui est derrière VOXO AI" />
          <div
            className={`grid gap-8 lg:items-center lg:gap-12 ${
              isSiteInfoFilled(siteInfo.photoEquipe)
                ? "lg:grid-cols-2"
                : "max-w-3xl"
            }`}
          >
            <p className="text-sm leading-7 text-zinc-300 sm:text-base">
              {behindText}
            </p>
            {isSiteInfoFilled(siteInfo.photoEquipe) ? (
              <figure>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10">
                  <Image
                    src={siteInfo.photoEquipe.trim()}
                    alt={siteInfo.responsable.trim()}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </figure>
            ) : null}
          </div>
        </MarketingSection>
      ) : null}

      <MarketingSection>
        <HomeMarketingFaq locale={locale} />
      </MarketingSection>

      <MarketingSection className="border-b-0 pb-24" muted>
        <VoxoContainer className="voxo-card flex flex-col items-start gap-6 p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div className="max-w-xl">
            <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
              Prêt à ne plus perdre de clients ?
            </h2>
            <p className="mt-2 text-sm leading-7 text-zinc-400 sm:text-base">
              Montrez-nous comment vous travaillez aujourd&apos;hui : en une
              démo, nous vous montrons ce que VOXO AI peut prendre en charge chez
              vous.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:shrink-0">
            <Button href={demoHref} className="h-11 px-8">
              Réserver une démo gratuite
            </Button>
            <Button
              href={`/${locale}/contact`}
              variant="outline"
              className="h-11 px-8"
            >
              Nous contacter
            </Button>
          </div>
        </VoxoContainer>
      </MarketingSection>
    </main>
  );
}

function cnHighlight(highlight?: boolean) {
  return highlight ? "ring-1 ring-brand-400/20" : undefined;
}