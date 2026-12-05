import Image from "next/image";
import Link from "next/link";
import { REEL_ICONS, ReelCheckIcon } from "./icons";
import { VOXO_BRAND } from "@/lib/brand-assets";
import type { Locale } from "@/lib/i18n";

export function ReelSceneSection({ locale }: { locale: Locale }) {
  return (
    <section className="vxh-section vxh-section--blue vxh-video-section">
      <div className="vxh-container vxh-video-section-inner">
        <div className="vxh-video-section-copy">
          <span className="vxh-eyebrow vxh-eyebrow--on-blue">EN VIDÉO</span>
          <h2 className="vxh-h2 vxh-h2--on-blue">Voyez VOXO AI en action</h2>
          <p className="vxh-lead vxh-lead--on-blue">
            Découvrez en vidéo comment VOXO AI répond, organise et relance à votre place, du premier message jusqu&apos;au rendez-vous.
          </p>
          <div className="vxh-cta-row">
            <Link href={`/${locale}/demo`} className="vxh-btn vxh-btn--white-lg">
              Réserver une démo gratuite
            </Link>
            <a
              href="https://www.instagram.com/voxo_ai/"
              target="_blank"
              rel="noopener noreferrer"
              className="vxh-btn vxh-btn--glass"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z" />
                <path d="M8.5 12a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0" />
                <path d="M17.5 6.5h.01" />
              </svg>
              Plus de vidéos sur Instagram
            </a>
          </div>
        </div>
        <ReelAnimation />
      </div>
    </section>
  );
}

function ReelAnimation() {
  const modules = [
    { title: "Publicité", stat: "2 480 clics", delay: "0.3s", check: "0.65s", icon: "megaphone" },
    { title: "Assistant IA", stat: "En ligne 24/7", delay: "0.5s", check: "0.85s", icon: "spark" },
    { title: "CRM", stat: "128 contacts", delay: "0.7s", check: "1.05s", icon: "users" },
    { title: "Relances", stat: "Automatiques", delay: "0.9s", check: "1.25s", icon: "send" },
    { title: "Agenda", stat: "5 RDV cette semaine", delay: "1.1s", check: "1.45s", icon: "cal" },
    { title: "Clients", stat: "+12 ce mois", delay: "1.3s", check: "1.65s", icon: "chart" },
  ] as const;

  return (
    <div className="vxh-reel-wrap">
      <div className="vxh-reel-device">
        <div
          className="vxh-reel-viewport"
          role="img"
          aria-label="Extrait vidéo VOXO AI : le système complet (publicité, assistant IA, CRM, relances, agenda, clients)"
        >
          <div className="vxh-reel-stage" aria-hidden>
            <div className="vxh-reel-orbit" />
            <div className="vxh-reel-title vx-anim-rtext">
              Le système
              <br />
              <span className="vxh-reel-title-mark vx-anim-rmark">complet.</span>
            </div>
            <div className="vxh-reel-card-outer vx-anim-rin">
              <div className="vxh-reel-float vx-anim-rfloat">
                <div className="vxh-reel-card vx-anim-rsoft">
                  <div className="vxh-reel-card-head">
                    <div className="vxh-reel-card-brand">
                      <Image
                        src={VOXO_BRAND.symbolV.src}
                        alt=""
                        width={52}
                        height={56}
                        className="vxh-reel-symbol"
                      />
                      <div>
                        <div className="vxh-reel-card-brand-title">Votre système</div>
                        <div className="vxh-reel-card-brand-sub">Votre entreprise · vue d&apos;ensemble</div>
                      </div>
                    </div>
                    <div className="vxh-reel-connected">
                      <span className="vxh-reel-blink vx-anim-rblink" />
                      Tout est connecté
                    </div>
                  </div>
                  <div className="vxh-reel-grid">
                    {modules.map((m) => {
                      const ModuleIcon = REEL_ICONS[m.icon];
                      return (
                      <div
                        key={m.title}
                        className="vxh-reel-module vx-anim-rpop"
                        style={{ animationDelay: m.delay }}
                      >
                        <div className="vxh-reel-module-inner">
                          <div className="vxh-reel-module-icon">
                            <ModuleIcon />
                          </div>
                          <div className="vxh-reel-module-title">{m.title}</div>
                          <div className="vxh-reel-module-stat">
                            <span />
                            {m.stat}
                          </div>
                          <span
                            className="vxh-reel-module-check vx-anim-rpop"
                            style={{ animationDelay: m.check }}
                            aria-hidden
                          >
                            <ReelCheckIcon />
                          </span>
                        </div>
                      </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
            <div className="vxh-reel-ground vx-anim-rshadow" />
            <div className="vxh-reel-logo-pop vx-anim-rpop" style={{ animationDelay: "1.6s" }}>
              <div className="vxh-reel-float-slow vx-anim-rfloat" style={{ animationDuration: "3.4s" }}>
                <div className="vxh-reel-sway vx-anim-rsway">
                  <Image
                    src={VOXO_BRAND.symbolV.src}
                    alt=""
                    width={200}
                    height={214}
                    className="vxh-reel-logo-img"
                  />
                </div>
              </div>
            </div>
            <div className="vxh-reel-orb vxh-reel-orb--l vx-anim-rpop" style={{ animationDelay: "1.8s" }} />
            <div className="vxh-reel-orb vxh-reel-orb--s vx-anim-rpop" style={{ animationDelay: "1.9s" }} />
          </div>
        </div>
      </div>
      <span className="vxh-reel-caption">EXTRAIT DE NOS VIDÉOS · EXEMPLE FICTIF</span>
    </div>
  );
}