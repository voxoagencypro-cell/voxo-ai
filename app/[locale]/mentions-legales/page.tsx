import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteInfo } from "@/config/site-info";
import { InnerPage } from "@/components/inner-page";
import { isLocale } from "@/lib/i18n";
import {
  getSiteEmail,
  getSiteTelephone,
  isSiteInfoFilled,
} from "@/lib/site-contact";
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

function formatAdresse(): string | null {
  const parts = [siteInfo.adresse, siteInfo.ville]
    .filter((part) => isSiteInfoFilled(part))
    .map((part) => part.trim());
  return parts.length > 0 ? parts.join(", ") : null;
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
  const adresse = formatAdresse();
  const raisonSociale = isSiteInfoFilled(siteInfo.raisonSociale)
    ? siteInfo.raisonSociale.trim()
    : "VOXO AI";

  const editorLine = (() => {
    const name = isSiteInfoFilled(siteInfo.raisonSociale)
      ? siteInfo.raisonSociale.trim()
      : "";
    const forme = isSiteInfoFilled(siteInfo.formeJuridique)
      ? siteInfo.formeJuridique.trim()
      : "";
    if (name && forme) return `${name} (${forme})`;
    if (name) return name;
    if (forme) return forme;
    return null;
  })();

  return (
    <InnerPage
      locale={locale}
      compactTop
      eyebrow="LÉGAL"
      title="Mentions légales"
      text="Informations légales relatives au site voxo-ai.ch."
    >
      <div className="space-y-8 text-sm leading-7 text-zinc-400">
        <section className="space-y-3">
          <h2 className="text-base font-semibold text-white">
            Éditeur du site
          </h2>
          {editorLine ? <p>{editorLine}</p> : null}
          {adresse ? <p>{adresse}</p> : null}
          {isSiteInfoFilled(siteInfo.ide) ? (
            <p>
              <span className="text-zinc-300">IDE :</span>{" "}
              {siteInfo.ide.trim()}
            </p>
          ) : null}
          {isSiteInfoFilled(siteInfo.responsable) ? (
            <p>
              <span className="text-zinc-300">
                Responsable de la publication :
              </span>{" "}
              {siteInfo.responsable.trim()}
            </p>
          ) : null}
          <p>
            <span className="text-zinc-300">E-mail :</span>{" "}
            <a href={`mailto:${email}`} className="text-brand-300">
              {email}
            </a>
          </p>
          {isSiteInfoFilled(siteInfo.telephone) ? (
            <p>
              <span className="text-zinc-300">Téléphone :</span>{" "}
              <a
                href={`tel:${telephone.replace(/\s/g, "")}`}
                className="text-brand-300"
              >
                {telephone}
              </a>
            </p>
          ) : null}
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-white">Hébergement</h2>
          <p>Vercel Inc., États-Unis — vercel.com</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-white">
            Propriété intellectuelle
          </h2>
          <p>
            Les textes, visuels et logos de ce site appartiennent à{" "}
            {raisonSociale}, sauf mention contraire. Toute reproduction sans
            autorisation est interdite.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-white">
            Exemples présentés sur le site
          </h2>
          <p>
            Les interfaces, schémas et données présentés sur ce site sont des
            exemples fictifs qui illustrent le fonctionnement des systèmes VOXO
            AI. Le contenu exact de chaque projet (canaux, outils connectés,
            fonctionnalités) est défini dans le devis.
          </p>
        </section>
      </div>
    </InnerPage>
  );
}