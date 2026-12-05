import Link from "next/link";
import { getDictionary, type Locale } from "@/lib/i18n";
import {
  HOME_V2_JOURNEY_STEPS,
  HOME_V2_METHOD_STEPS,
  HOME_V2_PAINS,
  HOME_V2_SECTORS,
} from "@/lib/home-v2-content";
import { getTrustBannerNames } from "@/lib/realisations";
import { homeV2Sora } from "./sora-font";
import { HomeV2Header } from "./header";
import { HeroPhone } from "./hero-phone";
import { ReelSceneSection } from "./reel-scene";
import { RealisationsSection } from "./realisations-section";
import { HomeV2Faq } from "./faq";
import { HomeV2Footer } from "./footer";
import { HeroStarBadge, StarRating } from "./stars";
import { SoloSoundProvider } from "./solo-sound";
import {
  CtaDecoChatIcon,
  CtaDecoCheckIcon,
  HandoffIcon,
  JOURNEY_ICONS,
  PAIN_ICONS,
} from "./icons";
import "./home-v2.css";

const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/LMBFZMgFRmcr5m6M8";

export function HomeV2Page({ locale }: { locale: Locale }) {
  const nav = getDictionary(locale).nav;
  const trustNames = getTrustBannerNames();

  return (
    <SoloSoundProvider>
      <div className={`vxh-root ${homeV2Sora.className}`}>
        <section className="vxh-hero">
          <div className="vxh-hero-orbit vxh-hero-orbit--r" aria-hidden />
          <div className="vxh-hero-orbit vxh-hero-orbit--l" aria-hidden />
          <div className="vxh-container vxh-hero-inner">
            <HomeV2Header locale={locale} nav={nav} />
            <div className="vxh-hero-grid">
              <div className="vxh-hero-copy vx-anim-up">
                <span className="vxh-hero-badge">
                  <span className="vxh-hero-badge-dot">
                    <span className="vxh-pulse-ring" />
                    <span className="vxh-pulse-core" />
                  </span>
                  SYSTÈMES IA POUR PME ET INDÉPENDANTS
                </span>
                <h1 className="vxh-hero-h1">
                  Ne perdez plus un client parce que vous étiez{" "}
                  <span className="vxh-hero-mark vx-anim-mark">occupé.</span>
                </h1>
                <p className="vxh-hero-lead">
                  Publicité, messages, appels, rendez-vous, devis et factures : VOXO AI relie tout dans un seul système qui répond, relance et organise pour vous, et qui vous passe la main quand il faut décider.
                </p>
                <p className="vxh-hero-sub">
                  Pour les restaurants, instituts de beauté, garages, artisans, agences immobilières, hôtels et coachs en Suisse.
                </p>
                <div className="vxh-cta-row">
                  <Link href={`/${locale}/demo`} className="vxh-btn vxh-btn--hero-primary">
                    Réserver une démo gratuite
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0026FC" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M5 12h14" />
                      <path d="M13 6l6 6-6 6" />
                    </svg>
                  </Link>
                  <Link href="#parcours" className="vxh-btn vxh-btn--hero-secondary">
                    <span className="vxh-play-icon" aria-hidden>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="#0026FC">
                        <path d="M8 5.5v13l11-6.5z" />
                      </svg>
                    </span>
                    Voir comment ça marche
                  </Link>
                </div>
                <HeroTrustBadges />
              </div>
              <div className="vxh-hero-visual">
                <HeroPhone />
              </div>
            </div>
          </div>
        </section>

        <section id="avis" className="vxh-reviews" aria-label="Avis Google">
          <div className="vxh-container vxh-reviews-grid">
            <div className="vxh-review-score-card">
              <span className="vxh-review-score-label">AVIS GOOGLE</span>
              <div className="vxh-review-score-row">
                <span className="vxh-review-score-num">4,5</span>
                <span className="vxh-review-score-denom">/ 5</span>
              </div>
              <StarRating rating={4.5} size={22} />
              <p className="vxh-review-score-note">Note moyenne sur 2 avis Google</p>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="vxh-review-maps-link"
              >
                Voir les avis sur Google →
              </a>
            </div>
            <figure className="vxh-review-card">
              <StarRating rating={5} />
              <blockquote>
                « Super professionnel, mise en place des système rapidement, et ça marche, merci Voxo »
              </blockquote>
              <figcaption>
                <span className="vxh-review-avatar vxh-review-avatar--h">H</span>
                <span>
                  <span className="vxh-review-name">Helvetlead outdoor</span>
                  <span className="vxh-review-source">Avis Google</span>
                </span>
              </figcaption>
            </figure>
            <figure className="vxh-review-card">
              <StarRating rating={4} />
              <blockquote>
                « Très bon travail, j&apos;ai travaillé avec eux pour mon salon de beauté. Je recommande ! »
              </blockquote>
              <figcaption>
                <span className="vxh-review-avatar vxh-review-avatar--a">A</span>
                <span>
                  <span className="vxh-review-name">Amanda C.</span>
                  <span className="vxh-review-source">Avis Google</span>
                </span>
              </figcaption>
            </figure>
          </div>
          <TrustBanner names={trustNames} />
        </section>

        <section className="vxh-section vxh-section--white vxh-light">
          <div className="vxh-container">
            <ProblemeSection locale={locale} />
          </div>
        </section>

        <section id="parcours" className="vxh-section vxh-section--blue vxh-journey">
          <div className="vxh-journey-orbit" aria-hidden />
          <div className="vxh-container">
            <JourneySection />
          </div>
        </section>

        <section className="vxh-section vxh-section--white vxh-light vxh-marquee-section">
          <div className="vxh-container">
            <h2 className="vxh-moment-title">
              Pendant que vous travaillez,{" "}
              <span className="vxh-moment-gradient">VOXO AI répond.</span>
            </h2>
            <p className="vxh-lead vxh-moment-lead">
              Messages, appels, rendez-vous et relances : votre système travaille le soir, le week-end et pendant vos rendez-vous.
            </p>
          </div>
          <Marquee sectors={[...HOME_V2_SECTORS]} />
        </section>

        <ReelSceneSection locale={locale} />

        <MethodSection locale={locale} />

        <RealisationsSection />

        <HomeV2Faq />

        <CtaSection locale={locale} />

        <HomeV2Footer locale={locale} />
      </div>
    </SoloSoundProvider>
  );
}

