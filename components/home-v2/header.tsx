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

export function HomeV2Header({
  locale,
  nav,
}: {
  locale: Locale;
  nav: NavLabels;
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

  const links = [
    { label: nav.consulting, href: `/${locale}/consulting-ia` },
    { label: nav.acquisition, href: `/${locale}/acquisition-publicite` },
    { label: nav.agents, href: `/${locale}/agents-ia` },
    { label: nav.crm, href: `/${locale}/crm-automatisation` },
    { label: "Réalisations", href: "#realisations" },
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
        {links.map((item) => (
          <Link key={item.href} href={item.href} className="vxh-nav-link">
            {item.label}
          </Link>
        ))}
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
              {links.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="vxh-nav-mobile-link"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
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