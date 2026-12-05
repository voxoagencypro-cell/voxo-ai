import Image from "next/image";
import Link from "next/link";
import { getDictionary, type Locale } from "@/lib/i18n";
import type { SectorLandingConfig } from "@/lib/sector-landings";
import { SECTOR_LINK_ORDER, SECTOR_V2, type SectorV2Extra } from "@/lib/sectors-v2";
import {
  METHOD_STEPS,
  SERVICE_IMAGES,
  SERVICE_ORDER,
  SERVICES_V2,
} from "@/lib/services-v2";
import { getVisibleRealisations } from "@/lib/realisations";
import { SITE_ORIGIN } from "@/lib/seo";
import { HomeV2Header } from "@/components/home-v2/header";
import { HomeV2Footer } from "@/components/home-v2/footer";
import { HomeV2CtaFinal } from "@/components/home-v2/cta-final";
import { SoloSoundProvider } from "@/components/home-v2/solo-sound";
import { homeV2Sora } from "@/components/home-v2/sora-font";
import { ServiceIcon } from "@/components/service-v2/service-icons";
import { ServiceHeroTrust } from "@/components/service-v2/service-page-v2";
import { ServiceRelatedRealisations } from "@/components/service-v2/service-related-realisations";
import "../home-v2/home-v2.css";
import "../service-v2/service-v2.css";
import "./sector-v2.css";

/** Met en valeur la dernière phrase du titre (« … . Moins de no-shows. »). */
function splitHeroTitle(title: string) {
  const idx = title.lastIndexOf(". ");
  if (idx === -1) return { before: title, highlight: "" };
  return { before: title.slice(0, idx + 2), highlight: title.slice(idx + 2) };
}

