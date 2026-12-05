import Link from "next/link";
import { getVisibleRealisations } from "@/lib/realisations";
import type { Locale } from "@/lib/i18n";
import { RealisationCard } from "@/components/home-v2/realisations-section";

export function ServiceRelatedRealisations({
  locale,
  slugs,
}: {
  locale: Locale;
  slugs: string[];
}) {
  const visible = getVisibleRealisations();
  const items = slugs
    .map((slug) => visible.find((r) => r.slug === slug))
    .filter((r): r is NonNullable<typeof r> => Boolean(r));

  if (items.length === 0) return null;

  const eyebrow = items.length > 1 ? "RÉALISATIONS" : "RÉALISATION";

  return (
    <section className="vxh-section vxh-section--surface vxs-realisations">
      <div className="vxh-container">
        <div className="vxs-realisations-head">
          <div className="vxs-realisations-intro">
            <span className="vxh-eyebrow">{eyebrow}</span>
            <h2 className="vxh-h2">Déjà en place chez nos clients</h2>
          </div>
          <Link href={`/${locale}#realisations`} className="vxs-realisations-all">
            Voir toutes nos réalisations →
          </Link>
        </div>

        {items.length === 1 ? (
          <div className="vxs-real-single">
            <RealisationCard item={items[0]} layout="featured" />
          </div>
        ) : (
          <div className="vxs-real-grid--pair">
            {items.map((item) => (
              <RealisationCard key={item.slug} item={item} layout="compact" />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}