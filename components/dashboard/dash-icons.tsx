/** Icônes du menu de l'espace client (même style que le site : trait arrondi). */
export type DashIconName =
  | "home"
  | "phone"
  | "calendar"
  | "grid"
  | "users"
  | "bot"
  | "chart"
  | "bell"
  | "settings"
  | "inbox";

const PATHS: Record<DashIconName, string[]> = {
  home: ["M3 11l9-7 9 7", "M5 10v10h14V10", "M10 20v-6h4v6"],
  phone: [
    "M6.5 3.5h2.8l1.6 4.2-2.1 1.3a10 10 0 0 0 5.2 5.2l1.3-2.1 4.2 1.6v2.8a2 2 0 0 1-2.1 2A15.5 15.5 0 0 1 4.5 5.6a2 2 0 0 1 2-2.1z",
  ],
  calendar: [
    "M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z",
    "M16 3v4M8 3v4M3 10h18",
    "M9 15l2 2 4-4",
  ],
  grid: [
    "M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z",
    "M16 3v4M8 3v4M3 10h18",
    "M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01",
  ],
  users: [
    "M9 4.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7",
    "M3 20v-1a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v1",
    "M16 4.5a3.5 3.5 0 0 1 0 7",
    "M21 20v-1a5 5 0 0 0-3-4.6",
  ],
  bot: [
    "M6 8h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z",
    "M12 8V4M9.5 4h5",
    "M9 13h.01M15 13h.01",
    "M10 16.5h4",
  ],
  chart: ["M4 20V4", "M4 20h16", "M8 16v-4M12 16V8M16 16v-6"],
  bell: [
    "M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z",
    "M10 20a2 2 0 0 0 4 0",
  ],
  settings: [
    "M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6",
    "M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z",
  ],
  inbox: [
    "M4 13l2.5-8h11L20 13",
    "M4 13v6h16v-6h-5l-1.5 2.5h-3L9 13z",
  ],
};

export function DashIcon({
  name,
  size = 20,
  className = "",
}: {
  name: DashIconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={`shrink-0 ${className}`.trim()}
    >
      {PATHS[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
