import Image from "next/image";
import { Badge, ButtonLink, Container, CtaBand, Eyebrow, NumberCard, SectionTitle, pad } from "@/components/ui";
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
      {/* HERO */}
      <section className="border-b-4 border-gold bg-navy text-white">
        <Container className="grid items-center gap-10 py-16 md:py-20 lg:grid-cols-[3fr_2fr]">
          <div className="hero-in">
            <Eyebrow>{p.hero.eyebrow}</Eyebrow>
            <h1 className="text-4xl font-black sm:text-5xl">{p.hero.title}</h1>
            <p className="mt-3 text-xl font-bold text-gold">{p.hero.subtitle}</p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <Badge>{p.hero.badge}</Badge>
              <span className="italic text-white/80">{p.hero.tagline}</span>
            </div>
            <p className="mt-5 text-lg text-white/85">{p.hero.text}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink href={contact}>{p.hero.demo}</ButtonLink>
              <ButtonLink href={contact} variant="outlineGold">
                {p.hero.presentation}
              </ButtonLink>
            </div>
          </div>
          <div className="logo-in bg-white p-4">
            <Image src="/images/tesfos-book.png" alt={p.hero.imageAlt} width={700} height={415} priority className="w-full" />
          </div>
        </Container>
      </section>

      {/* WHAT IT RECORDS */}
      <section>
        <Container className="py-20">
          <SectionTitle eyebrow={p.records.eyebrow} title={p.records.title} />
          <div data-hover="underline" className="grid gap-px sm:grid-cols-2 lg:grid-cols-3">
            {p.records.items.map((r, i) => (
              <NumberCard key={r.title} number={pad(i + 1)} title={r.title} text={r.text} />
            ))}
          </div>
        </Container>
      </section>

      {/* KEY FEATURES */}
      <section className="bg-navy text-white">
        <Container className="py-20">
          <SectionTitle eyebrow={p.features.eyebrow} title={p.features.title} dark />
          <div data-hover="line-top" className="grid gap-px sm:grid-cols-2 lg:grid-cols-5">
            {p.features.items.map((f) => (
              <div key={f.title} className="bg-navy-700 p-5">
                <h3 className="font-bold">{f.title}</h3>
                <p className="mt-2 text-sm text-white/75">{f.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <section className="border-y border-gold/40 bg-[#fdf6dc]">
        <Container className="py-5 text-sm italic text-ink/80">{p.features.note}</Container>
      </section>

      {/* FIRST-PHASE PRIORITIES */}
      <section className="bg-mist">
        <Container className="py-20">
          <SectionTitle eyebrow={p.priorities.eyebrow} title={p.priorities.title} />
          <div data-hover="lift" className="grid gap-px md:grid-cols-3">
            {p.priorities.items.map((item) => (
              <div key={item.title} className="bg-white p-6">
                <h3 className="font-bold text-navy">{item.title}</h3>
                <div className="my-2">
                  <Badge muted={!item.priority}>{item.priority ? t.common.priority : t.common.inPreparation}</Badge>
                </div>
                <p className="text-sm">{item.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ROADMAP */}
      <section className="bg-navy text-white">
        <Container className="py-20">
          <SectionTitle eyebrow={p.roadmap.eyebrow} title={p.roadmap.title} dark />
          <div data-hover="glow" className="grid gap-4 md:grid-cols-3">
            {p.roadmap.phases.map((ph) => (
              <div key={ph.phase} className="border-t-4 border-gold bg-navy-700 p-6">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold">{ph.phase}</p>
                <p className="mt-2 text-2xl font-black">{ph.years}</p>
                <p className="mt-1 font-bold text-gold">{ph.name}</p>
                <p className="mt-3 text-sm text-white/80">{ph.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm italic text-white/60">{p.roadmap.note}</p>
        </Container>
      </section>

      <CtaBand {...p.cta} href={contact} />
    </>
  );
}
