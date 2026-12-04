import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteInfo } from "@/config/site-info";
import { InnerPage } from "@/components/inner-page";
import { isLocale } from "@/lib/i18n";
import { getSiteEmail, isSiteInfoFilled } from "@/lib/site-contact";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale) || locale !== "fr") return {};
  return pageMetadata(
    "/politique-confidentialite",
    "Politique de confidentialité | VOXO AI",
    "Comment VOXO AI traite les données transmises via le site voxo-ai.ch.",
  );
}

export default async function PolitiqueConfidentialitePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const email = getSiteEmail();
  const adresseParts = [siteInfo.adresse, siteInfo.ville]
    .filter((part) => isSiteInfoFilled(part))
    .map((part) => part.trim());
  const responsableLine = (() => {
    const name = isSiteInfoFilled(siteInfo.raisonSociale)
      ? siteInfo.raisonSociale.trim()
      : "";
    const addr = adresseParts.length > 0 ? adresseParts.join(", ") : "";
    if (name && addr) return `${name}, ${addr}`;
    if (name) return name;
    if (addr) return addr;
    return null;
  })();

  return (
    <InnerPage
      locale={locale}
      compactTop
      eyebrow="CONFIDENTIALITÉ"
      title="Politique de confidentialité"
      text="Comment VOXO AI traite les données collectées via le site voxo-ai.ch."
    >
      <div className="prose prose-invert max-w-none space-y-6 text-zinc-400">
        {responsableLine ? (
          <p>
            <strong className="text-white">Responsable du traitement :</strong>{" "}
            {responsableLine}
          </p>
        ) : null}
        {/* TODO: préciser les pays d'hébergement (Vercel, Supabase, outils) */}
        <p>
          VOXO AI (voxo-ai.ch) traite les données que vous transmettez via le
          formulaire d&apos;accès, les demandes de contact et de démonstration
          afin de comprendre votre besoin et de vous recontacter.
        </p>
        <p>
          Les données peuvent inclure : identité de contact, coordonnées
          professionnelles, informations sur votre entreprise, priorités
          métier et réponses aux questions du questionnaire.
        </p>
        <p>
          Base légale : intérêt légitime et, le cas échéant, votre consentement
          pour les communications marketing (case facultative, non cochée par
          défaut).
        </p>
        <p>
          Hébergement et outils : les données sont stockées via Supabase et les
          services configurés pour VOXO AI (CRM, automatisations, webhooks).
          Contact :{" "}
          <a
            href={`mailto:${email}`}
            className="text-brand-300 hover:text-white"
          >
            {email}
          </a>
          .
        </p>
        <p>
          Vous pouvez demander l&apos;accès, la rectification ou la suppression
          de vos données en nous écrivant à la même adresse.
        </p>
      </div>
    </InnerPage>
  );
}
