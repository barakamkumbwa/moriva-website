import Image from "next/image";
import Link from "next/link";
import CountUp from "@/components/CountUp";
import { delay, pad } from "@/components/ui";
import { href, loadPage } from "@/lib/i18n";
import { routes } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

/* ------------------------------------------------------------------
   Vipande vidogo vya ukurasa huu (mtindo mmoja kwa sehemu zote)
   ------------------------------------------------------------------ */

// Upana sawa na navbar
function Wrap({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1440px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

// Kichwa cha kila sehemu: lebo ndogo ya dhahabu + kichwa kikubwa + maelezo mafupi
function Heading({
  label,
  title,
  text,
  light = false,
  action,
}: {
  label: string;
  title: string;
  text?: string;
  light?: boolean;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div className="max-w-2xl">
        <p data-reveal="fade" className={`text-sm font-bold uppercase tracking-[0.18em] ${light ? "text-gold" : "text-gold-dark"}`}>
          {label}
        </p>
        <h2
          data-reveal="up"
          style={delay(80)}
          className={`mt-3 text-3xl font-bold leading-tight sm:text-[2.5rem] ${light ? "text-white" : "text-navy"}`}
        >
          {title}
        </h2>
        {text && (
          <p data-reveal="up" style={delay(160)} className={`mt-4 text-lg ${light ? "text-white/70" : "text-ink/65"}`}>
            {text}
          </p>
        )}
      </div>
      {action && (
        <div data-reveal="fade" style={delay(200)} className="shrink-0">
          {action}
        </div>
      )}
    </div>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M3 8h10m-4-4 4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Kitufe kikuu (gold) na link ya maandishi
function PrimaryButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 rounded-md bg-gold px-7 py-3.5 text-[15px] font-bold text-navy transition-colors hover:bg-gold-light"
    >
      {children}
      <Arrow />
    </Link>
  );
}

function TextLink({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 text-[15px] font-bold transition-colors ${
        light ? "text-white hover:text-gold" : "text-navy hover:text-gold-dark"
      }`}
    >
      {children}
      <Arrow />
    </Link>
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

// Picha ya kila sekta (01..07). contain = picha isikatwe (TESFOS book)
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

  return (
    <>
      {/* ============ HERO: picha moja, imefunikwa na navy ya MORIVA ============ */}
      <section className="relative isolate flex min-h-[calc(100svh-4rem-5.5rem)] items-center overflow-hidden bg-navy text-white md:min-h-[calc(100svh-4rem-4rem)]">
        <Image src="/images/hero-moriva-energies.jpg" alt="" fill priority sizes="100vw" className="hero-image -z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/85 to-navy/45" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-navy/70 to-transparent" aria-hidden />

        <Wrap className="w-full py-20">
          <div className="hero-in max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">{t.hero.eyebrow}</p>
            <h1 className="mt-5 text-[2.5rem] font-bold leading-[1.08] sm:text-6xl lg:text-[4.2rem]">
              {t.hero.titleStart}
              <span className="text-gold">{t.hero.titleHighlight}</span>
            </h1>
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-white/85 sm:text-xl">{t.hero.body}</p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <PrimaryButton href={href(lang, routes.investment) + "#enquiry"}>{t.hero.primaryCta}</PrimaryButton>
              <TextLink href={href(lang, routes.sectors)} light>
                {t.hero.secondaryCta}
              </TextLink>
            </div>
          </div>
        </Wrap>
      </section>

      {/* ============ UKANDA WA DHAHABU ============ */}
      <section className="bg-gold text-navy">
        <Wrap className="grid grid-cols-2 gap-x-6 gap-y-5 py-6 lg:flex lg:items-center lg:justify-between lg:py-5">
          {t.stats.map((s, i) => (
            <div key={s.label} className="flex items-start gap-2.5 text-[15px] lg:items-center">
              <span className="mt-0.5 text-navy/80 lg:mt-0">{factIcons[i]}</span>
              <p className="flex flex-col lg:flex-row lg:items-center lg:gap-2.5">
                <strong className="font-bold">
                  <CountUp value={s.value} />
                </strong>
                <span className="text-sm text-navy/75 lg:text-[15px]">{s.label}</span>
              </p>
            </div>
          ))}
          <Link
            href={href(lang, routes.contact)}
            className="col-span-2 text-sm font-black uppercase tracking-[0.12em] underline-offset-4 hover:underline"
          >
            {dict.nav.contact}
          </Link>
        </Wrap>
      </section>

      {/* ============ SEKTA: gridi ya kadi 8 (7 + kadi ya kuchunguza) ============ */}
      <section className="bg-white py-24">
        <Wrap>
          <Heading
            label={t.sectors.eyebrow}
            title={t.sectors.title}
            text={t.sectors.subtitle}
            action={<TextLink href={href(lang, routes.sectors)}>{t.sectors.cardCta}</TextLink>}
          />
          <div data-stagger className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {t.sectors.items.map((s, i) => {
              const img = sectorImages[i];
              return (
                <Link
                  key={s.title}
                  href={href(lang, routes.sectors) + `#sector-${i + 1}`}
                  className="group flex flex-col overflow-hidden rounded-xl border border-navy/10 bg-white hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_24px_48px_-24px_rgb(11_31_69/0.35)]"
                >
                  <div className={`relative aspect-[16/10] overflow-hidden ${img.contain ? "bg-navy" : "bg-mist"}`}>
                    <Image
                      src={img.src}
                      alt={s.title}
                      width={img.w}
                      height={img.h}
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className={`h-full w-full transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-105 ${
                        img.contain ? "object-contain p-5" : "object-cover"
                      }`}
                    />
                    <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2 py-0.5 text-xs font-bold text-navy">{pad(i + 1)}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-3.5 sm:p-5">
                    <h3 className="text-sm font-bold leading-snug text-navy sm:text-[17px]">{s.title}</h3>
                    <p className="mt-2 line-clamp-2 hidden text-sm leading-relaxed text-ink/65 sm:block">{s.text}</p>
                  </div>
                </Link>
              );
            })}
            {/* Kadi ya mwisho: chunguza sekta zote */}
            <Link
              href={href(lang, routes.sectors)}
              className="group relative flex flex-col justify-between overflow-hidden rounded-xl bg-navy p-5 text-white hover:-translate-y-1 sm:p-7"
            >
              <span className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold/15 transition-transform duration-700 group-hover:scale-150" aria-hidden />
              <div className="relative">
                <h3 className="text-lg font-bold sm:text-2xl">{t.sectors.cardTitle}</h3>
                <p className="mt-3 hidden text-white/70 sm:block">{t.sectors.cardText}</p>
              </div>
              <span className="relative mt-6 inline-flex items-center gap-2 text-sm font-bold text-gold sm:mt-8 sm:text-base">
                {t.sectors.cardCta}
                <Arrow />
              </span>
            </Link>
          </div>
        </Wrap>
      </section>

      {/* ============ THAMANI IBAKI NYUMBANI (picha + maandishi) ============ */}
      <section className="bg-mist py-24">
        <Wrap className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div data-reveal="clip" className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image src="/images/hero-silos.jpg" alt={t.who.subtitle} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
          <div>
            <p data-reveal="fade" className="text-sm font-bold uppercase tracking-[0.18em] text-gold-dark">
              {t.who.eyebrow}
            </p>
            <h2 data-reveal="up" style={delay(80)} className="mt-3 text-3xl font-bold leading-tight text-navy sm:text-[2.5rem]">
              {t.who.subtitle}
            </h2>
            <p data-reveal="up" style={delay(160)} className="mt-6 text-lg leading-relaxed text-ink/70">
              {t.who.body2Start}
              <strong className="text-navy">{t.who.body2Strong}</strong>
              {t.who.body2End}
            </p>
            <div data-reveal="up" style={delay(240)} className="mt-8">
              <TextLink href={href(lang, routes.about)}>{dict.nav.about}</TextLink>
            </div>
          </div>
        </Wrap>
      </section>

      {/* ============ SAFARI YA THAMANI (hatua 5) ============ */}
      <section className="bg-navy py-24 text-white">
        <Wrap>
          <Heading label={t.journey.eyebrow} title={t.journey.title} light />
          <ol data-observe className="relative grid gap-10 md:grid-cols-5 md:gap-6">
            {/* Mstari unaounganisha hatua (unajichora) */}
            <span className="line-draw absolute left-6 right-6 top-6 hidden h-px bg-gold/60 md:block" aria-hidden />
            {t.journey.steps.map((s, i) => (
              <li key={s.title} data-reveal="up" style={delay(250 + i * 150)} className="relative flex gap-5 md:block">
                <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold bg-navy text-lg font-bold text-gold">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-bold md:mt-6">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/65">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Wrap>
      </section>

      {/* ============ TESFOS ============ */}
      <section className="bg-white py-24">
        <Wrap>
          <div className="grid items-center gap-10 overflow-hidden rounded-2xl border border-navy/10 bg-mist lg:grid-cols-2">
            <div className="p-8 sm:p-12 lg:p-16">
              <p data-reveal="fade" className="text-sm font-bold uppercase tracking-[0.18em] text-gold-dark">
                {t.tesfos.eyebrow}
              </p>
              <h2 data-reveal="up" style={delay(80)} className="mt-3 text-3xl font-bold text-navy sm:text-[2.5rem]">
                {t.tesfos.title}
              </h2>
              <p data-reveal="up" style={delay(140)} className="mt-4 flex flex-wrap items-center gap-3">
                <span className="rounded-md bg-gold px-2.5 py-0.5 text-xs font-bold text-navy">{t.tesfos.badge}</span>
                <span className="italic text-ink/60">{t.tesfos.tagline}</span>
              </p>
              <p data-reveal="up" style={delay(200)} className="mt-6 text-lg leading-relaxed text-ink/70">
                {t.tesfos.body}
              </p>
              <div data-reveal="up" style={delay(260)} className="mt-8">
                <PrimaryButton href={href(lang, routes.tesfos)}>{t.tesfos.cta}</PrimaryButton>
              </div>
            </div>
            <div className="relative flex h-full min-h-72 items-center justify-center bg-navy p-10">
              <div className="absolute inset-16 rounded-full bg-gold/20 blur-3xl" aria-hidden />
              <div data-reveal="scale" className="relative w-full max-w-lg">
                <Image
                  src="/images/tesfos-book.png"
                  alt={t.tesfos.title}
                  width={700}
                  height={415}
                  className="float-slow w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.5)]"
                />
              </div>
            </div>
          </div>
        </Wrap>
      </section>

      {/* ============ NUKUU YA MKURUGENZI ============ */}
      <section className="bg-white pb-24">
        <Wrap>
          <figure className="mx-auto max-w-4xl text-center">
            <blockquote data-reveal="up" className="text-2xl font-bold leading-snug text-navy sm:text-[2.2rem]">
              <span className="text-gold">“</span>
              {t.quote.text}
              <span className="text-gold">”</span>
            </blockquote>
            <figcaption data-reveal="up" style={delay(150)} className="mt-8 flex items-center justify-center gap-4">
              <Image
                src="/images/john-gunga.jpg"
                alt={t.quote.name}
                width={56}
                height={56}
                className="h-14 w-14 rounded-full object-cover ring-2 ring-gold"
              />
              <span className="text-left">
                <strong className="block text-navy">{t.quote.name}</strong>
                <span className="text-sm text-ink/60">{t.quote.role}</span>
              </span>
            </figcaption>
          </figure>
        </Wrap>
      </section>

      {/* ============ WITO WA MWISHO ============ */}
      <section className="bg-gold">
        <Wrap className="flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center">
          <div data-reveal="left">
            <h2 className="text-2xl font-bold text-navy sm:text-3xl">{t.cta.title}</h2>
            <p className="mt-2 text-navy/75">{t.cta.text}</p>
          </div>
          <div data-reveal="right" style={delay(120)}>
            <Link
              href={href(lang, routes.contact)}
              className="group inline-flex items-center gap-2 rounded-md bg-navy px-7 py-3.5 text-[15px] font-bold text-white transition-colors hover:bg-navy-700"
            >
              {t.cta.button}
              <Arrow />
            </Link>
          </div>
        </Wrap>
      </section>
    </>
  );
}
