import {
  getVisibleRealisations,
  type Realisation,
} from "@/lib/realisations";
import { RealisationVideo } from "./realisation-video";

export function RealisationsSection() {
  const all = getVisibleRealisations();
  const featured = all.find((r) => r.featured || r.slug === "dayness");
  const middle = all.filter(
    (r) => r.slug !== featured?.slug && r.format !== "16:9",
  );
  const wide = all.find((r) => r.format === "16:9");

  return (
    <section id="realisations" className="vxh-section vxh-section--surface">
      <div className="vxh-container">
        <div className="vxh-section-intro">
          <span className="vxh-eyebrow">NOS RÉALISATIONS</span>
          <h2 className="vxh-h2">Ils nous ont fait confiance</h2>
          <p className="vxh-lead">
            Des systèmes et des vidéos réalisés pour de vrais clients.
          </p>
        </div>
        <div className="vxh-real-grid">
          {featured ? (
            <RealisationCard item={featured} layout="featured" />
          ) : null}
          {middle.map((item) => (
            <RealisationCard key={item.slug} item={item} layout="compact" />
          ))}
          {wide ? (
            <RealisationCard item={wide} layout="wide" />
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function RealisationCard({
  item,
  layout,
}: {
  item: Realisation;
  layout: "featured" | "compact" | "wide";
}) {
  const layoutClass =
    layout === "featured"
      ? "vxh-real-card vxh-real-card--full vx-tilt"
      : layout === "wide"
        ? "vxh-real-card vxh-real-card--full vx-tilt"
        : "vxh-real-card vxh-real-card--third vxh-real-sm vx-tilt";

  return (
    <article className={layoutClass}>
      <RealisationVideo
        src={item.video}
        poster={item.poster}
        format={item.format}
        hasAudio={item.hasAudio}
      />
      <div className="vxh-real-body">
        <span className="vxh-real-eyebrow">{item.eyebrow}</span>
        <h3 className="vxh-real-title">{item.name}</h3>
        <p className="vxh-real-text">{item.text}</p>
        <div className="vxh-real-tags">
          {item.tags.map((tag) => (
            <span key={tag} className="vxh-real-tag">
              {tag}
            </span>
          ))}
        </div>
        {item.steps?.length ? (
          <div className="vxh-real-steps">
            {item.steps.map((step, i) => (
              <span key={step} className="vxh-real-step">
                {i > 0 ? (
                  <span className="vxh-real-step-arrow" aria-hidden>
                    →
                  </span>
                ) : null}
                <span className="vxh-real-step-num">{i + 1}</span>
                {step}
              </span>
            ))}
          </div>
        ) : null}
        {item.link ? (
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="vxh-real-link"
          >
            Voir adtrainer.ch →
          </a>
        ) : null}
      </div>
    </article>
  );
}