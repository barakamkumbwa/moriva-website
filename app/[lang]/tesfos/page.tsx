import Image from "next/image";
import Link from "next/link";
import Veins from "@/components/Veins";
import { Badge, ButtonLink, Container, CtaBand, Eyebrow, NumberCard, Section, SectionTitle, delay, pad } from "@/components/ui";
import { href, loadPage, pageMetadata } from "@/lib/i18n";
import { routes } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

export const generateMetadata = ({ params }: Props) => pageMetadata(params, "tesfos");

export default async function TesfosPage({ params }: Props) {
  const { lang, t } = await loadPage(params);
  const p = t.tesfosPage;
  const contact = href(lang, routes.contact) + "#message";

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative isolate overflow-hidden bg-navy pt-20 text-white">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_70%_at_80%_50%,var(--color-navy-600),transparent_70%)]" />
        <Veins className="-z-10 opacity-60" />
        <Container className="grid items-center gap-14 py-16 md:py-24 lg:grid-cols-[1.1fr_1fr]">
          <div className="hero-in">
            <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs font-bold text-white/55">
              <Link href={href(lang)} className="transition-colors hover:text-gold">
                {t.nav.home}
              </Link>
              <span className="text-gold">/</span>
              <span className="text-white/85">{t.nav.tesfos}</span>
            </nav>
            <Eyebrow>{p.hero.eyebrow}</Eyebrow>
            <h1 className="text-4xl font-black leading-[1.05] sm:text-6xl">{p.hero.title}</h1>
            <p className="mt-4 text-xl font-black text-gold sm:text-2xl">{p.hero.subtitle}</p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Badge>{p.hero.badge}</Badge>
              <span className="italic text-white/70">{p.hero.tagline}</span>
            </div>
            <p className="mt-6 text-lg leading-relaxed text-white/80">{p.hero.text}</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <ButtonLink href={contact}>{p.hero.demo}</ButtonLink>
              <ButtonLink href={contact} variant="outlineGold">
                {p.hero.presentation}
              </ButtonLink>
            </div>
          </div>
          <div className="relative" style={{ animation: "fade-in 1.2s ease both 0.5s" }}>
            <div className="absolute inset-8 rounded-full bg-gold/25 blur-3xl" aria-hidden />
            <Image
              src="/images/tesfos-book.png"
              alt={p.hero.imageAlt}
              width={700}
              height={415}
              priority
              className="float-slow relative w-full drop-shadow-[0_35px_45px_rgba(0,0,0,0.5)]"
            />
          </div>
        </Container>
        <div className="h-1 bg-gradient-to-r from-gold via-gold-light to-gold-dark" />
      </section>

      {/* ============ WHAT IT RECORDS ============ */}
      <Section>
        <Container>
          <SectionTitle eyebrow={p.records.eyebrow} title={p.records.title} />
          <div data-stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {p.records.items.map((r, i) => (
              <NumberCard key={r.title} number={pad(i + 1)} title={r.title} text={r.text} />
            ))}
          </div>
        </Container>
      </Section>

      {/* ============ KEY FEATURES ============ */}
      <Section tone="navy" className="overflow-hidden">
        <Veins className="opacity-20" />
        <Container className="relative">
          <SectionTitle eyebrow={p.features.eyebrow} title={p.features.title} dark />
          <div data-stagger className="grid gap-px overflow-hidden bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
            {p.features.items.map((f) => (
              <div key={f.title} className="group bg-navy p-6 hover:bg-navy-700">
                <span className="mb-4 block h-1 w-8 bg-gold transition-all duration-500 group-hover:w-14" aria-hidden />
                <h3 className="font-black">{f.title}</h3>
                <p className="mt-2 text-sm text-white/65">{f.text}</p>
              </div>
            ))}
          </div>
          <p data-reveal="up" className="mt-10 border-l-4 border-gold bg-white/5 p-5 text-sm italic leading-relaxed text-white/70">
            {p.features.note}
          </p>
        </Container>
      </Section>

      {/* ============ FIRST-PHASE PRIORITIES ============ */}
      <Section tone="mist">
        <Container>
          <SectionTitle eyebrow={p.priorities.eyebrow} title={p.priorities.title} />
          <div data-stagger className="grid gap-5 md:grid-cols-3">
            {p.priorities.items.map((item) => (
              <div
                key={item.title}
                className={`relative overflow-hidden bg-white p-8 ring-1 hover:-translate-y-1 hover:shadow-[0_24px_50px_-20px_rgb(11_31_69/0.3)] ${
                  item.priority ? "ring-gold/60" : "ring-navy/10"
                }`}
              >
                {item.priority && <span className="absolute inset-x-0 top-0 h-1 bg-gold" aria-hidden />}
                <Badge muted={!item.priority}>{item.priority ? t.common.priority : t.common.inPreparation}</Badge>
                <h3 className="mt-5 text-xl font-black text-navy">{item.title}</h3>
                <p className="mt-2 text-ink/70">{item.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* ============ ROADMAP (timeline) ============ */}
      <Section tone="navy">
        <Container>
          <SectionTitle eyebrow={p.roadmap.eyebrow} title={p.roadmap.title} dark />
          <div data-observe className="relative grid gap-8 md:grid-cols-3">
            <span className="line-draw absolute left-0 right-0 top-[7px] hidden h-0.5 bg-gold/70 md:block" aria-hidden />
            {p.roadmap.phases.map((ph, i) => (
              <div key={ph.phase} data-reveal="up" style={delay(300 + i * 200)} className="relative md:pt-10">
                <span className="absolute left-0 top-0 hidden h-4 w-4 rounded-full bg-gold ring-4 ring-navy md:block" aria-hidden />
                <div className="h-full bg-navy-700/70 p-7 ring-1 ring-white/10 transition-colors duration-500 hover:bg-navy-700">
                  <p className="text-xs font-black uppercase tracking-[0.25em] text-gold">{ph.phase}</p>
                  <p className="mt-3 text-3xl font-black">{ph.years}</p>
                  <p className="mt-1 text-lg font-black text-gold">{ph.name}</p>
                  <p className="mt-4 text-[15px] leading-relaxed text-white/70">{ph.text}</p>
                </div>
              </div>
            ))}
          </div>
          <p data-reveal="fade" className="mt-10 max-w-4xl text-sm italic text-white/50">
            {p.roadmap.note}
          </p>
        </Container>
      </Section>

      <CtaBand {...p.cta} href={contact} />
    </>
  );
}
