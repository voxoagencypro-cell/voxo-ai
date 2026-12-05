import Image from "next/image";
import Link from "next/link";
import { siteInfo } from "@/config/site-info";
import { VOXO_BRAND } from "@/lib/brand-assets";
import { getDictionary, type Locale } from "@/lib/i18n";
import {
  getSiteTelephone,
  isSiteInfoFilled,
} from "@/lib/site-contact";

const genevaSectorLinks: { label: string; slug: string }[] = [
  { label: "Réceptionniste IA Genève", slug: "receptionniste-ia-geneve" },
  { label: "Garages automobiles", slug: "ia-garage-automobile-geneve" },
  { label: "Immobilier", slug: "ia-immobilier-geneve" },
  { label: "Restaurants", slug: "ia-restaurant-geneve" },
  { label: "Salons de coiffure", slug: "ia-salon-coiffure-geneve" },
  { label: "Instituts de beauté", slug: "ia-institut-beaute-geneve" },
  { label: "Coachs sportifs", slug: "ia-coach-sportif-geneve" },
];

export function HomeV2Footer({ locale }: { locale: Locale }) {
  const nav = getDictionary(locale).nav;
  const footerCopy = getDictionary(locale).footer;
  const telephone = getSiteTelephone();
  const showEmail = isSiteInfoFilled(siteInfo.email);
  const email = siteInfo.email.trim();

  return (
    <footer className="vxh-footer">
      <div className="vxh-container">
        <div className="vxh-footer-grid">
          <div>
            <Image
              src={VOXO_BRAND.logoFull.src}
              alt={VOXO_BRAND.logoFull.alt}
              width={VOXO_BRAND.logoFull.width}
              height={VOXO_BRAND.logoFull.height}
              className="vxh-footer-logo"
            />
            <p className="vxh-footer-blurb">{footerCopy.text}</p>
          </div>
          <div>
            <p className="vxh-footer-col-title">CONTACT</p>
            <div className="vxh-footer-links">
              {showEmail ? (
                <a href={`mailto:${email}`}>{email}</a>
              ) : null}
              <a href={`tel:${telephone.replace(/\s+/g, "")}`}>{telephone}</a>
              <Link href={`/${locale}/tarifs`}>{nav.pricing}</Link>
            </div>
          </div>
          <div>
            <p className="vxh-footer-col-title">SECTEURS À GENÈVE</p>
            <div className="vxh-footer-links">
              {genevaSectorLinks.map(({ label, slug }) => (
                <Link key={slug} href={`/${locale}/${slug}`}>
                  {label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="vxh-footer-col-title">RÉSEAUX</p>
            <div className="vxh-footer-links">
              <a
                href="https://www.instagram.com/voxo_ai/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
              <a
                href="https://www.linkedin.com/company/voxo-ai/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
        <div className="vxh-footer-bottom">
          <div className="vxh-footer-legal">
            <Link href="/login">Espace client</Link>
            <Link href={`/${locale}/mentions-legales`}>{footerCopy.legal}</Link>
            <Link href={`/${locale}/politique-confidentialite`}>
              {footerCopy.privacy}
            </Link>
          </div>
          <span>© {new Date().getFullYear()} VOXO AI</span>
        </div>
      </div>
    </footer>
  );
}