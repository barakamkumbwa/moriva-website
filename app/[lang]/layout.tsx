import type { Metadata } from "next";
import { DM_Sans, Lato } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";
import { getDictionary, isLocale, locales } from "@/lib/i18n";

// Font (kutoka Google Fonts, zinahifadhiwa ndani ya project na next/font):
//  - Lato: maandishi yote (body)
//  - DM Sans: vichwa (h1, h2, h3) na jina la kampuni
const lato = Lato({
  subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"],
  style: ["normal", "italic"],
  variable: "--font-lato",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-dm-sans",
});

// Tengeneza kurasa za /sw na /en wakati wa build. Lugha nyingine yoyote => 404.
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    title: t.meta.title,
    description: t.meta.description,
    icons: { icon: "/images/logo-small.png" },
  };
}

// Script ndogo: inaongeza class "js" kwenye <html> kabla ya kuchora ukurasa,
// ili animation za kuingia zifanye kazi tu pale JavaScript ipo.
const jsFlag = `document.documentElement.classList.add('js')`;

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <html lang={lang} className={`${lato.variable} ${dmSans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsFlag }} />
      </head>
      <body className={lato.className}>
        <Header lang={lang} nav={t.nav} tagline={t.home.hero.eyebrow} />
        <main>{children}</main>
        <Footer lang={lang} t={t.footer} />
        <RevealObserver />
      </body>
    </html>
  );
}
