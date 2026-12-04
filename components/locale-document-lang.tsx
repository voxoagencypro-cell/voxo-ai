"use client";

import { useEffect } from "react";
import type { Locale } from "@/lib/i18n";

/** Met à jour `lang` sur `<html>` pour les locales non indexées (/en, /de). */
export function LocaleDocumentLang({ locale }: { locale: Locale }) {
  useEffect(() => {
    if (locale === "en" || locale === "de") {
      document.documentElement.lang = locale;
    }
  }, [locale]);

  return null;
}