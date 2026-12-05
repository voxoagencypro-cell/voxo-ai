import Link from "next/link";
import type { ReactNode } from "react";
import { getDictionary, type Locale } from "@/lib/i18n";
import { HomeV2Header } from "@/components/home-v2/header";
import { HomeV2Footer } from "@/components/home-v2/footer";
import { HomeV2CtaFinal } from "@/components/home-v2/cta-final";
import { homeV2Sora } from "@/components/home-v2/sora-font";
import "../home-v2/home-v2.css";
import "../service-v2/service-v2.css";
import "./page-v2.css";

/** Racine commune des pages simples v2 (police, en-tête et pied de page). */
export function PageRootV2({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  return (
    <div className={`vxs-root vxh-root vxp-root ${homeV2Sora.className}`}>
      {children}
      <HomeV2Footer locale={locale} />
    </div>
  );
}

/** Haut de page bleu avec l'en-tête du site (contenu libre en dessous). */
export function PageHeroV2({
  locale,
  className = "",
  children,
}: {
  locale: Locale;
  className?: string;
  children: ReactNode;
}) {
  const nav = getDictionary(locale).nav;
  return (
    <section className={`vxh-section vxh-section--blue vxs-hero vxp-hero ${className}`.trim()}>
      <div className="vxh-hero-orbit vxh-hero-orbit--r" aria-hidden />
      <div className="vxh-hero-orbit vxh-hero-orbit--l" aria-hidden />
      <div className="vxh-container">
        <HomeV2Header locale={locale} nav={nav} />
      </div>
      {children}
    </section>
  );
}

/** Page simple : hero bleu (fil d'Ariane, pastille, titre, texte) + contenu sur fond clair. */
export function SimplePageV2({
  locale,
  breadcrumb,
  eyebrow,
  title,
  text,
  children,
  cta = true,
}: {
  locale: Locale;
  breadcrumb: string;
  eyebrow: string;
  title: string;
  text: string;
  children: ReactNode;
  cta?: boolean;
}) {
  return (
    <PageRootV2 locale={locale}>
      <PageHeroV2 locale={locale}>
        <div className="vxh-container">
          <div className="vxp-hero-copy vx-anim-up">
            <nav aria-label="Fil d'Ariane" className="vxs-breadcrumb">
              <Link href={`/${locale}`}>Accueil</Link>
              <span aria-hidden>›</span>
              <span className="vxs-breadcrumb-current">{breadcrumb}</span>
            </nav>
            <span className="vxh-hero-badge vxs-hero-badge">
              <span className="vxh-hero-badge-dot">
                <span className="vxh-pulse-ring" />
                <span className="vxh-pulse-core" />
              </span>
              {eyebrow}
            </span>
            <h1 className="vxh-hero-h1 vxp-hero-h1">{title}</h1>
            <p className="vxh-hero-lead vxp-hero-lead">{text}</p>
          </div>
        </div>
      </PageHeroV2>

      <section className="vxh-section vxh-section--surface vxh-light vxp-body">
        <div className="vxh-container">{children}</div>
      </section>

      {cta ? <HomeV2CtaFinal locale={locale} /> : null}
    </PageRootV2>
  );
}
