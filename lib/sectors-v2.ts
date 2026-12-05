import type { ServiceIconName, ServiceImageKey } from "@/lib/services-v2";

/**
 * Compléments visuels des pages secteurs v2. Les textes restent ceux de
 * lib/sector-landings.ts (inchangés) ; ici, seulement l'illustration,
 * les icônes (une par élément de `sectorSpecifics`, dans l'ordre) et les
 * réalisations liées (slugs de lib/realisations.ts).
 */
export type SectorV2Extra = {
  label: string;
  heroImage: ServiceImageKey;
  specificsIcons: ServiceIconName[];
  related: string[];
};

export const SECTOR_V2: Record<string, SectorV2Extra> = {
  "receptionniste-ia": {
    label: "Réceptionniste IA",
    heroImage: "crmAcquisition",
    specificsIcons: ["search", "megaphone", "chat", "phone", "calendar"],
    related: ["dayness"],
  },
  "receptionniste-ia-geneve": {
    label: "Réceptionniste IA Genève",
    heroImage: "agentsN8n",
    specificsIcons: ["search", "megaphone", "chat", "calendar", "users"],
    related: ["dayness"],
  },
  "ia-garage-automobile-geneve": {
    label: "Garages automobiles",
    heroImage: "agentsMessagerie",
    specificsIcons: ["megaphone", "chat", "phone", "calendar", "document"],
    related: ["dayness"],
  },
  "ia-immobilier-geneve": {
    label: "Immobilier",
    heroImage: "acquisitionQualification",
    specificsIcons: ["megaphone", "chat", "phone", "calendar", "users"],
    related: ["ad-trainer-alex"],
  },
  "ia-restaurant-geneve": {
    label: "Restaurants",
    heroImage: "agentsMessagerie",
    specificsIcons: ["megaphone", "chat", "phone", "calendar", "users"],
    related: ["dayness"],
  },
  "ia-salon-coiffure-geneve": {
    label: "Salons de coiffure",
    heroImage: "agentsMessagerie",
    specificsIcons: ["megaphone", "chat", "phone", "calendar", "users"],
    related: ["dayness", "lays-beauty"],
  },
  "ia-institut-beaute-geneve": {
    label: "Instituts de beauté",
    heroImage: "crmVoxo",
    specificsIcons: ["megaphone", "chat", "phone", "calendar", "users"],
    related: ["lays-beauty", "dayness"],
  },
  "ia-coach-sportif-geneve": {
    label: "Coachs sportifs",
    heroImage: "crmAcquisition",
    specificsIcons: ["megaphone", "chat", "calendar", "send"],
    related: ["ad-trainer-alex", "raphael-coaching"],
  },
};

/** Ordre des liens « Nous accompagnons aussi ». */
export const SECTOR_LINK_ORDER = [
  "ia-restaurant-geneve",
  "ia-institut-beaute-geneve",
  "ia-salon-coiffure-geneve",
  "ia-garage-automobile-geneve",
  "ia-immobilier-geneve",
  "ia-coach-sportif-geneve",
  "receptionniste-ia-geneve",
  "receptionniste-ia",
] as const;

export const SECTOR_PATH_SLUGS: readonly string[] = SECTOR_LINK_ORDER;
