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
    "/agents-ia",
    "Agents IA WhatsApp, appels et rendez-vous | VOXO AI",
    "Un agent IA répond à vos messages et à vos appels, qualifie la demande, prend le rendez-vous et passe la main à votre équipe si besoin.",
  );
}

export default async function AgentsIAPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <>
      <ServicePage
        locale={locale}
        eyebrow="AGENTS IA"
        title="Messagerie, appels et rendez-vous"
        intro="Des agents IA pour répondre aux demandes fréquentes, qualifier et transférer à un humain lorsque c'est nécessaire."
        illustration="agentsN8n"
        sections={[
          {
            title: "Messagerie",
            difficulty:
              "Messages WhatsApp, Instagram ou e-mail sans réponse rapide — clients qui passent ailleurs.",
            solution:
              "Un agent IA répond sur WhatsApp, Instagram, Messenger, SMS et e-mail : il traite les questions fréquentes, récolte les informations utiles et transmet la demande à votre équipe.",
            benefit:
              "Délais de réponse réduits et demandes structurées pour votre équipe.",
          },
          {
            title: "Appels",
            difficulty:
              "Appels manqués ou file d'attente saturée, sans trace exploitable pour le commercial.",
            solution:
              "Un agent vocal décroche, comprend la demande, la qualifie et oriente vers la bonne personne, ou prend directement le rendez-vous.",
            benefit:
              "Les appels non décrochés deviennent des demandes suivies plutôt que des opportunités perdues.",
          },
          {
            title: "Rendez-vous & agendas",
            difficulty:
              "Allers-retours pour fixer un créneau, ou rendez-vous oubliés faute de rappel.",
            solution:
              "Le client réserve son créneau en direct, le rendez-vous s'ajoute à votre agenda (Google Calendar, par exemple) et un rappel part automatiquement.",
            benefit:
              "Un agenda qui se remplit sans allers-retours, et moins de rendez-vous oubliés.",
          },
        ]}
      />
      <div id="rendez-vous" className="sr-only" aria-hidden />
    </>
  );
}
