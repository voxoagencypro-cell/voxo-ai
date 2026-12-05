import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { SimplePageV2 } from "@/components/page-v2/simple-page-v2";
import { ServiceIcon } from "@/components/service-v2/service-icons";
import type { ServiceIconName } from "@/lib/services-v2";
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
    "/tarifs",
    "Tarifs : un devis sur mesure pour votre système IA | VOXO AI",
    "Consulting et cadrage, mise en place, accompagnement continu : comment nous construisons votre devis. Démo gratuite et sans engagement.",
  );
}

const pillars: { title: string; icon: ServiceIconName; items: string[] }[] = [
  {
    title: "Consulting & cadrage",
    icon: "search",
    items: [
      "Analyse de vos canaux et de vos processus",
      "Priorisation des leviers (acquisition, agents, CRM)",
      "Feuille de route par phases, sans engagement sur des prix fixes",
    ],
  },
  {
    title: "Mise en place du système",
    icon: "plug",
    items: [
      "Configuration des agents messagerie et vocaux",
      "Connexion de vos agendas, campagnes publicitaires et CRM",
      "Tests, formation et ajustements",
    ],
  },
  {
    title: "Accompagnement continu",
    icon: "chart",
    items: [
      "Optimisation des campagnes et des parcours",
      "Évolution des automatisations et relances",
      "Support et revues régulières",
    ],
  },
];

export default async function TarifsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <SimplePageV2
      locale={locale}
      breadcrumb="Tarifs"
      eyebrow="ACCOMPAGNEMENT"
      title="Un devis adapté à votre système IA"
      text="Chaque entreprise combine des briques différentes (publicité, messagerie, appels, agendas, CRM). Nous établissons une proposition sur mesure après avoir compris votre contexte — sans grille tarifaire affichée ni prix inventés."
    >
      <div className="vxp-note">
        <span className="vxp-note-icon">
          <ServiceIcon name="document" size={20} strokeWidth={2.2} color="#0026FC" />
        </span>
        <p style={{ margin: 0 }}>
          Les montants dépendent du périmètre (nombre de canaux, volume de
          demandes, intégrations, accompagnement). Aucun paiement en ligne n&apos;est
          requis à ce stade : la prochaine étape est un échange ou une démo
          gratuite.
        </p>
      </div>

      <div className="vxp-pillars">
        {pillars.map((block, i) => {
          const accent = i === pillars.length - 1;
          return (
            <article
              key={block.title}
              className={accent ? "vxp-pillar vxp-pillar--accent vx-tilt" : "vxp-pillar vx-tilt"}
            >
              <span className="vxp-pillar-icon">
                <ServiceIcon name={block.icon} size={28} strokeWidth={2.1} />
              </span>
              <span className="vxp-pillar-num">{String(i + 1).padStart(2, "0")}</span>
              <h2>{block.title}</h2>
              <ul>
                {block.items.map((item) => (
                  <li key={item}>
                    <ServiceIcon
                      name="check"
                      size={18}
                      strokeWidth={2.8}
                      color={accent ? "#FFFFFF" : "#22C55E"}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>

      <div className="vxp-actions">
        <Link href={`/${locale}/demo`} className="vxh-btn vxh-btn--gradient">
          Réserver une démo gratuite
        </Link>
        <Link href={`/${locale}/contact`} className="vxp-btn-outline">
          Demander un devis
        </Link>
      </div>
    </SimplePageV2>
  );
}
