import type { HeroCard as HeroCardData } from "@/lib/services-v2";
import { ServiceIcon } from "./service-icons";

export function HeroCard({
  card,
  className = "",
}: {
  card: HeroCardData;
  className?: string;
}) {
  const iconGrad =
    card.tone === "green"
      ? "vxs-hero-card-icon vxs-hero-card-icon--green"
      : "vxs-hero-card-icon";

  return (
    <div className={`vxs-hero-card-inner ${className}`.trim()}>
      <div className="vxs-hero-card-surface">
        <div className="vxs-hero-card-head">
          <span className={iconGrad}>
            <ServiceIcon name={card.icon} size={22} />
          </span>
          <span className="vxs-hero-card-titles">
            <span className="vxs-hero-card-title">{card.title}</span>
            <span className="vxs-hero-card-sub">{card.sub}</span>
          </span>
          {card.live ? (
            <span className="vxs-hero-card-live" aria-hidden>
              <span className="vxh-pulse-ring" />
              <span className="vxh-pulse-core" />
            </span>
          ) : null}
        </div>

        {card.bubbles?.length ? (
          <div className="vxs-hero-card-bubbles">
            {card.bubbles.map((bubble) => (
              <span
                key={`${bubble.from}-${bubble.text.slice(0, 24)}`}
                className={
                  bubble.from === "client"
                    ? "vxs-hero-bubble vxs-hero-bubble--client"
                    : "vxs-hero-bubble vxs-hero-bubble--agent"
                }
              >
                {bubble.text}
              </span>
            ))}
          </div>
        ) : null}

        {card.quote ? <p className="vxs-hero-card-quote">{card.quote}</p> : null}

        {card.chips?.length ? (
          <div className="vxs-hero-card-chips">
            {card.chips.map((chip) => (
              <span
                key={chip.text}
                className={
                  chip.tone === "green"
                    ? "vxs-hero-chip vxs-hero-chip--green"
                    : "vxs-hero-chip vxs-hero-chip--blue"
                }
              >
                <ServiceIcon
                  name="check"
                  size={13}
                  strokeWidth={3}
                  color={chip.tone === "green" ? "#15803D" : "#0026FC"}
                />
                {chip.text}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}