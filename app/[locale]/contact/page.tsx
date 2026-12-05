import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/contact-form";
import Link from "next/link";
import { SimplePageV2 } from "@/components/page-v2/simple-page-v2";
import { ServiceIcon } from "@/components/service-v2/service-icons";
import { siteInfo } from "@/config/site-info";
import { isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import {
  PROSPECT_PROFILE_COOKIE,
  verifyProspectProfileCookie,
} from "@/lib/site-access";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale) || locale !== "fr") return {};
  return pageMetadata(
    "/contact",
    "Contact | VOXO AI",
    "Une question sur l'IA, l'automatisation ou la publicité pour votre entreprise ? Écrivez-nous ou appelez le +41 79 525 13 81.",
  );
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const cookieStore = await cookies();
  const profileToken = cookieStore.get(PROSPECT_PROFILE_COOKIE)?.value;
  const profile = await verifyProspectProfileCookie(profileToken);

  const prefill = profile
    ? {
        name: profile.contactName,
        company: profile.company,
        phone: profile.phone,
        email: profile.email,
      }
    : undefined;

  const phone = siteInfo.telephone.trim();
  const phoneHref = `tel:${phone.replace(/[^+\d]/g, "")}`;

  return (
    <SimplePageV2
      locale={locale}
      breadcrumb="Contact"
      eyebrow="CONTACT"
      title="Échangeons sur votre système IA"
      text="Demandez une démo gratuite ou posez vos questions. Si vous avez déjà rempli le questionnaire d'accès, vos coordonnées sont reprises ci-dessous."
      cta={false}
    >
      <div className="vxp-contact-grid">
        <ContactForm locale={locale} prefill={prefill} />

        <aside className="vxp-info-card" aria-label="Autres moyens de nous joindre">
          <span className="vxp-info-eyebrow">NOUS JOINDRE</span>
          <h2 className="vxp-info-title">Une question ? Parlons-en.</h2>

          {phone ? (
            <a href={phoneHref} className="vxp-info-row">
              <span className="vxp-info-icon">
                <ServiceIcon name="phone" size={20} strokeWidth={2.2} />
              </span>
              {phone}
            </a>
          ) : null}

          <a
            href="https://www.instagram.com/voxo_ai/"
            target="_blank"
            rel="noopener noreferrer"
            className="vxp-info-row"
          >
            <span className="vxp-info-icon">
              <ServiceIcon name="chat" size={20} strokeWidth={2.2} />
            </span>
            Instagram · @voxo_ai
          </a>

          <p className="vxp-info-note">
            Vous préférez voir le système en action ? Réservez directement une
            démo gratuite et sans engagement.
          </p>

          <Link href={`/${locale}/demo`} className="vxp-info-cta">
            Réserver une démo gratuite
          </Link>
        </aside>
      </div>
    </SimplePageV2>
  );
}
