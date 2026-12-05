import Image from "next/image";
import { SERVICE_IMAGES, type ServiceV2 } from "@/lib/services-v2";
import { ServiceIcon } from "./service-icons";

/**
 * Illustrations VOXO AI (Google Ads / Meta Ads, CRM, agents…) et outils
 * connectés, juste sous le haut de page : ce qui donne confiance en un coup d'œil.
 */
export function ServiceShowcase({ service }: { service: ServiceV2 }) {
  const main = SERVICE_IMAGES[service.showcase.main];
  const second = SERVICE_IMAGES[service.showcase.second];

  return (
    <section className="vxs-showcase vxh-light" aria-label="Aperçu en images">
      <div className="vxh-container">
        <figure className="vxs-showcase-main">
          <div className="vxs-showcase-frame">
            <Image
              src={main.src}
              alt={main.alt}
              width={main.width}
              height={main.height}
              sizes="(max-width: 1248px) 100vw, 1152px"
              className="vxs-showcase-img"
            />
          </div>
          <figcaption className="vxs-showcase-caption">{main.caption}</figcaption>
        </figure>

        <div className="vxs-showcase-row">
          <figure className="vxs-showcase-second">
            <div className="vxs-showcase-frame vxs-showcase-frame--small">
              <Image
                src={second.src}
                alt={second.alt}
                width={second.width}
                height={second.height}
                sizes="(max-width: 980px) 100vw, 660px"
                className="vxs-showcase-img"
              />
            </div>
            <figcaption className="vxs-showcase-caption">{second.caption}</figcaption>
          </figure>

          <div className="vxs-tools-card">
            <span className="vxh-eyebrow">CONNECTÉ À VOS OUTILS</span>
            <h2 className="vxs-tools-title">{service.tools.title}</h2>
            <ul className="vxs-tools-chips">
              {service.tools.items.map((tool) => (
                <li key={tool.label} className="vxs-tool-chip">
                  <ServiceIcon
                    name={tool.icon}
                    size={16}
                    strokeWidth={2.4}
                    color="#0026FC"
                  />
                  {tool.label}
                </li>
              ))}
            </ul>
            <p className="vxs-tools-note">{service.tools.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
