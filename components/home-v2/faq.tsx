"use client";

import { useId, useState } from "react";
import { HOME_V2_FAQ } from "@/lib/home-v2-content";

export function HomeV2Faq() {
  const [open, setOpen] = useState<number>(0);
  const baseId = useId();

  return (
    <section className="vxh-section vxh-section--white">
      <div className="vxh-container vxh-faq-layout">
        <div className="vxh-faq-intro">
          <span className="vxh-eyebrow">FAQ</span>
          <h2 className="vxh-h2">Questions fréquentes</h2>
          <p className="vxh-lead">
            Ce qu&apos;on nous demande le plus souvent avant une démo.
          </p>
          <div className="vxh-faq-deco" aria-hidden>
            <FaqDecoIcon />
          </div>
        </div>
        <div className="vxh-faq-list">
          {HOME_V2_FAQ.map((item, i) => {
            const isOpen = open === i;
            const panelId = `${baseId}-panel-${i}`;
            return (
              <div
                key={item.q}
                className={isOpen ? "vxh-faq-item vxh-faq-item--open" : "vxh-faq-item"}
              >
                <button
                  type="button"
                  className="vxh-faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  {item.q}
                  <span className="vxh-faq-icon" aria-hidden>
                    {isOpen ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
                        <path d="M6 12h12" />
                      </svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
                        <path d="M6 12h12M12 6v12" />
                      </svg>
                    )}
                  </span>
                </button>
                {isOpen ? (
                  <p id={panelId} className="vxh-faq-answer">
                    {item.a}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FaqDecoIcon() {
  return (
    <div className="vxh-faq-icon-box">
      <svg width="58" height="58" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0" />
        <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14" />
        <path d="M12 17.5h.01" />
      </svg>
    </div>
  );
}