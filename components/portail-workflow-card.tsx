import { Check } from "lucide-react";

/** Illustration portail — ne pas confondre avec WorkflowMockup (accueil). */
export function PortailWorkflowCard() {
  return (
    <div
      className="vx-workflow-shell"
      role="group"
      aria-label="Exemple de fonctionnement — données fictives"
    >
      <p className="vx-workflow-kicker">Exemple · Données fictives</p>
      <div className="vx-workflow-mini-grid">
        <article className="vx-workflow-mini">
          <p className="vx-workflow-mini-title">Nouveau prospect</p>
          <p className="vx-workflow-mini-meta">Instagram · il y a 2 min</p>
          <span className="vx-badge vx-badge--new">Nouveau</span>
        </article>
        <article className="vx-workflow-mini">
          <p className="vx-workflow-mini-title">Réponse envoyée</p>
          <p className="vx-workflow-mini-meta">WhatsApp · réponse immédiate</p>
          <span className="vx-pill-green">
            <Check size={12} aria-hidden />
            Envoyé
          </span>
        </article>
        <article className="vx-workflow-mini">
          <p className="vx-workflow-mini-title">Rendez-vous confirmé</p>
          <p className="vx-workflow-mini-meta">Mar. 14 h 30 · rappel programmé</p>
          <span className="vx-pill-green">
            <Check size={12} aria-hidden />
            Confirmé
          </span>
        </article>
        <article className="vx-workflow-mini">
          <p className="vx-workflow-mini-title">Relance du devis</p>
          <p className="vx-workflow-mini-meta">J+3 · automatique</p>
          <span className="vx-badge vx-badge--planned">Prévue</span>
        </article>
      </div>
    </div>
  );
}