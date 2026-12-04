import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePage } from "@/components/service-page";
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
    "/crm-automatisation",
    "CRM, devis, factures et relances automatisés | VOXO AI",
    "Fiches clients, devis, factures, relances et rappels de rendez-vous centralisés et automatisés. Plus aucun prospect ni devis oublié.",
  );
}

export default async function CrmPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <ServicePage
      locale={locale}
      eyebrow="CRM & AUTOMATISATION"
      title="Centraliser pour ne rien laisser passer"
      intro="Fiches clients, demandes, échanges, appels, devis et relances : tout au même endroit, à jour automatiquement."
      illustration="crmVoxo"
      sections={[
        {
          title: "Vue client unifiée",
          difficulty:
            "L'historique est éclaté entre messagerie, appels et tableurs — personne n'a la vue complète.",
          solution:
            "Chaque message, appel et rendez-vous arrive automatiquement dans votre CRM ou dans le tableau de bord VOXO AI.",
          benefit:
            "Chaque reprise humaine s'appuie sur le même contexte (conversations, statuts, rendez-vous).",
        },
        {
          title: "Relances et tâches",
          difficulty:
            "Devis en attente ou prospects froids faute de relance systématique.",
          solution:
            "Automatisations pour rappeler, confirmer un rendez-vous ou escalader vers un humain avec le détail du dossier.",
          benefit:
            "Moins d'oublis et un suivi régulier sans multiplier les outils manuels.",
        },
        {
          id: "devis-factures",
          title: "Devis et factures",
          difficulty:
            "Des devis envoyés restent sans réponse, des factures sont payées en retard ou jamais relancées.",
          solution:
            "Suivi des devis et des factures, avec des relances automatiques jusqu'à la signature ou au paiement.",
          benefit:
            "Plus de devis signés, une trésorerie plus régulière, et moins de temps passé à relancer.",
        },
        {
          title: "Intégrations",
          difficulty:
            "Votre CRM actuel n'est pas connecté aux nouveaux canaux ou agents IA.",
          solution:
            "Nous connectons votre CRM actuel à vos nouveaux canaux et agents IA, ou nous vous installons le tableau de bord VOXO AI si vous n'en avez pas.",
          benefit: "Des données à jour partout, sans double saisie.",
        },
      ]}
    />
  );
}