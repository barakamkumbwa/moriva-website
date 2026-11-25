import Image from "next/image";
import { Container, NumberCard, PageHero, Section, SectionTitle, delay, pad } from "@/components/ui";
import { href, loadPage, pageMetadata } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

export const generateMetadata = ({ params }: Props) => pageMetadata(params, "about");

const initials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

export default async function AboutPage({ params }: Props) {
  const { lang, t } = await loadPage(params);
  const a = t.about;

  return (
    <>
      <PageHero
        {...a.hero}
        image="/images/sector-agriculture.jpg"
        crumbs={{ home: t.nav.home, homeHref: href(lang) }}
      />

      {/* ============ STORY + EMBLEM ============ */}
      <Section>
        <Container className="grid gap-16 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <SectionTitle eyebrow={a.story.eyebrow} title={a.story.title} className="mb-8" />
            {a.story.paragraphs.map((p, i) => (
              <p key={p.slice(0, 24)} data-reveal="up" style={delay(i * 120)} className="mb-5 text-lg leading-relaxed text-ink/80">
                {p}
              </p>
            ))}
          </div>

          <aside data-reveal="right" className="relative self-start overflow-hidden bg-navy p-10 text-white">
            <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-gold/10 blur-2xl" aria-hidden />
            <div className="relative mx-auto mb-8 w-40">
              <div className="absolute -inset-4 animate-[spin_40s_linear_infinite] rounded-full border border-dashed border-gold/50" />
              <Image src="/images/logo.png" alt={a.story.emblemAlt} width={320} height={320} className="float-slow relative w-40" />
            </div>
            <h3 className="mb-5 text-center text-xl font-black text-gold">{a.story.emblemTitle}</h3>
            <ul className="space-y-4">
              {a.story.emblem.map((e) => (
                <li key={e.strong} className="flex gap-3 text-[15px] text-white/80">
                  <span className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-gold" aria-hidden />
                  <span>
                    {e.start}
                    <strong className="text-white">{e.strong}</strong>
                    {e.end}
                  </span>
                </li>
              ))}
            </ul>
          </aside>
        </Container>
      </Section>

      {/* ============ VISION & MISSION ============ */}
      <section className="bg-mist">
        <Container className="grid gap-0 py-20 md:grid-cols-2 md:py-24">
          <div data-reveal="left" className="relative overflow-hidden bg-navy p-10 text-white sm:p-14">
            <span className="absolute -bottom-10 -right-4 text-[11rem] font-black leading-none text-white/[0.04]" aria-hidden>
              V
            </span>
            <p className="mb-5 flex items-center gap-3 text-xs font-black uppercase tracking-[0.3em] text-gold">
              <span className="h-px w-8 bg-gold" />
              {a.vision.label}
            </p>
            <p className="relative text-2xl font-black leading-snug">{a.vision.text}</p>
          </div>
          <div data-reveal="right" style={delay(150)} className="relative overflow-hidden bg-gold p-10 text-navy sm:p-14">
            <span className="absolute -bottom-10 -right-4 text-[11rem] font-black leading-none text-navy/[0.06]" aria-hidden>
              M
            </span>
            <p className="mb-5 flex items-center gap-3 text-xs font-black uppercase tracking-[0.3em] text-navy/70">
              <span className="h-px w-8 bg-navy/60" />
              {a.mission.label}
            </p>
            <p className="relative text-2xl font-black leading-snug">{a.mission.text}</p>
          </div>
        </Container>
      </section>

      {/* ============ VALUES ============ */}
      <Section>
        <Container>
          <SectionTitle eyebrow={a.values.eyebrow} title={a.values.title} />
          <div data-stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {a.values.items.map((v, i) => (
              <NumberCard key={v.title} number={pad(i + 1)} title={v.title} text={v.text} />
            ))}
          </div>
        </Container>
      </Section>

      {/* ============ LEADERSHIP ============ */}
      <Section id="leadership" tone="mist">
        <Container>
          <SectionTitle eyebrow={a.leadership.eyebrow} title={a.leadership.title} />

          <article className="grid items-center gap-12 bg-white p-8 ring-1 ring-navy/10 md:grid-cols-[280px_1fr] md:p-12">
            <div data-reveal="scale" className="relative mx-auto w-full max-w-[280px]">
              <div className="absolute -bottom-4 -left-4 h-full w-full bg-gold" aria-hidden />
              <Image
                src="/images/john-gunga.jpg"
                alt={a.leadership.ceo.name}
                width={293}
                height={293}
                className="relative w-full grayscale-[15%]"
              />
            </div>
            <div>
              <h3 data-reveal="up" className="text-3xl font-black text-navy">
                {a.leadership.ceo.name}
              </h3>
              <p data-reveal="up" style={delay(80)} className="mt-1 text-sm font-black uppercase tracking-[0.15em] text-gold-dark">
                {a.leadership.ceo.role}
              </p>
              <p data-reveal="up" style={delay(160)} className="mt-5 leading-relaxed text-ink/80">
                {a.leadership.ceo.bio}
              </p>
              <blockquote
                data-reveal="up"
                style={delay(240)}
                className="relative mt-7 border-l-4 border-gold bg-mist py-5 pl-6 pr-5 text-lg italic leading-relaxed text-navy"
              >
                “{a.leadership.ceo.quote}”
              </blockquote>
            </div>
          </article>

          <div data-stagger className="mt-6 grid gap-6 md:grid-cols-2">
            {a.leadership.others.map((p) => (
              <article key={p.name} className="group flex gap-5 bg-white p-8 ring-1 ring-navy/10 hover:-translate-y-1 hover:shadow-[0_24px_50px_-20px_rgb(11_31_69/0.3)]">
                <span
                  aria-hidden
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-navy text-lg font-black text-gold transition-colors duration-500 group-hover:bg-gold group-hover:text-navy"
                >
                  {initials(p.name)}
                </span>
                <div>
                  <h3 className="text-xl font-black text-navy">{p.name}</h3>
                  <p className="mt-1 text-xs font-black uppercase tracking-[0.15em] text-gold-dark">{p.role}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink/75">{p.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* ============ COMPANY INFO ============ */}
      <Section tone="navy">
        <Container>
          <SectionTitle eyebrow={a.info.eyebrow} title={a.info.title} dark />
          <dl data-stagger className="grid gap-px overflow-hidden bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {a.info.items.map((item) => (
              <div key={item.label} className="bg-navy p-6 transition-colors duration-500 hover:bg-navy-700">
                <dt className="text-[11px] font-black uppercase tracking-[0.25em] text-gold">{item.label}</dt>
                <dd className="mt-3 text-lg font-bold leading-snug">{item.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>
    </>
  );
}
