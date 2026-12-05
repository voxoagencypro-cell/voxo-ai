export type RealisationFormat = "9:16" | "4:5" | "16:9";

export type Realisation = {
  slug: string;
  eyebrow: string;
  name: string;
  text: string;
  tags: string[];
  video: string;
  poster: string;
  format: RealisationFormat;
  hasAudio: boolean;
  featured?: boolean;
  link?: string;
  steps?: string[];
  /** Retirer ou passer à false pour masquer une réalisation (ex. autorisation en attente). */
  visible?: boolean;
};

export const REALISATIONS: Realisation[] = [
  {
    slug: "dayness",
    eyebrow: "SYSTÈME VOXO · INSTITUT DE BEAUTÉ",
    name: "Dayness",
    text: "Nous avons créé sa landing page et son système de robots d'appel : il relance ses clients, rappelle ses prospects et envoie les confirmations et les rappels par SMS. Et nous réalisons ses vidéos publicitaires pour Meta.",
    tags: [
      "Landing page",
      "Robots d'appel",
      "Relances automatiques",
      "SMS de confirmation",
      "Pubs vidéo Meta",
    ],
    video: "/videos/realisations/dayness.mp4",
    poster: "/videos/realisations/dayness.jpg",
    format: "9:16",
    hasAudio: false,
    featured: true,
    steps: [
      "Le robot appelle",
      "Relance des clients",
      "Rappel des prospects",
      "Confirmation par SMS",
    ],
  },
  {
    slug: "ad-trainer-alex",
    eyebrow: "COACH SPORTIF",
    name: "AD TRAINER · Alex",
    text: "Un système VOXO en service : page d'atterrissage, CRM, réservation et paiement en ligne. Et des publicités vidéo Meta réalisées sur ses propres images.",
    tags: ["Système VOXO", "Pubs Meta", "Motion design"],
    video: "/videos/realisations/ad-trainer-alex.mp4",
    poster: "/videos/realisations/ad-trainer-alex.jpg",
    format: "4:5",
    hasAudio: true,
    link: "https://adtrainer.ch",
  },
  {
    slug: "hellofresh-canada",
    eyebrow: "PUBLICITÉ VIDÉO",
    name: "HelloFresh Canada",
    text: "Une vidéo publicitaire en motion design pour Facebook et Instagram, en anglais, avec voix off.",
    tags: ["Motion design", "Voix off", "Meta Ads"],
    video: "/videos/realisations/hellofresh-canada.mp4",
    poster: "/videos/realisations/hellofresh-canada.jpg",
    format: "9:16",
    hasAudio: true,
  },
  {
    slug: "lays-beauty",
    eyebrow: "INSTITUT DE BEAUTÉ · GENÈVE",
    name: "LAYS BEAUTY",
    text: "Nous avons ouvert son nouveau compte Facebook, relié ses comptes et créé sa page. Nous gérons ses comptes et réalisons ses vidéos publicitaires pour vendre ses prestations et louer ses cabines.",
    tags: ["Page Facebook", "Gestion de comptes", "Pubs vidéo Meta"],
    video: "/videos/realisations/lays-beauty.mp4",
    poster: "/videos/realisations/lays-beauty.jpg",
    format: "4:5",
    hasAudio: true,
  },
  {
    slug: "raphael-coaching",
    eyebrow: "COACHING SENIORS · GENÈVE",
    name: "Raphaël Coaching",
    text: "Nous nous occupons de sa fiche Google et avons réalisé une vidéo de démonstration pour présenter son coaching sportif à domicile à ses clients.",
    tags: ["Fiche Google", "Vidéo démo", "Motion design"],
    video: "/videos/realisations/raphael-coaching.mp4",
    poster: "/videos/realisations/raphael-coaching.jpg",
    format: "16:9",
    hasAudio: true,
  },
];

export function getVisibleRealisations(): Realisation[] {
  return REALISATIONS.filter((r) => r.visible !== false);
}

/** Noms affichés dans la bande « ILS NOUS FONT CONFIANCE ». */
export function getTrustBannerNames(): string[] {
  return getVisibleRealisations().map((r) => {
    if (r.slug === "ad-trainer-alex") return "AD TRAINER";
    if (r.slug === "hellofresh-canada") return "HelloFresh Canada";
    return r.name;
  });
}