import type { ReactNode } from "react";

export const PORTAIL_VALUE_BULLETS = [
  "Répond à vos messages et à vos appels, même quand vous êtes occupé",
  "Remplit votre agenda et relance vos prospects",
  "Suit vos devis et vos factures",
] as const;

export function PortailPageIntro() {
  return (
  <>
      <h1 className="mx-auto mt-4 max-w-2xl text-center text-lg font-semibold tracking-tight sm:text-2xl">
        Voyons ce que l&apos;IA peut faire pour votre entreprise
      </h1>
      <p className="mx-auto mt-2 max-w-xl text-center text-sm leading-relaxed text-zinc-400 sm:text-base">
        4 étapes, moins d&apos;une minute. Ensuite, le site s&apos;ouvre et vous
        découvrez comment VOXO AI peut vous aider.
      </p>
    </>
  );
}

function TrustIcon({ children }: { children: ReactNode }) {
  return (
    <span
      className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center text-brand-300"
      aria-hidden
    >
      {children}
    </span>
  );
}

export function PortailTrustSignals() {
  return (
    <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-zinc-400 sm:text-sm">
      <li className="flex items-center gap-1.5">
        <TrustIcon>
          <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
        </TrustIcon>
        Moins d&apos;une minute
      </li>
      <li className="hidden text-zinc-600 sm:inline" aria-hidden>
        ·
      </li>
      <li className="flex items-center gap-1.5">
        <TrustIcon>
          <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5" stroke="currentColor" strokeWidth="2">
            <rect x="5" y="11" width="14" height="10" rx="2" />
            <path d="M8 11V8a4 4 0 0 1 8 0v3" />
          </svg>
        </TrustIcon>
        Réponses confidentielles
      </li>
      <li className="hidden text-zinc-600 sm:inline" aria-hidden>
        ·
      </li>
      <li className="flex items-center gap-1.5">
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

export function PortailValueBullets({ className }: { className?: string }) {
  return (
    <ul className={className}>
      {PORTAIL_VALUE_BULLETS.map((text) => (
        <li
          key={text}
          className="flex gap-2.5 text-sm leading-relaxed text-zinc-300"
        >
          <span
            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400"
            aria-hidden
          />
          {text}
        </li>
      ))}
    </ul>
  );
}

export function PortailValuePropositionAside() {
  return (
    <>
      <p className="text-lg font-semibold text-zinc-100">
        Ce que VOXO AI fait pour vous
      </p>
      <PortailValueBullets className="mt-4 space-y-3" />
    </>
  );
}