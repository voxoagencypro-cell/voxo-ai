import Link from "next/link";
import { getDictionary, type Locale } from "@/lib/i18n";
import {
  getOtherServices,
  METHOD_STEPS,
  SERVICES_V2,
  type ServiceSectionV2,
  type ServiceSlug,
} from "@/lib/services-v2";
import { getVisibleRealisations } from "@/lib/realisations";
import { SITE_ORIGIN } from "@/lib/seo";
import { HomeV2Header } from "@/components/home-v2/header";
import { HomeV2Footer } from "@/components/home-v2/footer";
import { HomeV2CtaFinal } from "@/components/home-v2/cta-final";
import { HeroStarBadge } from "@/components/home-v2/stars";
import { SoloSoundProvider } from "@/components/home-v2/solo-sound";
import { homeV2Sora } from "@/components/home-v2/sora-font";
import { HeroCard } from "./hero-card";
import { ServiceRelatedRealisations } from "./service-related-realisations";
import { ServiceIcon } from "./service-icons";
import { ServiceShowcase } from "./service-showcase";
import "../home-v2/home-v2.css";
import "./service-v2.css";

const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/LMBFZMgFRmcr5m6M8";

const HERO_DELAYS = ["vxs-hero-slot--0", "vxs-hero-slot--1", "vxs-hero-slot--2"] as const;

