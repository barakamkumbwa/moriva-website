import Image from "next/image";
import Link from "next/link";
import CountUp from "@/components/CountUp";
import Veins from "@/components/Veins";
import { Badge, ButtonLink, Container, CtaBand, Eyebrow, Section, SectionTitle, delay, pad } from "@/components/ui";
import { href, loadPage } from "@/lib/i18n";
import { routes } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

export default async function HomePage({ params }: Props) {
  const { lang, t: dict } = await loadPage(params);
  const t = dict.home;

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-navy pt-20 text-white">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_60%_at_75%_40%,var(--color-navy-600),transparent_70%)]" />
        {/* Picha ya nyuma: hafifu sana (opacity iko kwenye wrapper ili animation isiifute) */}
        <div className="absolute inset-0 -z-20 opacity-[0.13] mix-blend-luminosity" aria-hidden>
          <Image src="/images/hero-moriva-energies.jpg" alt="" fill priority sizes="100vw" className="hero-image object-cover" />
        </div>
        <Veins className="-z-10 opacity-75" />

        <Container className="grid flex-1 items-center gap-14 py-14 lg:grid-cols-[1.25fr_1fr]">
          <div className="hero-in">
            <Eyebrow>{t.hero.eyebrow}</Eyebrow>
            <h1 className="text-[2.6rem] font-black leading-[1.05] sm:text-6xl lg:text-[4.25rem]">
              {t.hero.titleStart}
              <span className="text-gold">{t.hero.titleHighlight}</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/80">{t.hero.body}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <ButtonLink href={href(lang, routes.investment) + "#enquiry"}>{t.hero.primaryCta}</ButtonLink>
              <ButtonLink href={href(lang, routes.sectors)} variant="outline">
                {t.hero.secondaryCta}
              </ButtonLink>
            </div>
          </div>

          {/* Nembo: pete ya dhahabu inazunguka polepole, nembo inaelea */}
          <div className="relative mx-auto aspect-square w-64 sm:w-80 lg:w-[26rem]" style={{ animation: "fade-in 1.4s ease both 0.4s" }}>
            <div className="absolute -inset-6 animate-[spin_40s_linear_infinite] rounded-full border border-dashed border-gold/40" />
            <div className="absolute -inset-12 animate-[spin_70s_linear_infinite_reverse] rounded-full border border-gold/15" />
            <div className="float-slow absolute inset-0">
              <div className="logo-halo h-full w-full rounded-full">
                <Image src="/images/logo.png" alt={t.hero.logoAlt} width={640} height={640} priority className="h-full w-full" />
              </div>
            </div>
          </div>
        </Container>

        <div className="mb-6 hidden justify-center md:flex" aria-hidden>
          <div className="flex h-10 w-6 justify-center rounded-full border-2 border-white/30 pt-2">
            <span className="scroll-cue h-2 w-1 rounded-full bg-gold" />
          </div>
        </div>
      </section>

      {/* ============ STATS ============ */}
      <section className="relative z-10 bg-gold text-navy">
        <Container className="grid grid-cols-2 divide-navy/15 md:grid-cols-4 md:divide-x" >
          {t.stats.map((s, i) => (
            <div key={s.label} data-reveal="up" style={delay(i * 100)} className="px-4 py-9 text-center">
              <p className="text-xl font-black sm:text-2xl">
                <CountUp value={s.value} />
              </p>
              <p className="mt-1 text-sm text-navy/75">{s.label}</p>
            </div>
          ))}
        </Container>
      </section>

      {/* ============ WHO WE ARE ============ */}
      <Section>
        <Container className="grid items-center gap-16 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <SectionTitle eyebrow={t.who.eyebrow} title={t.who.title} className="mb-8" />
            <p data-reveal="up" className="text-lg leading-relaxed text-ink/80">
              {t.who.body}
            </p>
            <div data-reveal="up" style={delay(120)} className="mt-8 border-l-4 border-gold bg-mist p-6">
              <h3 className="text-lg font-black text-navy">{t.who.subtitle}</h3>
              <p className="mt-2 leading-relaxed text-ink/80">
                {t.who.body2Start}
                <strong className="text-navy">{t.who.body2Strong}</strong>
                {t.who.body2End}
              </p>
            </div>
          </div>

          <figure data-reveal="scale" className="relative mx-auto w-full max-w-md">
            <div className="absolute -bottom-5 -right-5 h-full w-full border-2 border-gold" aria-hidden />
            <div className="group relative overflow-hidden bg-navy">
              <Image
                src="/images/tanzanite.jpg"
                alt={t.who.imageAlt}
                width={800}
                height={811}
                className="w-full transition-transform duration-[1.5s] ease-[var(--ease-out-expo)] group-hover:scale-105"
              />
            </div>
            <figcaption className="relative mt-8 text-center text-sm italic text-ink/60">{t.who.imageCaption}</figcaption>
          </figure>
        </Container>
      </Section>

      {/* ============ SECTORS ============ */}
      <Section tone="mist">
        <Container>
          <SectionTitle eyebrow={t.sectors.eyebrow} title={t.sectors.title} text={t.sectors.subtitle} />
          <div data-stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.sectors.items.map((s, i) => (
              <Link
                key={s.title}
                href={href(lang, routes.sectors) + `#sector-${i + 1}`}
                className="group relative flex flex-col overflow-hidden bg-white p-7 ring-1 ring-navy/10 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-25px_rgb(11_31_69/0.4)]"
              >
                <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
                <span className="text-4xl font-black text-gold/90">{pad(i + 1)}</span>
                <h3 className="mt-5 text-lg font-black leading-snug text-navy">{s.title}</h3>
                <p className="mt-2 text-[15px] text-ink/70">{s.text}</p>
              </Link>
            ))}
            <Link
              href={href(lang, routes.sectors)}
              className="group relative flex flex-col justify-between overflow-hidden bg-navy p-7 text-white"
            >
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-gold transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-y-100" />
              <div className="relative transition-colors duration-500 group-hover:text-navy">
                <h3 className="text-xl font-black">{t.sectors.cardTitle}</h3>
                <p className="mt-3 text-[15px] text-white/75 transition-colors duration-500 group-hover:text-navy/80">
                  {t.sectors.cardText}
                </p>
              </div>
              <p className="relative mt-8 flex items-center gap-3 text-xs font-black uppercase tracking-[0.18em] text-gold transition-colors duration-500 group-hover:text-navy">
                {t.sectors.cardCta}
                <span className="h-px w-8 bg-current transition-all duration-500 group-hover:w-14" />
              </p>
            </Link>
          </div>
        </Container>
      </Section>

      {/* ============ VALUE JOURNEY ============ */}
      <Section tone="navy" className="overflow-hidden">
        <Veins className="opacity-30" />
        <Container className="relative">
          <SectionTitle eyebrow={t.journey.eyebrow} title={t.journey.title} dark />
          <ol data-observe className="relative grid gap-10 md:grid-cols-5 md:gap-6">
            {/* Mstari unaojichora unaounganisha hatua */}
            <span className="line-draw absolute left-6 right-6 top-6 hidden h-0.5 bg-gradient-to-r from-gold via-gold-light to-gold md:block" aria-hidden />
            <span className="line-draw-y absolute bottom-6 left-6 top-6 w-0.5 bg-gold md:hidden" aria-hidden />
            {t.journey.steps.map((s, i) => (
              <li key={s.title} data-reveal="up" style={delay(300 + i * 180)} className="relative pl-20 md:pl-0">
                <span className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full bg-gold text-lg font-black text-navy ring-8 ring-navy md:relative">
                  {i + 1}
                </span>
                <h3 className="text-lg font-black md:mt-6">{s.title}</h3>
                <p className="mt-2 text-[15px] text-white/70">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* ============ TESFOS ============ */}
      <Section>
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <div data-reveal="left" className="relative overflow-hidden bg-navy p-10 sm:p-14">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gold/10 blur-2xl" aria-hidden />
            <p className="text-5xl font-black text-gold sm:text-6xl">TESFOS</p>
            <p className="mt-1 text-2xl font-black text-white">DAFTARI-JANJA</p>
            <p className="mt-2 italic text-white/70">{t.tesfos.tagline}</p>
            <Image
              src="/images/tesfos-book.png"
              alt={t.tesfos.title}
              width={700}
              height={415}
              className="float-slow relative mt-8 w-full drop-shadow-[0_25px_35px_rgba(0,0,0,0.45)]"
            />
          </div>
          <div>
            <div data-reveal="fade">
              <Eyebrow>{t.tesfos.eyebrow}</Eyebrow>
            </div>
            <h2 data-reveal="up" className="text-3xl font-black text-navy sm:text-4xl">
              {t.tesfos.title}
            </h2>
            <div data-reveal="up" style={delay(100)} className="mt-4">
              <Badge>{t.tesfos.badge}</Badge>
            </div>
            <p data-reveal="up" style={delay(180)} className="mt-6 text-lg leading-relaxed text-ink/80">
              {t.tesfos.body}
            </p>
            <div data-reveal="up" style={delay(260)} className="mt-8">
              <ButtonLink href={href(lang, routes.tesfos)}>{t.tesfos.cta}</ButtonLink>
            </div>
          </div>
        </Container>
      </Section>

      {/* ============ QUOTE ============ */}
      <Section tone="haze" className="overflow-hidden">
        <Container className="relative">
          <span
            aria-hidden
            className="pointer-events-none absolute -top-16 left-0 select-none font-serif text-[16rem] leading-none text-gold/20"
          >
            “
          </span>
          <figure className="relative mx-auto max-w-4xl text-center">
            <blockquote data-reveal="up" className="text-2xl font-black italic leading-snug text-navy sm:text-4xl">
              “{t.quote.text}”
            </blockquote>
            <figcaption data-reveal="up" style={delay(200)} className="mt-10 flex items-center justify-center gap-4">
              <Image
                src="/images/john-gunga.jpg"
                alt={t.quote.name}
                width={64}
                height={64}
                className="h-16 w-16 rounded-full object-cover ring-4 ring-gold"
              />
              <span className="text-left">
                <strong className="block text-navy">{t.quote.name}</strong>
                <span className="text-sm text-ink/70">{t.quote.role}</span>
              </span>
            </figcaption>
          </figure>
        </Container>
      </Section>

      <CtaBand title={t.cta.title} text={t.cta.text} button={t.cta.button} href={href(lang, routes.contact)} />
    </>
  );
}
