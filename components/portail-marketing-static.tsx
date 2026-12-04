import type { ReactNode } from "react";
import { CalendarCheck, FileText, MessageCircle } from "lucide-react";

export const PORTAIL_VALUE_BULLETS = [
  {
    text: "Répond à vos messages et à vos appels, même quand vous êtes occupé",
    Icon: MessageCircle,
  },
  {
    text: "Remplit votre agenda et relance vos prospects",
    Icon: CalendarCheck,
  },
  {
    text: "Suit vos devis et vos factures",
    Icon: FileText,
  },
] as const;

export function PortailPageIntro() {
  return (
    <>
      <h1 className="vx-h1">
        Voyons ce que l&apos;IA peut faire pour{" "}
        <span className="vx-h1-highlight">votre entreprise</span>
      </h1>
      <p className="vx-intro-lead">
        4 étapes, moins d&apos;une minute. Ensuite, le site s&apos;ouvre et vous
        découvrez comment VOXO AI peut vous aider.
      </p>
    </>
  );
}

function TrustIcon({ children }: { children: ReactNode }) {
  return (
    <span
      className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center opacity-90"
      aria-hidden
    >
      {children}
    </span>
  );
}

export function PortailTrustSignals() {
  return (
    <ul className="vx-trust-list">
      <li className="vx-trust-pill">
        <TrustIcon>
          <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
        </TrustIcon>
        Moins d&apos;une minute
      </li>
      <li className="vx-trust-pill">
        <TrustIcon>
          <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5" stroke="currentColor" strokeWidth="2">
            <rect x="5" y="11" width="14" height="10" rx="2" />
            <path d="M8 11V8a4 4 0 0 1 8 0v3" />
          </svg>
        </TrustIcon>
        Réponses confidentielles
      </li>
      <li className="vx-trust-pill">
        <TrustIcon>
          <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="9" />
            <path d="M8 14s1.5 2 4 2 4-2 4-2" />
            <circle cx="9" cy="10" r="1" fill="currentColor" stroke="none" />
            <circle cx="15" cy="10" r="1" fill="currentColor" stroke="none" />
          </svg>
        </TrustIcon>
        Sans engagement
      </li>
    </ul>
  );
}

export function PortailValueBullets({
  className,
  variant = "mobile",
}: {
  className?: string;
  variant?: "mobile" | "aside";
}) {
  return (
    <ul className={className}>
      {PORTAIL_VALUE_BULLETS.map(({ text, Icon }) => (
        <li key={text} className="vx-aside-line">
          {variant === "aside" && (
            <span className="vx-aside-icon-tile">
              <Icon size={24} strokeWidth={2.25} aria-hidden />
            </span>
          )}
          {variant === "mobile" && (
            <span
              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/80"
              aria-hidden
            />
          )}
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}

export function PortailValuePropositionAside() {
  return (
    <>
      <p className="vx-aside-title">Ce que VOXO AI fait pour vous</p>
      <PortailValueBullets
        className="mt-4 space-y-3"
        variant="aside"
      />
    </>
  );
}