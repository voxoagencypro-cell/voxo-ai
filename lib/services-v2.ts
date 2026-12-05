/**
 * Contenu des 4 pages services (design v2).
 * Les textes des sections sont ceux du site actuel (inchangés).
 * Les cartes du haut de page sont des exemples illustratifs, affichés
 * avec la mention « EXEMPLE · DONNÉES FICTIVES ».
 */

export type ServiceIconName =
  | "chat"
  | "phone"
  | "calendar"
  | "megaphone"
  | "document"
  | "bolt"
  | "users"
  | "send"
  | "chart"
  | "plug"
  | "target"
  | "search"
  | "route"
  | "map"
  | "mail";

export type ServiceSlug =
  | "agents-ia"
  | "acquisition-publicite"
  | "crm-automatisation"
  | "consulting-ia";

export type HeroCardChip = { text: string; tone: "green" | "blue" };

export type HeroCard = {
  icon: ServiceIconName;
  tone: "blue" | "green";
  title: string;
  sub: string;
  live?: boolean;
  bubbles?: { from: "client" | "agent"; text: string }[];
  quote?: string;
  chips?: HeroCardChip[];
};

export type ServiceSectionV2 = {
  id?: string;
  icon: ServiceIconName;
  title: string;
  difficulty: string;
  solution: string;
  benefit: string;
};

export type ServiceImageKey =
  | "agentsMessagerie"
  | "agentsN8n"
  | "acquisitionGoogleMeta"
  | "acquisitionQualification"
  | "crmVoxo"
  | "crmAcquisition";

export type ServiceImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

/** Illustrations VOXO AI existantes (public/images/marketing). */
export const SERVICE_IMAGES: Record<ServiceImageKey, ServiceImage> = {
  agentsMessagerie: {
    src: "/images/marketing/voxo-agents-messagerie-appels-rdv.png",
    width: 1942,
    height: 809,
    alt: "Écran VOXO AI : messagerie, appel qualifié et rendez-vous, avec un bouton pour transférer à un conseiller, entouré des icônes WhatsApp, Instagram, e-mail, téléphone et agenda.",
    caption: "Illustration VOXO AI — messagerie, appels et rendez-vous, données fictives",
  },
  agentsN8n: {
    src: "/images/marketing/voxo-agents-n8n.png",
    width: 1942,
    height: 809,
    alt: "Workflow illustratif n8n reliant messages et appels à un agent IA, au CRM, aux rendez-vous, aux relances et à un conseiller humain.",
    caption: "Illustration — exemple de workflow n8n",
  },
  acquisitionGoogleMeta: {
    src: "/images/marketing/voxo-acquisition-google-meta.png",
    width: 1942,
    height: 809,
    alt: "Ordinateur présentant des exemples de publicités Google Ads et Meta Ads pour VOXO AI.",
    caption: "Illustration — exemples de campagnes Google Ads et Meta Ads",
  },
  acquisitionQualification: {
    src: "/images/marketing/voxo-acquisition-qualification-suivi.png",
    width: 1942,
    height: 809,
    alt: "CRM VOXO AI : demandes venues de Meta Ads et Google Ads, qualification et suivi, entouré des icônes Google, Meta, WhatsApp, Instagram, e-mail et téléphone.",
    caption: "Illustration VOXO AI — demandes, qualification et suivi, données fictives",
  },
  crmVoxo: {
    src: "/images/marketing/voxo-crm.png",
    width: 1942,
    height: 809,
    alt: "Ordinateur présentant VOXO AI — CRM avec prospects, fiche client et historique.",
    caption: "Illustration — exemple de CRM, données fictives",
  },
  crmAcquisition: {
    src: "/images/marketing/voxo-crm-acquisition.png",
    width: 1942,
    height: 809,
    alt: "CRM VOXO AI avec contacts, conversation et agenda, entouré des icônes Instagram, WhatsApp, e-mail, Meta, Google et téléphone.",
    caption: "Illustration VOXO AI — exemple de fonctionnement, données fictives",
  },
};

export type ServiceTools = {
  title: string;
  items: { label: string; icon: ServiceIconName }[];
  note: string;
};

