import type { ServiceIconName } from "@/lib/services-v2";

/**
 * Icônes des pages services v2 (même style que la page d'accueil :
 * trait arrondi, viewBox 24). Chaque pastille de la maquette
 * design/services-v2/maquette-service-agents-ia.html doit en contenir une.
 */
const PATHS: Record<ServiceIconName | UiIconName, string[]> = {
  chat: ["M20 11.5a7.5 7.5 0 0 1-10.9 6.7L4 19.5l1.3-4.6A7.5 7.5 0 1 1 20 11.5z"],
  phone: [
    "M6.5 3.5h2.8l1.6 4.2-2.1 1.3a10 10 0 0 0 5.2 5.2l1.3-2.1 4.2 1.6v2.8a2 2 0 0 1-2.1 2A15.5 15.5 0 0 1 4.5 5.6a2 2 0 0 1 2-2.1z",
  ],
  calendar: [
    "M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z",
    "M16 3v4M8 3v4M3 10h18",
    "M9 15l2 2 4-4",
  ],
  megaphone: [
    "M3 10.5v3a1 1 0 0 0 1 1h2.5L12 18V6L6.5 9.5H4a1 1 0 0 0-1 1z",
    "M15.5 9.5a3.5 3.5 0 0 1 0 5",
    "M18.5 7a7 7 0 0 1 0 10",
  ],
  document: ["M7 3h7l5 5v13H7z", "M14 3v5h5", "M10 13h6M10 17h4"],
  bolt: ["M13 2L4 14h7l-1 8 9-12h-7l1-8z"],
  users: [
    "M9 4.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7",
    "M3 20v-1a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v1",
    "M16 4.5a3.5 3.5 0 0 1 0 7",
    "M21 20v-1a5 5 0 0 0-3-4.6",
  ],
  send: ["M3 20l18-8L3 4v6l12 2-12 2z"],
  chart: ["M3 17l6-6 4 4 8-8", "M14 7h7v7"],
  plug: ["M9 2v6M15 2v6", "M6 8h12v4a6 6 0 0 1-12 0z", "M12 18v4"],
  target: [
    "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18",
    "M12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10",
    "M12 11.5a.5.5 0 1 0 0 1a.5.5 0 1 0 0-1",
  ],
  search: ["M11 4a7 7 0 1 0 0 14a7 7 0 1 0 0-14", "M20 20l-4-4"],
  route: [
    "M6 19a2 2 0 1 0 0-4a2 2 0 1 0 0 4",
    "M18 9a2 2 0 1 0 0-4a2 2 0 1 0 0 4",
    "M8 17h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7",
  ],
  map: ["M4 6l5-2 6 2 5-2v14l-5 2-6-2-5 2z", "M9 4v14", "M15 6v14"],
  mail: [
    "M4.5 5.5h15a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17V7a1.5 1.5 0 0 1 1.5-1.5z",
    "M3.5 7l8.5 6 8.5-6",
  ],
  check: ["M5 12.5l4.5 4.5L19 7"],
  x: ["M7 7l10 10M17 7L7 17"],
  arrowRight: ["M5 12h14", "M13 6l6 6-6 6"],
  arrowDown: ["M12 5v14", "M6 13l6 6 6-6"],
  trend: ["M4 16l5-5 4 4 7-7", "M14 8h6v6"],
};

/** Petites icônes d'interface (étiquettes, flèches, boutons). */
export type UiIconName = "check" | "x" | "arrowRight" | "arrowDown" | "trend";

export function ServiceIcon({
  name,
  size = 24,
  color = "#FFFFFF",
  strokeWidth = 2.2,
}: {
  name: ServiceIconName | UiIconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
