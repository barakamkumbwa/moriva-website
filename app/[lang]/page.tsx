import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";
import { getDictionary, href, isLocale } from "@/lib/i18n";
import { routes } from "@/lib/site";

const pad = (n: number) => String(n).padStart(2, "0");

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang).home;

  return (
    <>
      {/* HERO */}
      <section className="bg-navy text-white">
        <Container className="grid items-center gap-10 py-16 md:py-24 lg:grid-cols-[1fr_auto]">
          <div className="hero-in max-w-2xl">
            <Eyebrow>{t.hero.eyebrow}</Eyebrow>
            <h1 className="text-4xl font-black leading-tight sm:text-5xl">
              {t.hero.titleStart}
              <span className="text-gold">{t.hero.titleHighlight}</span>
            </h1>
            <p className="mt-6 text-lg text-white/85">{t.hero.body}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink href={href(lang, routes.investment)}>{t.hero.primaryCta}</ButtonLink>
              <ButtonLink href={href(lang, routes.sectors)} variant="outline">
                {t.hero.secondaryCta}
              </ButtonLink>
            </div>
          </div>
          <Image
            src="/images/logo.png"
            alt={t.hero.logoAlt}
            width={320}
            height={320}
            priority
            className="logo-in mx-auto h-56 w-56 sm:h-72 sm:w-72 lg:h-80 lg:w-80"
          />
        </Container>
      </section>

      {/* STATS BAR */}
      <section className="bg-gold text-navy">
        <Container className="grid grid-cols-2 gap-6 py-8 text-center md:grid-cols-4">
          {t.stats.map((s) => (
            <div key={s.label}>
              <p className="text-lg font-black sm:text-xl">{s.value}</p>
              <p className="text-sm">{s.label}</p>
            </div>
          ))}
        </Container>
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