export type ServiceV2 = {
  slug: ServiceSlug;
  /** Clé du lien actif dans l'en-tête. */
  navKey: "consulting" | "acquisition" | "agents" | "crm";
  breadcrumb: string;
  eyebrow: string;
  /** H1 complet ; `titleHighlight` est la fin du titre, mise en valeur. */
  title: string;
  titleHighlight: string;
  intro: string;
  heroCards: [HeroCard, HeroCard, HeroCard];
  heroAriaLabel: string;
  /** Illustrations affichées sous le haut de page. */
  showcase: { main: ServiceImageKey; second: ServiceImageKey };
  /** Encadré « Connecté à vos outils » (noms en texte, sans logos). */
  tools: ServiceTools;
  solutionsTitle: string;
  sections: ServiceSectionV2[];
  methodTitle: string;
  /** Slugs de lib/realisations.ts ; section masquée si la liste est vide. */
  relatedRealisations: string[];
  othersIntro: string;
  /** Carte utilisée dans « Nos autres services » des autres pages. */
  card: { eyebrow: string; title: string; text: string; icon: ServiceIconName };
};

export const METHOD_STEPS = [
  "Comprendre votre activité et vos difficultés.",
  "Concevoir le système adapté.",
  "Connecter vos outils et automatiser.",
  "Tester, accompagner et améliorer.",
] as const;

export const SERVICE_ORDER: ServiceSlug[] = [
  "consulting-ia",
  "acquisition-publicite",
  "agents-ia",
  "crm-automatisation",
];

