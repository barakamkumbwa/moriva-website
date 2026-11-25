import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";
import { getDictionary, href, isLocale } from "@/lib/i18n";
import { heroImage, routes } from "@/lib/site";

const pad = (n: number) => String(n).padStart(2, "0");

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M3 8h10m-4-4 4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Icons ndogo za ukanda wa dhahabu (kwa mpangilio wa t.stats)
const icon = (d: string) => (
  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
);
const factIcons = [
  icon("M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"),
  icon("M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"),
  icon("M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2zM4 5v16M8 7h7"),
  icon("M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"),
];

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang).home;

  return (
    <>
      {/* HERO: picha moja kubwa + navy juu yake (mtindo wa TIB) */}
      <section className="relative isolate flex min-h-[560px] items-center overflow-hidden bg-navy text-white lg:min-h-[calc(100svh-7rem-3.5rem-3.5rem)]">
        <Image
          src={heroImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-[75%_center]"
        />
        <div className="absolute inset-0 -z-10 bg-navy/70" aria-hidden />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/80 via-navy/30 to-transparent" aria-hidden />

        <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
          <div className="hero-in max-w-2xl">
            <h1 className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.6rem]">
              {t.hero.titleStart}
              <br className="hidden sm:block" />
              <span className="text-gold">{t.hero.titleHighlight}</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-white/90 sm:text-xl">{t.hero.body}</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                href={href(lang, routes.investment) + "#enquiry"}
                className="group inline-flex items-center gap-2 rounded-md bg-gold px-6 py-3 text-[15px] font-bold text-navy shadow-lg shadow-black/20 transition-colors hover:bg-gold-light"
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
        </div>
      </section>

      {/* UKANDA WA DHAHABU: taarifa fupi, zimetenganishwa kwa mistari */}
      <section data-no-reveal className="bg-gold text-navy">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-center gap-y-3 px-4 py-4 text-[13px] sm:px-6">
          <span className="hidden whitespace-nowrap pr-4 font-black uppercase tracking-wide 2xl:inline">MORIVA GROUP</span>
          {t.stats.map((s, i) => (
            <span
              key={s.label}
              className={`flex items-center gap-2 whitespace-nowrap border-navy/25 px-3.5 ${i === 0 ? "2xl:border-l" : "sm:border-l"}`}
            >
              {factIcons[i]}
              <span>
                <strong className="font-bold">{s.value}</strong> <span className="text-navy/75">{s.label}</span>
              </span>
            </span>
          ))}
          <Link
            href={href(lang, routes.contact)}
            className="whitespace-nowrap border-navy/25 pl-3.5 font-black sm:border-l uppercase tracking-wide underline-offset-4 hover:underline"
          >
            {getDictionary(lang).nav.contact}
          </Link>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section>
        <Container className="grid items-center gap-12 py-20 lg:grid-cols-[3fr_2fr]">
          <div>
            <Eyebrow>{t.who.eyebrow}</Eyebrow>
            <h2 className="text-3xl font-black text-navy sm:text-4xl">{t.who.title}</h2>
            <p className="mt-5 leading-relaxed">{t.who.body}</p>
            <h3 className="mt-6 text-lg font-bold text-navy">{t.who.subtitle}</h3>
            <p className="mt-2 leading-relaxed">
              {t.who.body2Start}
              <strong>{t.who.body2Strong}</strong>
              {t.who.body2End}
            </p>
          </div>
          <figure className="mx-auto max-w-sm">
            <Image
              src="/images/tanzanite.jpg"
              alt={t.who.imageAlt}
              width={537}
              height={544}
              className="w-full shadow-lg"
            />
            <figcaption className="mt-2 text-center text-sm italic text-ink/70">{t.who.imageCaption}</figcaption>
          </figure>
        </Container>
      </section>

      {/* SECTORS */}
      <section className="bg-mist">
        <Container className="py-20">
          <Eyebrow>{t.sectors.eyebrow}</Eyebrow>
          <h2 className="text-3xl font-black text-navy sm:text-4xl">{t.sectors.title}</h2>
          <p className="mt-3">{t.sectors.subtitle}</p>

          <div data-hover="line-top" data-stagger="alt" className="mt-10 grid border-l border-t border-navy/15 sm:grid-cols-2 lg:grid-cols-4">
            {t.sectors.items.map((s, i) => (
              <div key={s.title} className="border-b border-r border-navy/15 bg-white p-6">
                <p className="text-3xl font-black text-gold">{pad(i + 1)}</p>
                <h3 className="mt-3 font-bold text-navy">{s.title}</h3>
                <p className="mt-2 text-sm text-ink/80">{s.text}</p>
              </div>
            ))}
            <Link
              href={href(lang, routes.sectors)}
              className="group flex flex-col justify-center border-b border-r border-navy/15 bg-gold p-6 text-navy"
            >
              <h3 className="font-bold">{t.sectors.cardTitle}</h3>
              <p className="mt-2 text-sm">{t.sectors.cardText}</p>
              <p className="mt-4 text-xs font-bold uppercase tracking-wider">
                {t.sectors.cardCta} <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </p>
            </Link>
          </div>
        </Container>
      </section>

      {/* VALUE JOURNEY */}
      <section className="bg-navy text-white">
        <Container className="py-20">
          <Eyebrow>{t.journey.eyebrow}</Eyebrow>
          <h2 className="text-3xl font-black sm:text-4xl">{t.journey.title}</h2>
          <ol data-hover="glow" className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {t.journey.steps.map((s, i) => (
              <li key={s.title} className="bg-navy-700 p-6">
                <p className="text-3xl font-black text-gold">{i + 1}</p>
                <h3 className="mt-3 font-bold">{s.title}</h3>
                <p className="mt-2 text-sm text-white/75">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* TESFOS */}
      <section>
        <Container className="grid items-center gap-12 py-20 lg:grid-cols-[2fr_3fr]">
          <div className="flex aspect-square max-h-96 w-full flex-col items-center justify-center bg-navy p-8 text-center">
            <p className="text-5xl font-black text-gold sm:text-6xl">TESFOS</p>
            <p className="mt-2 text-2xl font-black text-white">DAFTARI-JANJA</p>
            <p className="mt-3 italic text-white/80">{t.tesfos.tagline}</p>
          </div>
          <div>
            <Eyebrow>{t.tesfos.eyebrow}</Eyebrow>
            <h2 className="text-3xl font-black text-navy sm:text-4xl">{t.tesfos.title}</h2>
            <span className="mt-3 inline-block bg-gold px-2 py-0.5 text-xs font-bold uppercase text-navy">
              {t.tesfos.badge}
            </span>
            <p className="mt-4 leading-relaxed">{t.tesfos.body}</p>
            <div className="mt-6">
              <ButtonLink href={href(lang, routes.tesfos)}>{t.tesfos.cta}</ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {/* QUOTE */}
      <section className="bg-haze">
        <Container className="py-16 text-center">
          <blockquote className="mx-auto max-w-4xl text-2xl font-bold italic text-navy sm:text-3xl">
            “{t.quote.text}”
          </blockquote>
          <p className="mt-5 text-sm">
            <strong>{t.quote.name}</strong>, {t.quote.role}
          </p>
        </Container>
      </section>

      {/* CTA BAND */}
      <section className="bg-gold text-navy">
        <Container className="flex flex-col items-start justify-between gap-6 py-10 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-black">{t.cta.title}</h2>
            <p className="mt-1">{t.cta.text}</p>
          </div>
          <ButtonLink href={href(lang, routes.contact)} variant="navy">
            {t.cta.button}
          </ButtonLink>
        </Container>
      </section>
    </>
  );
}