export function SectorPageV2({
  locale,
  config,
}: {
  locale: Locale;
  config: SectorLandingConfig;
}) {
  const nav = getDictionary(locale).nav;
  const extra: SectorV2Extra = SECTOR_V2[config.slug] ?? {
    label: config.badge,
    heroImage: "crmAcquisition",
    specificsIcons: [],
    related: [],
  };
  const image = SERVICE_IMAGES[extra.heroImage];
  const { before, highlight } = splitHeroTitle(config.heroTitle);
  const showRealisations = extra.related.some((s) =>
    getVisibleRealisations().some((r) => r.slug === s),
  );
  const services = SERVICE_ORDER.map((s) => SERVICES_V2[s]);
  const otherSectors = SECTOR_LINK_ORDER.filter((s) => s !== config.slug).map(
    (s) => ({ slug: s, label: SECTOR_V2[s]?.label ?? s }),
  );

  const breadcrumbJson = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Accueil",
        item: `${SITE_ORIGIN}/${locale}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: extra.label,
        item: `${SITE_ORIGIN}/${locale}/${config.slug}`,
      },
    ],
  };

  return (
    <SoloSoundProvider>
      <div className={`vxs-root vxh-root vxsec-root ${homeV2Sora.className}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJson) }}
        />

        {/* Hero centré */}
        <section className="vxh-section vxh-section--blue vxs-hero vxsec-hero">
          <div className="vxh-hero-orbit vxh-hero-orbit--r" aria-hidden />
          <div className="vxh-hero-orbit vxh-hero-orbit--l" aria-hidden />
          <div className="vxh-container">
            <HomeV2Header locale={locale} nav={nav} />

            <div className="vxsec-hero-center vx-anim-up">
              <nav aria-label="Fil d'Ariane" className="vxs-breadcrumb vxsec-breadcrumb">
                <Link href={`/${locale}`}>Accueil</Link>
                <span aria-hidden>›</span>
                <span className="vxs-breadcrumb-current">{extra.label}</span>
              </nav>

              <span className="vxh-hero-badge vxs-hero-badge">
                <span className="vxh-hero-badge-dot">
                  <span className="vxh-pulse-ring" />
                  <span className="vxh-pulse-core" />
                </span>
                {config.badge.toUpperCase()}
              </span>

              <h1 className="vxh-hero-h1 vxsec-hero-h1">
                {before}
                {highlight ? (
                  <span className="vxh-hero-mark vx-anim-mark">{highlight}</span>
                ) : null}
              </h1>

              <p className="vxh-hero-lead vxsec-hero-lead">{config.heroSubtitle}</p>

              <div className="vxh-cta-row vxh-cta-row--center">
                <Link href={`/${locale}/demo`} className="vxh-btn vxh-btn--hero-primary">
                  Réserver une démo gratuite
                  <ServiceIcon name="arrowRight" size={22} strokeWidth={2.6} color="#0026FC" />
                </Link>
                <Link href="#solution" className="vxs-btn-scroll">
                  <span className="vxs-btn-scroll-icon">
                    <ServiceIcon name="arrowDown" size={18} strokeWidth={2.6} color="#0026FC" />
                  </span>
                  Voir notre solution
                </Link>
              </div>

              <div className="vxsec-hero-trust">
                <ServiceHeroTrust />
              </div>
            </div>
          </div>
        </section>

        {/* Grande illustration qui chevauche le hero */}
        <section className="vxs-showcase vxh-light" aria-label="Aperçu en images">
          <div className="vxh-container">
            <figure className="vxs-showcase-main">
              <div className="vxs-showcase-frame">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="(max-width: 1248px) 100vw, 1152px"
                  className="vxs-showcase-img"
                  priority
                />
              </div>
              <figcaption className="vxs-showcase-caption">{image.caption}</figcaption>
            </figure>
          </div>
        </section>

        {/* Le problème + notre approche */}
        <section className="vxh-section vxh-section--white vxh-light">
          <div className="vxh-container vxsec-problem">
            <div className="vxsec-problem-text">
              <span className="vxh-eyebrow">LE PROBLÈME</span>
              <h2 className="vxh-h2">{config.painTitle}</h2>
              <p className="vxh-lead">{config.painText}</p>
            </div>
            <div className="vxsec-approach-card">
              <span className="vxsec-approach-icon">
                <ServiceIcon name="check" size={26} strokeWidth={2.8} color="#FFFFFF" />
              </span>
              <span className="vxsec-approach-eyebrow">NOTRE APPROCHE</span>
              <p className="vxsec-approach-text">{config.intro}</p>
            </div>
          </div>
        </section>

        {/* Ce que nous mettons en place */}
        <section id="solution" className="vxh-section vxh-section--surface vxh-light vxsec-solution">
          <div className="vxh-container">
            <div className="vxh-section-intro">
              <span className="vxh-eyebrow">NOTRE SOLUTION</span>
              <h2 className="vxh-h2">Ce que nous mettons en place pour votre activité</h2>
            </div>
            <div className="vxsec-specifics-grid">
              {config.sectorSpecifics.map((text, i) => (
                <div key={text} className="vxsec-specific-card vx-tilt">
                  <span className="vxsec-specific-icon">
                    <ServiceIcon
                      name={extra.specificsIcons[i] ?? "check"}
                      size={28}
                      strokeWidth={2.1}
                    />
                  </span>
                  <span className="vxsec-specific-num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Exemples concrets */}
        <section className="vxh-section vxh-section--white vxh-light">
          <div className="vxh-container">
            <div className="vxh-section-intro">
              <span className="vxh-eyebrow">EXEMPLES CONCRETS</span>
              <h2 className="vxh-h2">Ce que ça donne au quotidien</h2>
            </div>
            <div className="vxsec-examples-grid">
              {config.examples.map((text, i) => (
                <div key={text} className="vxsec-example-card">
                  <span className="vxsec-example-label">
                    <ServiceIcon name="bolt" size={14} strokeWidth={2.4} color="#0026FC" />
                    EXEMPLE {i + 1}
                  </span>
                  <p>{text}</p>
                </div>
              ))}
            </div>
            <p className="vxsec-tools-note">
              Nous connectons les outils dont vous avez besoin : Meta, Google,
              WhatsApp, agendas et CRM, selon votre projet.
            </p>
          </div>
        </section>

        {/* La mise en place */}
        <section className="vxh-section vxh-section--blue vxs-method">
          <div className="vxh-journey-orbit" aria-hidden />
          <div className="vxh-container">
            <div className="vxh-method-head">
              <div>
                <span className="vxs-method-eyebrow">LA MISE EN PLACE</span>
                <h2 className="vxh-h2">Comment on met votre système en place</h2>
                <p className="vxh-lead">
                  Quatre étapes claires, sans jargon, de l&apos;analyse à
                  l&apos;amélioration continue.
                </p>
              </div>
              <Link href={`/${locale}/demo`} className="vxh-btn vxh-btn--hero-primary">
                Réserver une démo gratuite
              </Link>
            </div>
            <div className="vxh-method-grid">
              {METHOD_STEPS.map((text, i) => (
                <div
                  key={text}
                  className={
                    i === METHOD_STEPS.length - 1
                      ? "vxh-method-card vxh-method-card--accent vx-tilt"
                      : "vxh-method-card vx-tilt"
                  }
                >
                  <span className="vxh-method-num">{String(i + 1).padStart(2, "0")}</span>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {showRealisations ? (
          <ServiceRelatedRealisations locale={locale} slugs={extra.related} />
        ) : null}

        {/* Les piliers du système */}
        <section className="vxh-section vxh-section--white vxh-light">
          <div className="vxh-container">
            <div className="vxh-section-intro">
              <span className="vxh-eyebrow">NOS SERVICES</span>
              <h2 className="vxh-h2">Les piliers du système VOXO AI</h2>
            </div>
            <div className="vxs-others-grid vxsec-services-grid">
              {services.map((service) => (
                <Link
                  key={service.slug}
                  href={`/${locale}/${service.slug}`}
                  className="vxs-other-card vx-tilt"
                >
                  <span className="vxs-other-icon">
                    <ServiceIcon name={service.card.icon} size={30} strokeWidth={2.1} />
                  </span>
                  <span className="vxs-other-eyebrow">{service.card.eyebrow}</span>
                  <span className="vxs-other-title">{service.card.title}</span>
                  <span className="vxs-other-text">{service.card.text}</span>
                  <span className="vxs-other-cta">Découvrir →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Autres secteurs */}
        <section className="vxh-section vxh-section--surface vxh-light vxsec-sectors">
          <div className="vxh-container">
            <div className="vxh-section-intro">
              <span className="vxh-eyebrow">AUTRES SECTEURS</span>
              <h2 className="vxh-h2">Nous accompagnons aussi</h2>
            </div>
            <div className="vxsec-sector-chips">
              {otherSectors.map((s) => (
                <Link key={s.slug} href={`/${locale}/${s.slug}`} className="vxsec-sector-chip">
                  {s.label}
                  <ServiceIcon name="arrowRight" size={16} strokeWidth={2.6} color="#0026FC" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <HomeV2CtaFinal locale={locale} />
        <HomeV2Footer locale={locale} />
      </div>
    </SoloSoundProvider>
  );
}