export const SERVICES_V2: Record<ServiceSlug, ServiceV2> = {
  "agents-ia": {
    slug: "agents-ia",
    navKey: "agents",
    breadcrumb: "Agents IA",
    eyebrow: "AGENTS IA",
    title: "Messagerie, appels et rendez-vous",
    titleHighlight: "rendez-vous",
    intro:
      "Des agents IA pour répondre aux demandes fréquentes, qualifier et transférer à un humain lorsque c'est nécessaire.",
    heroAriaLabel:
      "Exemple : l'agent IA répond sur WhatsApp, décroche un appel et confirme un rendez-vous (données fictives)",
    showcase: { main: "agentsMessagerie", second: "agentsN8n" },
    tools: {
      title: "Vos agents IA répondent là où sont vos clients",
      items: [
        { label: "WhatsApp", icon: "chat" },
        { label: "Instagram", icon: "chat" },
        { label: "Messenger", icon: "chat" },
        { label: "SMS", icon: "send" },
        { label: "E-mail", icon: "mail" },
        { label: "Appels", icon: "phone" },
        { label: "Google Calendar", icon: "calendar" },
      ],
      note: "Quand une décision humaine est nécessaire, la demande est transmise à votre équipe avec tout le contexte.",
    },
    heroCards: [
      {
        icon: "chat",
        tone: "green",
        title: "WhatsApp",
        sub: "Répondu par l'agent IA · à l'instant",
        live: true,
        bubbles: [
          { from: "client", text: "Bonjour, vous avez de la place samedi matin ?" },
          { from: "agent", text: "Oui ! Samedi à 10 h ou à 11 h 30, lequel vous arrange ?" },
        ],
      },
      {
        icon: "phone",
        tone: "blue",
        title: "Appel entrant",
        sub: "Décroché par l'agent vocal",
        quote: "« Je voudrais un devis pour des travaux la semaine prochaine. »",
        chips: [
          { text: "Demande qualifiée", tone: "green" },
          { text: "Transmise à votre équipe", tone: "blue" },
        ],
      },
      {
        icon: "calendar",
        tone: "green",
        title: "Rendez-vous confirmé",
        sub: "Samedi · 10 h 00 · ajouté à votre agenda",
        chips: [
          { text: "Rappel SMS la veille", tone: "green" },
          { text: "Google Calendar", tone: "blue" },
        ],
      },
    ],
    solutionsTitle: "Ce que nos agents IA règlent pour vous",
    sections: [
      {
        icon: "chat",
        title: "Messagerie",
        difficulty:
          "Messages WhatsApp, Instagram ou e-mail sans réponse rapide — clients qui passent ailleurs.",
        solution:
          "Un agent IA répond sur WhatsApp, Instagram, Messenger, SMS et e-mail : il traite les questions fréquentes, récolte les informations utiles et transmet la demande à votre équipe.",
        benefit: "Délais de réponse réduits et demandes structurées pour votre équipe.",
      },
      {
        icon: "phone",
        title: "Appels",
        difficulty:
          "Appels manqués ou file d'attente saturée, sans trace exploitable pour le commercial.",
        solution:
          "Un agent vocal décroche, comprend la demande, la qualifie et oriente vers la bonne personne, ou prend directement le rendez-vous.",
        benefit:
          "Les appels non décrochés deviennent des demandes suivies plutôt que des opportunités perdues.",
      },
      {
        id: "rendez-vous",
        icon: "calendar",
        title: "Rendez-vous & agendas",
        difficulty:
          "Allers-retours pour fixer un créneau, ou rendez-vous oubliés faute de rappel.",
        solution:
          "Le client réserve son créneau en direct, le rendez-vous s'ajoute à votre agenda (Google Calendar, par exemple) et un rappel part automatiquement.",
        benefit:
          "Un agenda qui se remplit sans allers-retours, et moins de rendez-vous oubliés.",
      },
    ],
    methodTitle: "Comment on met vos agents IA en place",
    relatedRealisations: ["dayness"],
    othersIntro:
      "Vos agents IA vont encore plus loin quand ils sont reliés à votre publicité et à votre CRM.",
    card: {
      eyebrow: "AGENTS IA",
      title: "Messagerie, appels et rendez-vous",
      text: "Des agents IA pour répondre aux demandes fréquentes, qualifier et transférer à un humain lorsque c'est nécessaire.",
      icon: "chat",
    },
  },

  "acquisition-publicite": {
    slug: "acquisition-publicite",
    navKey: "acquisition",
    breadcrumb: "Acquisition & Publicité",
    eyebrow: "ACQUISITION & PUBLICITÉ",
    title: "De la campagne au client suivi",
    titleHighlight: "client suivi",
    intro:
      "L'acquisition est au cœur de notre approche : campagnes, pages de conversion, qualification des demandes et suivi CRM.",
    heroAriaLabel:
      "Exemple : une campagne Meta Ads amène une demande, qualifiée puis transformée en rendez-vous (données fictives)",
    showcase: { main: "acquisitionGoogleMeta", second: "acquisitionQualification" },
    tools: {
      title: "Vos campagnes, reliées à votre suivi client",
      items: [
        { label: "Meta Ads", icon: "megaphone" },
        { label: "Google Ads", icon: "megaphone" },
        { label: "Facebook", icon: "megaphone" },
        { label: "Instagram", icon: "megaphone" },
        { label: "Pages de destination", icon: "document" },
        { label: "Formulaires", icon: "document" },
        { label: "E-mail", icon: "mail" },
        { label: "CRM", icon: "users" },
      ],
      note: "Chaque demande arrive avec sa source, pour suivre ce que vous apporte chaque campagne.",
    },
    heroCards: [
      {
        icon: "megaphone",
        tone: "blue",
        title: "Campagne Meta Ads",
        sub: "En ligne · Facebook et Instagram",
        live: true,
        quote: "« Offre découverte : réservez votre première séance en ligne. »",
        chips: [{ text: "Ciblage : votre région", tone: "blue" }],
      },
      {
        icon: "target",
        tone: "green",
        title: "Nouvelle demande",
        sub: "Formulaire de la page de destination",
        quote: "« Besoin : un rendez-vous cette semaine, plutôt le soir. »",
        chips: [
          { text: "Demande qualifiée", tone: "green" },
          { text: "Ajoutée au CRM", tone: "blue" },
        ],
      },
      {
        icon: "calendar",
        tone: "green",
        title: "Rendez-vous pris",
        sub: "Après une relance automatique",
        chips: [
          { text: "Prospect suivi", tone: "green" },
          { text: "Source : Meta Ads", tone: "blue" },
        ],
      },
    ],
    solutionsTitle: "Ce que notre acquisition règle pour vous",
    sections: [
      {
        icon: "megaphone",
        title: "Campagnes orientées demandes",
        difficulty:
          "Vous investissez en publicité mais recevez peu de contacts qualifiés, ou du trafic difficile à exploiter.",
        solution:
          "Meta Ads, Google Ads et pages de destination adaptées à votre offre, connectées à vos formulaires et canaux de réponse.",
        benefit:
          "Des demandes mieux ciblées pour votre équipe ou vos agents IA, avec le contexte dès l'entrée.",
      },
      {
        icon: "target",
        title: "Qualification dès l'entrée",
        difficulty:
          "Les leads arrivent sans informations utiles : besoin flou, pas de rappel, perte de temps à trier.",
        solution:
          "Messagerie, appels et formulaires structurés pour collecter besoin, urgence et coordonnées — alimentation du CRM.",
        benefit:
          "Moins de va-et-vient, priorités claires et relances basées sur des données réelles.",
      },
      {
        icon: "chart",
        title: "Suivi commercial",
        difficulty:
          "Les prospects issus de la pub ne sont pas relancés ou disparaissent entre plusieurs outils.",
        solution:
          "Statuts, historique et relances dans le CRM ou le tableau de bord connecté à vos campagnes.",
        benefit:
          "Continuité entre la dépense publicitaire et le suivi commercial, sans trou dans le parcours.",
      },
    ],
    methodTitle: "Comment on lance vos campagnes",
    relatedRealisations: ["lays-beauty", "ad-trainer-alex"],
    othersIntro:
      "Vos campagnes rapportent plus quand chaque demande reçoit une réponse et un suivi.",
    card: {
      eyebrow: "ACQUISITION & PUBLICITÉ",
      title: "De la campagne au client suivi",
      text: "L'acquisition est au cœur de notre approche : campagnes, pages de conversion, qualification des demandes et suivi CRM.",
      icon: "megaphone",
    },
  },

  "crm-automatisation": {
    slug: "crm-automatisation",
    navKey: "crm",
    breadcrumb: "CRM & Automatisation",
    eyebrow: "CRM & AUTOMATISATION",
    title: "Centraliser pour ne rien laisser passer",
    titleHighlight: "ne rien laisser passer",
    intro:
      "Fiches clients, demandes, échanges, appels, devis et relances : tout au même endroit, à jour automatiquement.",
    heroAriaLabel:
      "Exemple : une fiche client à jour, un devis relancé puis signé, une facture payée (données fictives)",
    showcase: { main: "crmVoxo", second: "crmAcquisition" },
    tools: {
      title: "Tout arrive au même endroit",
      items: [
        { label: "WhatsApp", icon: "chat" },
        { label: "Appels", icon: "phone" },
        { label: "E-mail", icon: "mail" },
        { label: "Google Calendar", icon: "calendar" },
        { label: "Devis et factures", icon: "document" },
        { label: "Votre CRM actuel", icon: "plug" },
        { label: "Tableau de bord VOXO AI", icon: "chart" },
      ],
      note: "Si vous avez déjà un CRM, nous le connectons ; sinon, nous vous installons le tableau de bord VOXO AI.",
    },
    heroCards: [
      {
        icon: "users",
        tone: "blue",
        title: "Fiche client · Sophie M.",
        sub: "Historique complet, à jour automatiquement",
        chips: [
          { text: "WhatsApp · demande de devis", tone: "blue" },
          { text: "Appel · rappel planifié", tone: "blue" },
          { text: "Rendez-vous · jeudi 10 h", tone: "green" },
        ],
      },
      {
        icon: "document",
        tone: "blue",
        title: "Devis envoyé",
        sub: "Relance automatique 3 jours après",
        chips: [
          { text: "Relance envoyée", tone: "blue" },
          { text: "Devis signé", tone: "green" },
        ],
      },
      {
        icon: "send",
        tone: "green",
        title: "Facture payée",
        sub: "Rappel de paiement envoyé automatiquement",
        chips: [{ text: "Plus besoin de relancer à la main", tone: "green" }],
      },
    ],
    solutionsTitle: "Ce que votre CRM automatisé règle pour vous",
    sections: [
      {
        icon: "users",
        title: "Vue client unifiée",
        difficulty:
          "L'historique est éclaté entre messagerie, appels et tableurs — personne n'a la vue complète.",
        solution:
          "Chaque message, appel et rendez-vous arrive automatiquement dans votre CRM ou dans le tableau de bord VOXO AI.",
        benefit:
          "Chaque reprise humaine s'appuie sur le même contexte (conversations, statuts, rendez-vous).",
      },
      {
        icon: "send",
        title: "Relances et tâches",
        difficulty: "Devis en attente ou prospects froids faute de relance systématique.",
        solution:
          "Automatisations pour rappeler, confirmer un rendez-vous ou escalader vers un humain avec le détail du dossier.",
        benefit: "Moins d'oublis et un suivi régulier sans multiplier les outils manuels.",
      },
      {
        id: "devis-factures",
        icon: "document",
        title: "Devis et factures",
        difficulty:
          "Des devis envoyés restent sans réponse, des factures sont payées en retard ou jamais relancées.",
        solution:
          "Suivi des devis et des factures, avec des relances automatiques jusqu'à la signature ou au paiement.",
        benefit:
          "Plus de devis signés, une trésorerie plus régulière, et moins de temps passé à relancer.",
      },
      {
        icon: "plug",
        title: "Intégrations",
        difficulty: "Votre CRM actuel n'est pas connecté aux nouveaux canaux ou agents IA.",
        solution:
          "Nous connectons votre CRM actuel à vos nouveaux canaux et agents IA, ou nous vous installons le tableau de bord VOXO AI si vous n'en avez pas.",
        benefit: "Des données à jour partout, sans double saisie.",
      },
    ],
    methodTitle: "Comment on centralise votre suivi client",
    relatedRealisations: ["ad-trainer-alex", "dayness"],
    othersIntro:
      "Votre CRM devient encore plus utile quand il est alimenté par vos campagnes et vos agents IA.",
    card: {
      eyebrow: "CRM & AUTOMATISATION",
      title: "Centraliser pour ne rien laisser passer",
      text: "Fiches clients, demandes, échanges, appels, devis et relances : tout au même endroit, à jour automatiquement.",
      icon: "document",
    },
  },

  "consulting-ia": {
    slug: "consulting-ia",
    navKey: "consulting",
    breadcrumb: "Consulting IA",
    eyebrow: "CONSULTING IA",
    title: "Comprendre votre métier avant la technologie",
    titleHighlight: "avant la technologie",
    intro:
      "Nous analysons comment vous attirez, traitez et suivez les demandes, puis proposons un plan concret — pas une liste d'outils.",
    heroAriaLabel:
      "Exemple : votre parcours client cartographié, un point de blocage repéré et un plan d'action par étapes (données fictives)",
    showcase: { main: "agentsN8n", second: "crmVoxo" },
    tools: {
      title: "Ce que nous analysons avec vous",
      items: [
        { label: "Publicité", icon: "megaphone" },
        { label: "Messages", icon: "chat" },
        { label: "E-mails", icon: "mail" },
        { label: "Appels", icon: "phone" },
        { label: "Rendez-vous", icon: "calendar" },
        { label: "Devis", icon: "document" },
        { label: "Relances", icon: "send" },
      ],
      note: "Le plan d'action couvre l'acquisition, les agents IA, les agendas, le CRM et les automatisations.",
    },
    heroCards: [
      {
        icon: "route",
        tone: "blue",
        title: "Votre parcours client",
        sub: "Cartographié avec vous",
        chips: [
          { text: "Publicité", tone: "blue" },
          { text: "Message", tone: "blue" },
          { text: "Rendez-vous", tone: "blue" },
          { text: "Devis", tone: "blue" },
        ],
      },
      {
        icon: "search",
        tone: "blue",
        title: "Point de blocage repéré",
        sub: "Exemple : appels manqués à midi",
        quote: "« Les demandes arrivent quand l'équipe est occupée. »",
        chips: [{ text: "Priorité n° 1", tone: "green" }],
      },
      {
        icon: "map",
        tone: "green",
        title: "Plan d'action · étape 1",
        sub: "On commence par ce qui rapporte le plus vite",
        chips: [
          { text: "Agent vocal", tone: "blue" },
          { text: "Rappels SMS", tone: "green" },
        ],
      },
    ],
    solutionsTitle: "Ce que notre accompagnement vous apporte",
    sections: [
      {
        icon: "search",
        title: "Analyse des besoins",
        difficulty:
          "Plusieurs canaux (pub, messages, appels) sans vision claire des goulots : délais, rendez-vous manqués, devis en attente.",
        solution:
          "Entretiens et cartographie de votre parcours actuel, avec priorités liées à l'acquisition et au suivi client.",
        benefit: "Décisions basées sur vos contraintes réelles, pas sur une mode technologique.",
      },
      {
        icon: "route",
        title: "Cartographie des tâches",
        difficulty:
          "L'équipe passe trop de temps sur des réponses répétitives ou des relances manuelles.",
        solution:
          "Identification des tâches automatisables et des moments où un humain doit reprendre la main.",
        benefit: "Effort concentré sur les actions à fort impact commercial.",
      },
      {
        icon: "map",
        title: "Plan d'action",
        difficulty:
          "Difficile de savoir par où commencer entre acquisition, agents IA, agendas et CRM.",
        solution:
          "Un plan par étapes : on commence par ce qui rapporte le plus vite, on teste, puis on étend (acquisition, agents IA, agendas, CRM, automatisations).",
        benefit: "Avancement maîtrisé, avec des jalons que vous pouvez valider à chaque étape.",
      },
    ],
    methodTitle: "Comment se passe l'accompagnement",
    relatedRealisations: [],
    othersIntro:
      "Une fois le plan validé, nous mettons en place ce qu'il faut, étape par étape.",
    card: {
      eyebrow: "CONSULTING IA",
      title: "Comprendre votre métier avant la technologie",
      text: "Nous analysons comment vous attirez, traitez et suivez les demandes, puis proposons un plan concret — pas une liste d'outils.",
      icon: "bolt",
    },
  },
};

/** Les 3 autres services, dans l'ordre du menu. */
export function getOtherServices(slug: ServiceSlug): ServiceV2[] {
  return SERVICE_ORDER.filter((s) => s !== slug).map((s) => SERVICES_V2[s]);
}
