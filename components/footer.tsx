import { Logo } from "@/components/logo";
import { VoxoContainer } from "@/components/voxo/container";
import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n";
import { siteInfo } from "@/config/site-info";
import {
  getSiteEmail,
  getSiteTelephone,
  isSiteInfoFilled,
} from "@/lib/site-contact";

const genevaSectorLinks: { label: string; slug: string }[] = [
  { label: "Réceptionniste IA Genève", slug: "receptionniste-ia-geneve" },
  { label: "Garages automobiles", slug: "ia-garage-automobile-geneve" },
  { label: "Immobilier", slug: "ia-immobilier-geneve" },
  { label: "Restaurants", slug: "ia-restaurant-geneve" },
  { label: "Salons de coiffure", slug: "ia-salon-coiffure-geneve" },
  { label: "Instituts de beauté", slug: "ia-institut-beaute-geneve" },
  { label: "Coachs sportifs", slug: "ia-coach-sportif-geneve" },
];

export function Footer({
  locale,
  d,
}: {
  locale: Locale;
  d: { text: string; legal: string; privacy: string } | Record<string, unknown>;
}) {
  const copy = d as { text: string; legal: string; privacy: string };
  const nav = getDictionary(locale).nav;
  const email = getSiteEmail();
  const telephone = getSiteTelephone();

  return (
    <footer className="border-t border-white/[0.07] bg-[#02050b]/80 py-14 backdrop-blur-sm">
      <VoxoContainer size="wide">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo locale={locale} placement="footer" />
            <p className="mt-4 max-w-sm text-sm leading-7 text-zinc-500">
              {copy.text}
            </p>
            {isSiteInfoFilled(siteInfo.ville) ? (
              <p className="mt-3 text-sm text-zinc-500">
                Basés à {siteInfo.ville.trim()} · Clients dans toute la Suisse
                romande
              </p>
            ) : null}
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
              Contact
            </p>
            <div className="mt-4 flex flex-col gap-2.5 text-sm text-zinc-500">
              <a
                href={`mailto:${email}`}
                className="transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/50"
              >
                {email}
              </a>
              <a
                href={`tel:${telephone.replace(/\s+/g, "")}`}
                className="transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/50"
              >
                {telephone}
              </a>
              <a
                href={`/${locale}/tarifs`}
                className="transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/50"
              >
                {nav.pricing}
              </a>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
              Secteurs à Genève
            </p>
            <GenevaSectorLinks locale={locale} />
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
              Réseaux
            </p>
            <div className="mt-4 flex flex-col gap-2.5 text-sm text-zinc-500">
              <a
                href="https://www.instagram.com/voxo_ai/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/50"
              >
                Instagram
              </a>
              <a
                href="https://www.linkedin.com/company/voxo-ai/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/50"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/[0.07] pt-6 text-sm text-zinc-600 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-5">
            <a
              href="/login"
              className="hover:text-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/50"
            >
              Espace client
            </a>
            <a
              href={`/${locale}/mentions-legales`}
              className="hover:text-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/50"
            >
              {copy.legal}
            </a>
            <a
              href={`/${locale}/politique-confidentialite`}
              className="hover:text-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/50"
            >
              {copy.privacy}
            </a>
          </div>
          <span>© {new Date().getFullYear()} VOXO AI</span>
        </div>
      </VoxoContainer>
    </footer>
  );
}

function GenevaSectorLinks({ locale }: { locale: Locale }) {
  return (
    <div className="mt-4 flex flex-col gap-2.5 text-sm text-zinc-500">
      {genevaSectorLinks.map(({ label, slug }) => (
        <a
          key={slug}
          href={`/${locale}/${slug}`}
          className="transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/50"
        >
          {label}
        </a>
      ))}
    </div>
  );
}