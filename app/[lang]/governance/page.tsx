import Veins from "@/components/Veins";
import { Container, CtaBand, NumberCard, PageHero, Section, SectionTitle, delay, pad } from "@/components/ui";
import { href, loadPage, pageMetadata } from "@/lib/i18n";
import { routes } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

export const generateMetadata = ({ params }: Props) => pageMetadata(params, "governance");

export default async function GovernancePage({ params }: Props) {
  const { lang, t } = await loadPage(params);
  const g = t.governance;
  const levels = g.structure.levels;

  return (
    <>
      <PageHero {...g.hero} image="/images/hero-pipelines.jpg" crumbs={{ home: t.nav.home, homeHref: href(lang) }} />

      {/* ============ STRUCTURE (org chart inayojichora) ============ */}
      <Section>
        <Container>
          <SectionTitle eyebrow={g.structure.eyebrow} title={g.structure.title} center />
          <div data-observe className="flex flex-col items-center">
            {levels.map((level, i) => {
              const last = i === levels.length - 1;
              return (
                <div key={level} className="flex w-full max-w-md flex-col items-center">
                  <div
                    data-reveal="scale"
                    style={delay(i * 350)}
                    className={`w-full px-6 py-4 text-center text-sm font-black uppercase tracking-[0.14em] shadow-lg ${
                      last ? "bg-gold text-navy shadow-gold/30" : "bg-navy text-white shadow-navy/20"
                    }`}
                  >
                    {level}
                  </div>
                  <span className="line-draw-y h-10 w-0.5 bg-gold" style={delay(i * 350 + 250)} aria-hidden />
                </div>
              );
            })}

            {/* Mstari mlalo unaounganisha idara zote */}
            <div className="relative w-full">
              <span
                className="line-draw absolute left-[10%] right-[10%] top-0 hidden h-0.5 bg-gold lg:block"
                style={delay(levels.length * 350 + 100)}
                aria-hidden
              />
              <div className="grid gap-4 pt-0 sm:grid-cols-2 lg:grid-cols-5 lg:pt-8">
                {g.structure.departments.map((d, i) => (
                  <div key={d} className="relative flex flex-col items-center">
                    <span
                      className="line-draw-y absolute -top-8 hidden h-8 w-0.5 bg-gold lg:block"
                      style={delay(levels.length * 350 + 500)}
                      aria-hidden
                    />
                    <div
                      data-reveal="up"
                      style={delay(levels.length * 350 + 600 + i * 90)}
                      className="flex h-full w-full items-center justify-center bg-haze p-5 text-center text-sm font-black text-navy ring-1 ring-navy/10 transition-colors duration-300 hover:bg-gold"
                    >
                      {d}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <p data-reveal="fade" className="mt-8 text-sm italic text-ink/55">
              {g.structure.note}
            </p>
          </div>
        </Container>
      </Section>

      {/* ============ SIX FOUNDATIONS ============ */}
      <Section tone="mist">
        <Container>
          <SectionTitle eyebrow={g.foundations.eyebrow} title={g.foundations.title} />
          <div data-stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {g.foundations.items.map((f) => (
              <div
                key={f.title}
                className="group relative overflow-hidden bg-white p-7 ring-1 ring-navy/10 hover:-translate-y-1 hover:shadow-[0_24px_50px_-20px_rgb(11_31_69/0.3)]"
              >
                <span className="absolute inset-y-0 left-0 w-1 bg-gold/30 transition-colors duration-500 group-hover:bg-gold" aria-hidden />
                <h3 className="text-lg font-black text-navy">{f.title}</h3>
                <p className="mt-2 text-[15px] text-ink/70">{f.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* ============ ESG ============ */}
      <Section tone="navy" className="overflow-hidden">
        <Veins className="opacity-25" />
        <Container className="relative">
          <SectionTitle eyebrow={g.esg.eyebrow} title={g.esg.title} text={g.esg.text} dark />
          <div data-stagger className="grid gap-5 md:grid-cols-3">
            {g.esg.items.map((e) => (
              <div key={e.letter} className="group relative overflow-hidden bg-navy-700/60 p-8 ring-1 ring-white/10 hover:bg-navy-700">
                <span
                  className="absolute -right-4 -top-8 text-[10rem] font-black leading-none text-white/[0.04] transition-colors duration-700 group-hover:text-gold/10"
                  aria-hidden
                >
                  {e.letter}
                </span>
                <p className="relative text-6xl font-black text-gold">{e.letter}</p>
                <h3 className="relative mt-4 text-xl font-black">{e.title}</h3>
                <p className="relative mt-3 text-[15px] leading-relaxed text-white/70">{e.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* ============ LEGAL POWERS ============ */}
      <Section>
        <Container>
          <SectionTitle eyebrow={g.powers.eyebrow} title={g.powers.title} />
          <div data-stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {g.powers.items.map((p, i) => (
              <NumberCard key={p.title} number={pad(i + 1)} title={p.title} text={p.text} />
            ))}
          </div>
        </Container>
      </Section>

      <CtaBand {...g.cta} href={href(lang, routes.contact)} />
    </>
  );
}
