import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocaleDocumentLang } from "@/components/locale-document-lang";
import { LocaleShell } from "@/components/locale-shell";
import { getDictionary, isLocale } from "@/lib/i18n";

export function generateStaticParams() {
  return [{ locale: "fr" }, { locale: "de" }, { locale: "en" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  // Indexation : uniquement /fr — pas de robots noindex sur fr
  if (locale === "en" || locale === "de") {
    return {
      robots: {
        index: false,
        follow: true,
      },
    };
  }

  return {};
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const d = getDictionary(locale);

  return (
    <>
      {locale === "en" || locale === "de" ? (
        <LocaleDocumentLang locale={locale} />
      ) : null}
      <LocaleShell locale={locale} nav={d.nav} footer={d.footer}>
        {children}
      </LocaleShell>
    </>
  );
}