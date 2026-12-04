import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteInfo } from "@/config/site-info";
import { InnerPage } from "@/components/inner-page";
import { isLocale } from "@/lib/i18n";
import { getSiteEmail, getSiteTelephone, isSiteInfoFilled } from "@/lib/site-contact";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale) || locale !== "fr") return {};
  return pageMetadata(
    "/mentions-legales",
    "Mentions légales | VOXO AI",
    "Informations légales sur l'éditeur du site voxo-ai.ch.",
  );
}

export default async function MentionsLegalesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const email = getSiteEmail();
  const telephone = getSiteTelephone();
  const editorLabel = isSiteInfoFilled(siteInfo.raisonSociale)
    ? siteInfo.raisonSociale.trim()
    : "VOXO AI";

  return (
    <InnerPage
      locale={locale}
      compactTop
      eyebrow="LÉGAL"
      title="Mentions légales"
      text="Informations légales relatives au site voxo-ai.ch."
    >
      <div className="space-y-6 text-zinc-400">
        <p>
          <strong className="text-white">Éditeur :</strong> {editorLabel}
          {isSiteInfoFilled(siteInfo.formeJuridique)
            ? ` — ${siteInfo.formeJuridique.trim()}`
            : " — site voxo-ai.ch"}
        </p>
        {isSiteInfoFilled(siteInfo.ide) ? (
          <p>
            <strong className="text-white">IDE :</strong>{" "}
            {siteInfo.ide.trim()}
          </p>
        ) : null}
        {isSiteInfoFilled(siteInfo.responsable) ? (
          <p>
            <strong className="text-white">Responsable :</strong>{" "}
            {siteInfo.responsable.trim()}
          </p>
        ) : null}
        {(isSiteInfoFilled(siteInfo.adresse) ||
          isSiteInfoFilled(siteInfo.ville)) && (
          <p>
            <strong className="text-white">Adresse :</strong>{" "}
            {[siteInfo.adresse, siteInfo.ville]
              .filter((part) => isSiteInfoFilled(part))
              .map((part) => part.trim())
              .join(", ")}
          </p>
        )}
        <p>
          <strong className="text-white">Contact :</strong>{" "}
          <a href={`mailto:${email}`} className="text-brand-300">
            {email}
          </a>{" "}
          · {telephone}
        </p>
        <p>
          Le site présente les services de consulting et systèmes IA proposés
          par VOXO AI. Les contenus illustratifs (interfaces, schémas) sont des
          exemples et ne constituent pas un engagement contractuel sur une
          intégration spécifique non déployée pour votre compte.
        </p>
      </div>
    </InnerPage>
  );
}