export function HeroPhone() {
  return (
    <div
      className="vxh-phone-scene vx-scene"
      aria-label="Exemple animé : un client écrit, VOXO AI répond et confirme le rendez-vous (données fictives)"
      role="img"
    >
      <div className="vxh-phone-glow" aria-hidden />
      <div className="vxh-phone-shadow" aria-hidden />
      <div className="vxh-phone-tilt" aria-hidden>
        <span className="vxh-phone-side vxh-phone-side--l1" />
        <span className="vxh-phone-side vxh-phone-side--l2" />
        <span className="vxh-phone-side vxh-phone-side--l3" />
        <span className="vxh-phone-side vxh-phone-side--r1" />
        <div className="vxh-phone-shell">
          <div className="vxh-phone-screen">
            <span className="vxh-phone-notch" />
            <div className="vxh-phone-topbar">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0026FC" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M15 5l-7 7 7 7" />
              </svg>
              <span className="vxh-phone-avatar">SM</span>
              <span className="vxh-phone-contact">
                <span className="vxh-phone-contact-name">Sophie M.</span>
                <span className="vxh-phone-contact-sub">Instagram · cliente</span>
              </span>
              <span className="vxh-phone-ai-badge">
                <span className="vxh-phone-ai-dot" />
                VOXO AI
              </span>
            </div>
            <div className="vxh-phone-chat">
              <div className="vxh-phone-date">Aujourd&apos;hui · 21:04</div>
              <div className="vxh-phone-msg vxh-phone-msg--in vx-anim-m1">
                Bonjour ! Vous avez une place jeudi pour une coupe ?
              </div>
              <div className="vxh-phone-msg-wrap vxh-phone-msg-wrap--out">
                <div className="vxh-phone-typing vx-anim-t1" aria-hidden>
                  <span /><span /><span />
                </div>
                <div className="vxh-phone-msg vxh-phone-msg--out vx-anim-m2">
                  Bonjour Sophie ! Jeudi, il me reste 10 h 00 ou 14 h 30. Lequel vous arrange ?
                  <span className="vxh-phone-msg-meta">VOXO AI · 21:04</span>
                </div>
              </div>
              <div className="vxh-phone-msg vxh-phone-msg--in vx-anim-m3">
                10 h, c&apos;est parfait, merci !
              </div>
              <div className="vxh-phone-msg-wrap vxh-phone-msg-wrap--card">
                <div className="vxh-phone-typing vx-anim-t2" aria-hidden>
                  <span /><span /><span />
                </div>
                <div className="vxh-phone-card vx-anim-m4">
                  <div className="vxh-phone-card-head">
                    <span className="vxh-phone-card-check" aria-hidden>
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                    </span>
                    Rendez-vous confirmé
                  </div>
                  <div className="vxh-phone-card-body">
                    <span className="vxh-phone-card-time">Jeudi · 10 h 00</span>
                    <span className="vxh-phone-card-sub">Coupe · Sophie M. · rappel la veille</span>
                    <span className="vxh-phone-card-cta">Ajouter à mon agenda</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="vxh-phone-toast vx-anim-m5">
              <span className="vxh-phone-toast-icon" aria-hidden>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" />
                  <path d="M16 3v4M8 3v4M3 10h18" />
                </svg>
              </span>
              <span className="vxh-phone-toast-text">
                <span className="vxh-phone-toast-row">
                  <span>Agenda</span>
                  <span className="vxh-phone-toast-muted">maintenant</span>
                </span>
                <span className="vxh-phone-toast-sub">Nouveau RDV · Sophie M. · jeu. 10 h</span>
              </span>
            </div>
            <div className="vxh-phone-footer">
              <span className="vxh-phone-footer-pill">
                <span className="vxh-phone-footer-dot" />
                Réponses automatiques activées
              </span>
              <span className="vxh-phone-send" aria-hidden>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="M13 6l6 6-6 6" />
                </svg>
              </span>
            </div>
            <span className="vxh-phone-home-indicator" />
          </div>
          <div className="vxh-phone-shine" aria-hidden />
        </div>
      </div>
      <span className="vxh-phone-caption">EXEMPLE · DONNÉES FICTIVES</span>
    </div>
  );
}