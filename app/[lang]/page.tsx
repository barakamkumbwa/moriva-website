import Image from "next/image";
import Link from "next/link";
import CardCarousel, { type Card } from "@/components/CardCarousel";
import CountUp from "@/components/CountUp";
import { delay, pad } from "@/components/ui";
import { href, loadPage } from "@/lib/i18n";
import { routes } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

// Upana na nafasi ya pembeni sawa na navbar (mtindo wa NVIDIA)
function Wrap({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1440px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

// Lebo ndogo juu ya kichwa (kama "Agentic AI" kwenye NVIDIA)
function Label({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`text-sm font-bold ${light ? "text-gold" : "text-gold-dark"}`}>{children}</p>;
}

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M3 8h10m-4-4 4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Icons ndogo za ukanda wa dhahabu (kwa mpangilio wa t.stats)
const icon = (d: string) => (
  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
);
const factIcons = [
  icon("M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"),
  icon("M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"),
  icon("M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2zM4 5v16M8 7h7"),
  icon("M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"),
];

// Picha ya kila sekta kwenye carousel (01..07)
const sectorImages: { src: string; w: number; h: number; contain?: boolean }[] = [
  { src: "/images/tesfos-book.png", w: 700, h: 415, contain: true },
  { src: "/images/sector-minerals.jpg", w: 504, h: 282 },
  { src: "/images/sector-agriculture.jpg", w: 316, h: 283 },
  { src: "/images/sector-industry.jpg", w: 512, h: 252 },
  { src: "/images/sector-transport.jpg", w: 503, h: 244 },
  { src: "/images/hero-pipelines.jpg", w: 304, h: 380 },
  { src: "/images/hero-moriva-energies.jpg", w: 490, h: 443 },
];

export default async function HomePage({ params }: Props) {
  const { lang, t: dict } = await loadPage(params);
  const t = dict.home;

  const cards: Card[] = t.sectors.items.map((s, i) => ({
    label: pad(i + 1),
    title: s.title,
    text: s.text,
    href: href(lang, routes.sectors) + `#sector-${i + 1}`,
    image: sectorImages[i].src,
    imageWidth: sectorImages[i].w,
    imageHeight: sectorImages[i].h,
    contain: sectorImages[i].contain,
  }));

  return (
    <>
      {/* ============ HERO: picha moja, imefunikwa na navy ya MORIVA ============ */}
      <section className="relative isolate flex min-h-[calc(100svh-4rem-5.5rem)] items-center overflow-hidden bg-navy text-white md:min-h-[calc(100svh-4rem-4rem)]">
        <Image
          src="/images/hero-moriva-energies.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hero-image -z-20 object-cover"
        />
        {/* Rangi ya navy juu ya picha: nzito kushoto (maandishi), nyepesi kulia (picha ionekane) */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/85 to-navy/45" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-navy/70 to-transparent" aria-hidden />

        <Wrap className="w-full py-20">
          <div className="hero-in max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">{t.hero.eyebrow}</p>
            <h1 className="mt-5 text-[2.5rem] font-bold leading-[1.08] sm:text-6xl lg:text-[4.2rem]">
              {t.hero.titleStart}
              <span className="text-gold">{t.hero.titleHighlight}</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/85">{t.hero.body}</p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                href={href(lang, routes.investment) + "#enquiry"}
                className="group inline-flex items-center gap-2 rounded-md bg-gold px-7 py-3.5 text-[15px] font-bold text-navy transition-colors hover:bg-gold-light"
              >
                {t.hero.primaryCta}
                <Arrow />
              </Link>
              <Link
                href={href(lang, routes.sectors)}
                className="group inline-flex items-center gap-2 text-[15px] font-bold text-white transition-colors hover:text-gold"
              >
                {t.hero.secondaryCta}
                <Arrow />
              </Link>
            </div>
          </div>
        </Wrap>
      </section>

      {/* ============ UKANDA WA DHAHABU: taarifa fupi ============ */}
      <section className="bg-gold text-navy">
        <Wrap className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 py-5 lg:justify-between">
          {t.stats.map((s, i) => (
            <p key={s.label} className="flex items-center gap-2.5 text-[15px]">
              <span className="text-navy/80">{factIcons[i]}</span>
              <strong className="font-bold">
                <CountUp value={s.value} />
              </strong>
              <span className="text-navy/75">{s.label}</span>
            </p>
          ))}
          <Link
            href={href(lang, routes.contact)}
            className="text-sm font-black uppercase tracking-[0.12em] underline-offset-4 hover:underline"
          >
            {dict.nav.contact}
          </Link>
        </Wrap>
      </section>

      {/* ============ SECTORS (cards carousel) ============ */}
      <section className="bg-mist py-20">
        <Wrap>
          <CardCarousel
            title={t.sectors.eyebrow}
            subtitle={t.sectors.subtitle}
            cards={cards}
            labels={{ previous: dict.common.previous, next: dict.common.next }}
            more={{
              title: t.sectors.cardTitle,
              text: t.sectors.cardText,
              cta: t.sectors.cardCta,
              href: href(lang, routes.sectors),
            }}
          />
        </Wrap>
      </section>

      {/* ============ VALUE ADDITION (feature) ============ */}
      <section className="bg-white py-20 md:py-28">
        <Wrap className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div data-reveal="clip" className="relative aspect-[4/3] overflow-hidden bg-mist">
            <Image src="/images/hero-silos.jpg" alt={t.who.subtitle} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
          <div>
            <div data-reveal="fade">
              <Label>{t.who.eyebrow}</Label>
            </div>
            <h2 data-reveal="up" style={delay(80)} className="mt-3 text-3xl font-bold leading-tight text-navy sm:text-[2.6rem]">
              {t.who.subtitle}
            </h2>
            <p data-reveal="up" style={delay(160)} className="mt-6 text-lg leading-relaxed text-ink/75">
              {t.who.body2Start}
              <strong className="text-navy">{t.who.body2Strong}</strong>
              {t.who.body2End}
            </p>
            <div data-reveal="up" style={delay(240)} className="mt-8">
              <Link
                href={href(lang, routes.about)}
                className="group inline-flex items-center gap-2 text-[15px] font-bold text-navy"
              >
                <span className="border-b-2 border-gold pb-0.5">{dict.nav.about}</span>
                <svg viewBox="0 0 16 16" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M3 8h10m-4-4 4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>
        </Wrap>
      </section>

      {/* ============ VALUE JOURNEY ============ */}
      <section className="border-t border-navy/10 bg-white py-20 md:py-24">
        <Wrap>
          <div data-reveal="fade">
            <Label>{t.journey.eyebrow}</Label>
          </div>
          <h2 data-reveal="up" style={delay(80)} className="mt-3 text-3xl font-bold text-navy sm:text-4xl">
            {t.journey.title}
          </h2>
          <ol data-observe className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {t.journey.steps.map((s, i) => (
              <li key={s.title}>
                {/* Mstari unajaa kwa zamu, kama vichupo vya hero */}
                <span className="relative block h-[3px] overflow-hidden bg-navy/10">
                  <span className="line-draw absolute inset-0 bg-gold" style={delay(200 + i * 250)} />
                </span>
                <p className="mt-5 text-sm font-bold text-gold-dark">{pad(i + 1)}</p>
                <h3 className="mt-1.5 text-lg font-bold leading-snug text-navy">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink/70">{s.text}</p>
              </li>
            ))}
          </ol>
        </Wrap>
      </section>

      {/* ============ TESFOS (dark feature) ============ */}
      <section className="overflow-hidden bg-navy text-white">
        <Wrap className="grid items-center gap-12 py-20 md:py-24 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <div data-reveal="fade">
              <Label light>{t.tesfos.eyebrow}</Label>
            </div>
            <h2 data-reveal="up" style={delay(80)} className="mt-3 text-3xl font-bold sm:text-[2.6rem]">
              {t.tesfos.title}
            </h2>
            <p data-reveal="up" style={delay(140)} className="mt-3 flex flex-wrap items-center gap-3">
              <span className="rounded-sm bg-gold px-2 py-0.5 text-xs font-bold text-navy">{t.tesfos.badge}</span>
              <span className="italic text-white/70">{t.tesfos.tagline}</span>
            </p>
            <p data-reveal="up" style={delay(200)} className="mt-6 text-lg leading-relaxed text-white/75">
              {t.tesfos.body}
            </p>
            <div data-reveal="up" style={delay(260)} className="mt-8">
              <Link
                href={href(lang, routes.tesfos)}
                className="inline-flex items-center gap-2 rounded-sm bg-gold px-6 py-3 text-[15px] font-bold text-navy transition-colors hover:bg-gold-light"
              >
                {t.tesfos.cta}
                <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M3 8h10m-4-4 4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>
          <div data-reveal="scale" className="relative">
            <div className="absolute inset-10 rounded-full bg-gold/20 blur-3xl" aria-hidden />
            <Image
              src="/images/tesfos-book.png"
              alt={t.tesfos.title}
              width={700}
              height={415}
              className="float-slow relative w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.5)]"
            />
          </div>
        </Wrap>
      </section>

      {/* ============ QUOTE ============ */}
      <section className="bg-mist py-20 md:py-24">
        <Wrap className="grid items-center gap-10 md:grid-cols-[auto_1fr] md:gap-16">
          <div data-reveal="scale" className="mx-auto w-48 md:w-64">
            <Image
              src="/images/john-gunga.jpg"
              alt={t.quote.name}
              width={293}
              height={293}
              className="aspect-square w-full object-cover"
            />
          </div>
          <figure>
            <blockquote data-reveal="up" className="text-2xl font-bold leading-snug text-navy sm:text-[2.1rem]">
              <span className="text-gold">“</span>
              {t.quote.text}
              <span className="text-gold">”</span>
            </blockquote>
            <figcaption data-reveal="up" style={delay(150)} className="mt-6 border-l-[3px] border-gold pl-4">
              <strong className="block text-navy">{t.quote.name}</strong>
              <span className="text-sm text-ink/65">{t.quote.role}</span>
            </figcaption>
          </figure>
        </Wrap>
      </section>
    </>
  );
}