function HeroTrustBadges() {
  return (
    <div className="vxh-hero-trust">
      <span>✓ Gratuit</span>
      <span>✓ Sans engagement</span>
      <a href="#avis" className="vxh-hero-google">
        <HeroStarBadge />
        <span>
          <strong>4,5</strong> sur Google · 2 avis
        </span>
      </a>
    </div>
  );
}

function TrustBanner({ names }: { names: string[] }) {
  return (
    <div className="vxh-container vxh-trust-banner vxh-light">
      <span className="vxh-trust-label">ILS NOUS FONT CONFIANCE</span>
      {names.map((name, i) => (
        <span key={name} style={{ display: "contents" }}>
          {i > 0 ? <span className="vxh-trust-dot" aria-hidden /> : null}
          <span className="vxh-trust-name">{name}</span>
        </span>
      ))}
      <a href="#realisations" className="vxh-trust-link">
        Voir nos réalisations →
      </a>
    </div>
  );
}

function ProblemeSection({ locale }: { locale: Locale }) {
  return (
    <>
      <div className="vxh-section-intro">
        <span className="vxh-eyebrow">LE PROBLÈME</span>
        <h2 className="vxh-h2">Ce qui vous fait perdre des clients</h2>
        <p className="vxh-lead">
          Choisissez ce qui vous coûte le plus aujourd&apos;hui : on vous montre comment le régler.
        </p>
      </div>
      <div className="vxh-pains-grid">
        {HOME_V2_PAINS.map((pain, i) => {
          const PainIcon = PAIN_ICONS[i];
          return (
          <div
            key={pain.title}
            className="vx-anim-up"
            style={{ animationDelay: `${0.05 + i * 0.1}s` }}
          >
            <div className="vxh-pain-card vx-tilt">
              <span className="vxh-pain-icon" aria-hidden>
                {PainIcon ? <PainIcon /> : null}
              </span>
              <h3>{pain.title}</h3>
              <p>{pain.text}</p>
              <Link href={`/${locale}/${pain.href}`} className="vxh-pain-link">
                En savoir plus →
              </Link>
            </div>
          </div>
          );
        })}
      </div>
    </>
  );
}

function JourneySection() {
  return (
    <>
      <div className="vxh-journey-head">
        <span className="vxh-eyebrow vxh-eyebrow--on-blue">LE SYSTÈME</span>
        <h2 className="vxh-h2 vxh-h2--on-blue">
          Du premier contact au suivi client, sans silos
        </h2>
        <p className="vxh-lead vxh-lead--on-blue">
          Acquisition, réponses, qualification, rendez-vous et devis dans un seul parcours, avec reprise humaine quand la décision l&apos;exige.
        </p>
      </div>
      <JourneySteps />
      <div className="vxh-human-handoff">
        <span className="vxh-human-handoff-icon" aria-hidden>
          <HandoffIcon />
        </span>
        <p>
          Lorsqu&apos;une demande nécessite une décision humaine, elle est transmise à la bonne personne avec le contexte utile : historique, canal, qualification et prochaines actions.
        </p>
      </div>
    </>
  );
}

