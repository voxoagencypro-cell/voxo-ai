import { siteInfo } from "@/config/site-info";

/** E-mail affiché tant que `siteInfo.email` est vide. */
export const SITE_EMAIL_FALLBACK = "voxo.agencypro@gmail.com";

/** E-mail affiché sur le site (siteInfo ou repli gmail). */
export function getSiteEmail(): string {
  const value = siteInfo.email.trim();
  return value || SITE_EMAIL_FALLBACK;
}

export function getSiteTelephone(): string {
  const value = siteInfo.telephone.trim();
  return value || "+41 79 525 13 81";
}

export function isSiteInfoFilled(value: string | undefined): boolean {
  return Boolean(value?.trim());
}