export function ServicePageV2({
  locale,
  slug,
}: {
  locale: Locale;
  slug: ServiceSlug;
}) {
  const service = SERVICES_V2[slug];
  const nav = getDictionary(locale).nav;
  const { before, highlight } = splitTitle(service.title, service.titleHighlight);
  const others = getOtherServices(slug);
  const relatedSlugs = service.relatedRealisations;
  const showRealisations = relatedSlugs.some((s) =>
    getVisibleRealisations().some((r) => r.slug === s),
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
        name: service.breadcrumb,
        item: `${SITE_ORIGIN}/${locale}/${slug}`,
      },
    ],
  };

  return (
    <SoloSoundProvider>
      <div className={`vxs-root vxh-root ${homeV2Sora.className}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJson) }}
        />

        <section className="vxh-section vxh-section--blue vxs-hero">
          <div className="vxh-hero-orbit vxh-hero-orbit--r" aria-hidden />
          <div className="vxh-hero-orbit vxh-hero-orbit--l" aria-hidden />
          <div className="vxh-container">
            <HomeV2Header locale={locale} nav={nav} active={service.navKey} />

            <div className="vxs-hero-grid">
              <div className="vxs-hero-copy vx-anim-up">
                <nav aria-label="Fil d'Ariane" className="vxs-breadcrumb">
                  <Link href={`/${locale}`}>Accueil</Link>
                  <span aria-hidden>›</span>
                  <span className="vxs-breadcrumb-current">{service.breadcrumb}</span>
                </nav>

                <span className="vxh-hero-badge vxs-hero-badge">
                  <span className="vxh-hero-badge-dot">
                    <span className="vxh-pulse-ring" />
                    <span className="vxh-pulse-core" />
                  </span>
                  {service.eyebrow}
                </span>

                <h1 className="vxh-hero-h1">
                  {before}
                  {highlight ? (
                    <span className="vxh-hero-mark vx-anim-mark">{highlight}</span>
                  ) : null}
                </h1>

                <p className="vxh-hero-lead">{service.intro}</p>

                <div className="vxh-cta-row">
                  <Link href={`/${locale}/demo`} className="vxh-btn vxh-btn--hero-primary">
                    Réserver une démo gratuite
                    <ServiceIcon
                      name="arrowRight"
                      size={22}
                      strokeWidth={2.6}
                      color="#0026FC"
                    />
                  </Link>
                  <Link href="#solutions" className="vxs-btn-scroll">
                    <span className="vxs-btn-scroll-icon">
                      <ServiceIcon
                        name="arrowDown"
                        size={18}
                        strokeWidth={2.6}
                        color="#0026FC"
                      />
                    </span>
                    Voir ce que ça change
                  </Link>
                </div>

                <ServiceHeroTrust />
              </div>

              <div className="vxs-hero-visual-wrap">
                <div
                  className="vxs-hero-stack"
                  role="img"
                  aria-label={service.heroAriaLabel}
                >
                  <div className="vxs-hero-stack-glow" aria-hidden />
                  {service.heroCards.map((card, i) => (
                    <div key={card.title} className={`vxs-hero-slot ${HERO_DELAYS[i]}`}>
                      <HeroCard card={card} />
                    </div>
                  ))}
                </div>
                <span className="vxs-hero-fictive">EXEMPLE · DONNÉES FICTIVES</span>
              </div>
            </div>
          </div>
        </section>

        <ServiceShowcase service={service} />

        <section
          id="solutions"
          className="vxh-section vxh-section--white vxh-light vxs-solutions"
        >
          <div className="vxh-container">
            <div className="vxh-section-intro">
              <span className="vxh-eyebrow">CE QUE ÇA CHANGE</span>
              <h2 className="vxh-h2">{service.solutionsTitle}</h2>
              <p className="vxh-lead">
                Pour chaque situation : ce qui se passe aujourd&apos;hui, ce que nous
                mettons en place, et ce que vous y gagnez.
              </p>
            </div>
            <div className="vxs-solution-list">
              {service.sections.map((section, index) => (
                <SolutionArticle
                  key={section.title}
                  section={section}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="vxh-section vxh-section--blue vxs-method">
          <div className="vxh-journey-orbit" aria-hidden />
          <div className="vxh-container">
            <div className="vxh-method-head">
              <div>
                <span className="vxs-method-eyebrow">LA MISE EN PLACE</span>
                <h2 className="vxh-h2">{service.methodTitle}</h2>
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
              {METHOD_STEPS.map((text, i) => {
                const num = String(i + 1).padStart(2, "0");
                const isLast = i === METHOD_STEPS.length - 1;
                return (
                  <div
                    key={text}
                    className={
                      isLast
                        ? "vxh-method-card vxh-method-card--accent vx-tilt"
                        : "vxh-method-card vx-tilt"
                    }
                  >
                    <span className="vxh-method-num">{num}</span>
                    <p>{text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {showRealisations ? (
          <ServiceRelatedRealisations locale={locale} slugs={relatedSlugs} />
        ) : null}

        <section className="vxh-section vxh-section--white vxh-light">
          <div className="vxh-container">
            <div className="vxh-section-intro">
              <span className="vxh-eyebrow">NOS AUTRES SERVICES</span>
              <h2 className="vxh-h2">Tout fonctionne ensemble</h2>
              <p className="vxh-lead">{service.othersIntro}</p>
            </div>
            <div className="vxs-others-grid">
              {others.map((other) => (
                <Link
                  key={other.slug}
                  href={`/${locale}/${other.slug}`}
                  className="vxs-other-card vx-tilt"
                >
                  <span className="vxs-other-icon">
                    <ServiceIcon name={other.card.icon} size={30} strokeWidth={2.1} />
                  </span>
                  <span className="vxs-other-eyebrow">{other.card.eyebrow}</span>
                  <span className="vxs-other-title">{other.card.title}</span>
                  <span className="vxs-other-text">{other.card.text}</span>
                  <span className="vxs-other-cta">Découvrir →</span>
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

export function ServiceHeroTrust() {
  return (
    <div className="vxh-hero-trust">
      <span>✓ Gratuit</span>
      <span>✓ Sans engagement</span>
      <a
        href={GOOGLE_MAPS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="vxs-hero-trust-maps"
      >
        <HeroStarBadge />
        <span>
          <strong>4,5</strong> sur Google · 2 avis
        </span>
      </a>
    </div>
  );
}

function SolutionArticle({
  section,
  index,
}: {
  section: ServiceSectionV2;
  index: number;
}) {
  const num = String(index + 1).padStart(2, "0");

  return (
    <article
      id={section.id}
      className="vxs-solution-article vx-anim-up"
    >
      <div className="vxs-solution-head">
        <span className="vxs-solution-icon">
          <ServiceIcon name={section.icon} size={30} strokeWidth={2.1} />
        </span>
        <div>
          <span className="vxs-solution-num">{num}</span>
          <h3 className="vxs-solution-title">{section.title}</h3>
        </div>
      </div>
      <div className="vxs-psg">
        <div className="vxs-psg-box vxs-psg-box--today">
          <div className="vxs-psg-label vxs-psg-label--muted">
            <span className="vxs-psg-label-icon vxs-psg-label-icon--gray">
              <ServiceIcon name="x" size={13} strokeWidth={3} color="#5B6585" />
            </span>
            AUJOURD&apos;HUI
          </div>
          <p className="vxs-psg-text vxs-psg-text--muted">{section.difficulty}</p>
        </div>
        <div className="vxs-psg-arrow" aria-hidden>
          <span className="vxs-psg-arrow-pill">
            <ServiceIcon name="arrowRight" size={16} strokeWidth={2.6} color="#0026FC" />
          </span>
        </div>
        <div className="vxs-psg-box vxs-psg-box--solution">
          <div className="vxs-psg-label vxs-psg-label--white">
            <span className="vxs-psg-label-icon vxs-psg-label-icon--glass">
              <ServiceIcon name="check" size={13} strokeWidth={3} color="#FFFFFF" />
            </span>
            AVEC VOXO AI
          </div>
          <p className="vxs-psg-text">{section.solution}</p>
        </div>
        <div className="vxs-psg-arrow" aria-hidden>
          <span className="vxs-psg-arrow-pill">
            <ServiceIcon name="arrowRight" size={16} strokeWidth={2.6} color="#0026FC" />
          </span>
        </div>
        <div className="vxs-psg-box vxs-psg-box--benefit">
          <div className="vxs-psg-label vxs-psg-label--green">
            <span className="vxs-psg-label-icon vxs-psg-label-icon--green">
              <ServiceIcon name="trend" size={13} strokeWidth={3} color="#15803D" />
            </span>
            CE QUE VOUS Y GAGNEZ
          </div>
          <p className="vxs-psg-text vxs-psg-text--benefit">{section.benefit}</p>
        </div>
      </div>
    </article>
  );
}

function splitTitle(title: string, highlight: string) {
  const idx = title.indexOf(highlight);
  if (idx === -1) return { before: title, highlight: "" };
  return { before: title.slice(0, idx), highlight };
}