function JourneySteps() {
  return (
    <div className="vxh-journey-track">
      <div className="vxh-journey-line vx-line" aria-hidden>
        <span className="vxh-journey-traveler vx-anim-travel" />
      </div>
      <div className="vxh-journey-steps">
        {HOME_V2_JOURNEY_STEPS.map((step, i) => (
          <JourneyStepItem key={step.num} step={step} index={i} />
        ))}
      </div>
    </div>
  );
}

function JourneyStepItem({
  step,
  index,
}: {
  step: (typeof HOME_V2_JOURNEY_STEPS)[number];
  index: number;
}) {
  const accent = "accent" in step && step.accent;
  const StepIcon = JOURNEY_ICONS[index];
  return (
    <div className="vxh-journey-step">
      <span
        className={
          accent
            ? "vxh-journey-icon vxh-journey-icon--accent"
            : "vxh-journey-icon"
        }
      >
        <span
          className="vxh-journey-pulse vx-anim-pulse-step"
          style={{ animationDelay: `${index * 1.8}s` }}
          aria-hidden
        />
        {StepIcon ? <StepIcon /> : null}
      </span>
      <span className="vxh-journey-num">{step.num}</span>
      <span className="vxh-journey-label">{step.label}</span>
    </div>
  );
}

function Marquee({ sectors }: { sectors: string[] }) {
  const renderChips = (idPrefix: string) =>
    sectors.map((s) => (
      <span key={`${idPrefix}-${s}`} className="vxh-sector-chip">
        <span className="vxh-sector-dot" />
        {s}
      </span>
    ));
  return (
    <div className="vxh-marquee-wrap" aria-label="Secteurs accompagnés">
      <div className="vxh-marquee vx-anim-marq">
        <div className="vxh-marquee-track">{renderChips("a")}</div>
        <div className="vxh-marquee-track" aria-hidden>
          {renderChips("b")}
        </div>
      </div>
    </div>
  );
}

function MethodSection({ locale }: { locale: Locale }) {
  return (
    <section className="vxh-section vxh-section--white vxh-light">
      <div className="vxh-container">
        <div className="vxh-method-head">
          <div>
            <span className="vxh-eyebrow">LA MÉTHODE</span>
            <h2 className="vxh-h2">Notre accompagnement</h2>
            <p className="vxh-lead">
              Quatre étapes claires, sans jargon, de l&apos;analyse à l&apos;amélioration continue.
            </p>
          </div>
          <Link href={`/${locale}/demo`} className="vxh-btn vxh-btn--gradient">
            Réserver une démo gratuite
          </Link>
        </div>
        <div className="vxh-method-grid">
          {HOME_V2_METHOD_STEPS.map((text, i) => {
            const num = String(i + 1).padStart(2, "0");
            const isLast = i === HOME_V2_METHOD_STEPS.length - 1;
            return (
              <MethodCard key={text} num={num} text={text} accent={isLast} />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function MethodCard({
  num,
  text,
  accent,
}: {
  num: string;
  text: string;
  accent?: boolean;
}) {
  return (
    <div
      className={
        accent ? "vxh-method-card vxh-method-card--accent vx-tilt" : "vxh-method-card vx-tilt"
      }
    >
      <span className="vxh-method-num">{num}</span>
      <p>{text}</p>
    </div>
  );
}

function CtaSection({ locale }: { locale: Locale }) {
  return (
    <section className="vxh-section vxh-cta-final">
      <div className="vxh-cta-orbit" aria-hidden />
      <div className="vxh-deco vx-deco vxh-cta-deco vxh-cta-deco--l" aria-hidden>
        <div className="vxh-cta-tile">
          <CtaDecoChatIcon />
        </div>
      </div>
      <div className="vxh-deco vx-deco vxh-cta-deco vxh-cta-deco--r" aria-hidden>
        <div className="vxh-cta-tile vxh-cta-tile--green">
          <CtaDecoCheckIcon />
        </div>
      </div>
      <div className="vxh-container vxh-cta-inner">
        <h2>Prêt à ne plus perdre de clients ?</h2>
        <p>
          Montrez-nous comment vous travaillez aujourd&apos;hui : en une démo, nous vous montrons ce que VOXO AI peut prendre en charge chez vous.
        </p>
        <div className="vxh-cta-row vxh-cta-row--center">
          <Link href={`/${locale}/demo`} className="vxh-btn vxh-btn--hero-primary">
            Réserver une démo gratuite
          </Link>
          <Link href={`/${locale}/contact`} className="vxh-btn vxh-btn--hero-secondary">
            Nous contacter
          </Link>
        </div>
      </div>
    </section>
  );
}