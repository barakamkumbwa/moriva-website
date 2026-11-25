// Lugha zinazotumika kwenye website. Ya kwanza ndiyo ya msingi (default).
// Faili hili ni dogo makusudi: linatumika hata kwenye browser (Header), bila kuvuta kamusi zote.
export const locales = ["en", "sw"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

// Hutengeneza link yenye lugha mbele, mf. href("en", "/about") => "/en/about"
export function href(locale: Locale, path = ""): string {
  return `/${locale}${path}`;
}
