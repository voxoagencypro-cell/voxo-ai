"use client";

import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { siteInfo } from "@/config/site-info";
import { SectionIntro } from "@/components/marketing-primitives";
import { isSiteInfoFilled } from "@/lib/site-contact";
import type { Locale } from "@/lib/i18n";

type FaqItem = {
  question: string;
  answer: ReactNode;
};

export function HomeMarketingFaq({ locale }: { locale: Locale }) {
  const tarifsHref = `/${locale}/tarifs`;
  const privacyHref = `/${locale}/politique-confidentialite`;

  const pricingAnswer = isSiteInfoFilled(siteInfo.prixDepart) ? (
    <>
      Chaque système est construit sur mesure. Les projets démarrent à partir de{" "}
      {siteInfo.prixDepart.trim()} CHF, et vous recevez un devis précis et gratuit
      après la démo.{" "}
      <a href={tarifsHref} className="text-brand-300 hover:text-white">
        Voir comment nous construisons nos devis
      </a>
      .
    </>
  ) : (
    <>
      Chaque système est construit sur mesure : vous recevez un devis précis et
      gratuit après la démo, sans engagement.{" "}
      <a href={tarifsHref} className="text-brand-300 hover:text-white">
        Voir comment nous construisons nos devis
      </a>
      .
    </>
  );

  const items: FaqItem[] = [
    { question: "Combien ça coûte ?", answer: pricingAnswer },
  ];

  if (isSiteInfoFilled(siteInfo.delaiMiseEnPlace)) {
    items.push({
      question: "Combien de temps pour la mise en place ?",
      answer: (
        <>
          En général {siteInfo.delaiMiseEnPlace.trim()}, selon le nombre de
          canaux et d&apos;outils à connecter. On commence par ce qui rapporte le
          plus vite.
        </>
      ),
    });
  }

  items.push(
    {
      question: "Est-ce que je dois changer mes outils ?",
      answer:
        "Non. On part de ce que vous utilisez déjà (agenda, e-mail, WhatsApp, CRM) et on connecte ce qui manque. La démo sert justement à voir ce qui est possible avec vos outils.",
    },
    {
      question: "Et si l'IA ne sait pas répondre ?",
      answer:
        "Elle transmet la demande à la bonne personne de votre équipe, avec l'historique et le contexte. Vous gardez toujours la main sur les décisions.",
    },
    {
      question: "Je suis indépendant, est-ce que c'est pour moi ?",
      answer:
        "Oui. C'est même là que le système est le plus utile : quand vous êtes seul, chaque appel manqué ou devis oublié est un client perdu.",
    },
    {
      question: "Où sont mes données ?",
      answer: (
        <>
          Vos données servent uniquement à faire fonctionner votre système. Le
          détail (outils utilisés, hébergement, vos droits) figure dans notre{" "}
          <a href={privacyHref} className="text-brand-300 hover:text-white">
            politique de confidentialité
          </a>
          .
        </>
      ),
    },
  );

  return (
    <>
      <SectionIntro title="Questions fréquentes" />
      <div className="divide-y divide-white/[0.08] rounded-2xl border border-white/[0.08] bg-white/[0.02]">
        {items.map((item) => (
          <details key={item.question} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium text-white transition hover:bg-white/[0.03] sm:px-6 sm:py-5 sm:text-base [&::-webkit-details-marker]:hidden">
              {item.question}
              <ChevronDown
                size={18}
                className="shrink-0 text-zinc-500 transition group-open:rotate-180"
                aria-hidden
              />
            </summary>
            <div className="border-t border-white/[0.06] px-5 pb-5 pt-1 text-sm leading-7 text-zinc-400 sm:px-6 sm:pb-6">
              {item.answer}
            </div>
          </details>
        ))}
      </div>
    </>
  );
}