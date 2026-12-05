import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { CtaDecoChatIcon, CtaDecoCheckIcon } from "./icons";

export function HomeV2CtaFinal({ locale }: { locale: Locale }) {
  return (
    <section className="vxh-section vxh-cta-final">
      <div className="vxh-cta-orbit" aria-hidden />
      <div className="vxh-deco vx-deco vxh-cta-deco vxh-cta-deco--l" aria-hidden>
        <div className="vxh-cta-tile">
          <CtaDecoChatIcon />
        </div>
      </div>
      <div className="vxh-deco vx-deco vxh-cta-deco vxh-cta-deco--r" aria-hidden>
        <div className="vxh-cta-tile vxh-cta-tile--green">
          <CtaDecoCheckIcon />
        </div>
      </div>
      <div className="vxh-container vxh-cta-inner">
        <h2>Prêt à ne plus perdre de clients ?</h2>
        <p>
          Montrez-nous comment vous travaillez aujourd&apos;hui : en une démo, nous
          vous montrons ce que VOXO AI peut prendre en charge chez vous.
        </p>
        <div className="vxh-cta-row vxh-cta-row--center">
          <Link href={`/${locale}/demo`} className="vxh-btn vxh-btn--hero-primary">
            Réserver une démo gratuite
          </Link>
          <Link href={`/${locale}/contact`} className="vxh-btn vxh-btn--hero-secondary">
            Nous contacter
          </Link>
        </div>
      </div>
    </section>
  );
}