"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { Menu, X } from "lucide-react";
import { VOXO_BRAND } from "@/lib/brand-assets";
import type { Locale } from "@/lib/i18n";

type NavLabels = {
  consulting: string;
  acquisition: string;
  agents: string;
  crm: string;
  contact: string;
};

type HeaderActive = "consulting" | "acquisition" | "agents" | "crm";

export function HomeV2Header({
  locale,
  nav,
  active,
}: {
  locale: Locale;
  nav: NavLabels;
  active?: HeaderActive;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links: { label: string; href: string; key?: HeaderActive }[] = [
    { key: "consulting", label: nav.consulting, href: `/${locale}/consulting-ia` },
    { key: "acquisition", label: nav.acquisition, href: `/${locale}/acquisition-publicite` },
    { key: "agents", label: nav.agents, href: `/${locale}/agents-ia` },
    { key: "crm", label: nav.crm, href: `/${locale}/crm-automatisation` },
    { label: "Réalisations", href: `/${locale}#realisations` },
    { label: nav.contact, href: `/${locale}/contact` },
  ];

  return (
    <header className="vxh-header">
      <Link href={`/${locale}`} className="vxh-logo-link" aria-label="VOXO AI, accueil">
        <Image
          src={VOXO_BRAND.logoFull.src}
          alt={VOXO_BRAND.logoFull.alt}
          width={VOXO_BRAND.logoFull.width}
          height={VOXO_BRAND.logoFull.height}
          className="vxh-logo-img"
          priority
        />
      </Link>

      <nav className="vxh-nav-desktop" aria-label="Navigation principale">
        {links.map((item) => {
          const isActive = item.key !== undefined && item.key === active;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`vxh-nav-link${isActive ? " vxh-nav-link--active" : ""}`}
              aria-current={isActive ? "page" : undefined}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <Link href={`/${locale}/demo`} className="vxh-btn vxh-btn--header-demo vxh-nav-cta-desktop">
        Réserver une démo gratuite
      </Link>

      <button
        type="button"
        className="vxh-burger"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>

      {open ? (
        <>
          <button
            type="button"
            className="vxh-nav-overlay"
            aria-label="Fermer le menu"
            onClick={() => setOpen(false)}
          />
          <div id={panelId} className="vxh-nav-panel">
            <nav className="vxh-nav-mobile" aria-label="Navigation mobile">
              {links.map((item) => {
                const isActive = item.key !== undefined && item.key === active;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`vxh-nav-mobile-link${isActive ? " vxh-nav-link--active" : ""}`}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href={`/${locale}/demo`}
                className="vxh-btn vxh-btn--header-demo"
                onClick={() => setOpen(false)}
              >
                Réserver une démo gratuite
              </Link>
            </nav>
          </div>
        </>
      ) : null}
    </header>
  );
}