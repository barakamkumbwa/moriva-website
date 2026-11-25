import { Container, CtaBand, NumberCard, PageHero, SectionTitle, pad } from "@/components/ui";
import { href, loadPage, pageMetadata } from "@/lib/i18n";
import { routes } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

export const generateMetadata = ({ params }: Props) => pageMetadata(params, "governance");

export default async function GovernancePage({ params }: Props) {
  const { lang, t } = await loadPage(params);
  const g = t.governance;

  return (
    <>
      <PageHero {...g.hero} />

      {/* STRUCTURE (org chart) */}
      <section>
        <Container className="py-20">
          <SectionTitle eyebrow={g.structure.eyebrow} title={g.structure.title} />
          <div className="flex flex-col items-center">
            {g.structure.levels.map((level, i) => (
              <div key={level} className="flex w-full max-w-md flex-col items-center">
                <div
                  className={`w-full px-4 py-3 text-center text-sm font-bold uppercase tracking-wide ${
                    i === g.structure.levels.length - 1 ? "bg-gold text-navy" : "bg-navy text-white"
                  }`}
                >
                  {level}
                </div>
                <span className="py-1 text-gold">▼</span>
              </div>
            ))}
            <div data-hover="fill" className="grid w-full gap-px sm:grid-cols-2 lg:grid-cols-5">
              {g.structure.departments.map((d) => (
                <div key={d} className="flex items-center justify-center bg-haze p-4 text-center text-sm font-bold text-navy">
                  {d}
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm italic text-ink/60">{g.structure.note}</p>
          </div>
        </Container>
      </section>

      {/* SIX FOUNDATIONS */}
      <section className="bg-mist">
        <Container className="py-20">
          <SectionTitle eyebrow={g.foundations.eyebrow} title={g.foundations.title} />
          <div data-hover="line-top" className="grid gap-px sm:grid-cols-2 lg:grid-cols-3">
            {g.foundations.items.map((f) => (
              <div key={f.title} className="bg-white p-6">
                <h3 className="font-bold text-navy">{f.title}</h3>
                <p className="mt-2 text-sm">{f.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ESG */}
      <section className="bg-navy text-white">
        <Container className="py-20">
          <SectionTitle eyebrow={g.esg.eyebrow} title={g.esg.title} text={g.esg.text} dark />
          <div data-hover="glow" className="grid gap-px md:grid-cols-3">
            {g.esg.items.map((e) => (
              <div key={e.letter} className="bg-navy-700 p-6">
                <p className="text-5xl font-black text-gold">{e.letter}</p>
                <h3 className="mt-3 font-bold">{e.title}</h3>
                <p className="mt-2 text-sm text-white/75">{e.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* LEGAL POWERS */}
      <section>
        <Container className="py-20">
          <SectionTitle eyebrow={g.powers.eyebrow} title={g.powers.title} />
          <div data-hover="underline" className="grid gap-px sm:grid-cols-2 lg:grid-cols-3">
            {g.powers.items.map((p, i) => (
              <NumberCard key={p.title} number={pad(i + 1)} title={p.title} text={p.text} />
            ))}
          </div>
        </Container>
      </section>

      <CtaBand {...g.cta} href={href(lang, routes.contact)} />
    </>
  );
}
