import { en, type Dictionary } from "@/dictionaries/en";
import { sw } from "@/dictionaries/sw";

// Lugha zinazotumika kwenye website. Ya kwanza ndiyo ya msingi (default).
export const locales = ["sw", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "sw";

const dictionaries: Record<Locale, Dictionary> = { sw, en };

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

// Hutengeneza link yenye lugha mbele, mf. href("sw", "/about") => "/sw/about"
export function href(locale: Locale, path = ""): string {
  return `/${locale}${path}`;
}
