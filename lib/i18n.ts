import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { en, type Dictionary } from "@/dictionaries/en";
import { sw } from "@/dictionaries/sw";
import { isLocale, type Locale } from "./locales";

export { locales, defaultLocale, isLocale, href, type Locale } from "./locales";

const dictionaries: Record<Locale, Dictionary> = { en, sw };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

// Kwa kila ukurasa: soma lugha kutoka URL, rudisha kamusi. Lugha isiyojulikana => 404.
export async function loadPage(params: Promise<{ lang: string }>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return { lang, t: getDictionary(lang) };
}

// Title ya tab ya browser, mf. "About Us | MORIVA GROUP LIMITED"
export async function pageMetadata(
  params: Promise<{ lang: string }>,
  key: keyof Dictionary["nav"],
): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return { title: `${getDictionary(lang).nav[key]} | MORIVA GROUP LIMITED` };
}
