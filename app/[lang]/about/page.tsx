import Image from "next/image";
import { Container, NumberCard, PageHero, SectionTitle, pad } from "@/components/ui";
import { loadPage, pageMetadata } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

export const generateMetadata = ({ params }: Props) => pageMetadata(params, "about");

export default async function AboutPage({ params }: Props) {
  const { t } = await loadPage(params);
  const a = t.about;

  return (
    <>
      <PageHero {...a.hero} />

      {/* OUR STORY + EMBLEM */}
      <section>
        <Container className="grid gap-12 py-20 lg:grid-cols-[3fr_2fr]">
          <div>
            <SectionTitle eyebrow={a.story.eyebrow} title={a.story.title} />
            {a.story.paragraphs.map((p) => (
              <p key={p.slice(0, 20)} className="mb-4 leading-relaxed">
                {p}
              </p>
            ))}
          </div>
          <aside className="self-start bg-mist p-8 text-center">
            <Image
              src="/images/logo.png"
              alt={a.story.emblemAlt}
              width={160}
              height={160}
              className="mx-auto mb-4 h-32 w-32"
            />
            <h3 className="mb-3 font-bold text-navy">{a.story.emblemTitle}</h3>
            {a.story.emblem.map((e) => (
              <p key={e.strong} className="text-sm">
                {e.start}
                <strong>{e.strong}</strong>
                {e.end}
              </p>
            ))}
          </aside>
        </Container>
      </section>

      {/* VISION & MISSION */}
      <section className="bg-mist">
        <Container className="grid py-16 md:grid-cols-2">
          <div className="bg-navy p-10 text-white">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-gold">{a.vision.label}</p>
            <p className="text-xl font-bold leading-relaxed">{a.vision.text}</p>
          </div>
          <div className="bg-gold p-10 text-navy">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-navy/70">{a.mission.label}</p>
            <p className="text-xl font-bold leading-relaxed">{a.mission.text}</p>
          </div>
        </Container>
      </section>

      {/* VALUES */}
      <section>
        <Container className="py-20">
          <SectionTitle eyebrow={a.values.eyebrow} title={a.values.title} />
          <div data-hover="line-left" className="grid gap-px sm:grid-cols-2 lg:grid-cols-4">
            {a.values.items.map((v, i) => (
              <NumberCard key={v.title} number={pad(i + 1)} title={v.title} text={v.text} />
            ))}
          </div>
        </Container>
      </section>

      {/* LEADERSHIP */}
      <section id="leadership" className="scroll-mt-20 bg-mist">
        <Container className="py-20">
          <SectionTitle eyebrow={a.leadership.eyebrow} title={a.leadership.title} />

          <div className="grid items-center gap-8 border border-navy/10 bg-white p-6 md:grid-cols-[220px_1fr] md:p-8">
            <Image
              src="/images/john-gunga.jpg"
              alt={a.leadership.ceo.name}
              width={293}
              height={293}
              className="w-full max-w-[220px]"
            />
            <div>
              <h3 className="text-2xl font-black text-navy">{a.leadership.ceo.name}</h3>
              <p className="mb-3 text-sm font-bold text-gold">{a.leadership.ceo.role}</p>
              <p className="mb-4">{a.leadership.ceo.bio}</p>
              <blockquote className="border-l-4 border-gold pl-4 italic text-navy">
                “{a.leadership.ceo.quote}”
              </blockquote>
            </div>
          </div>

          <div data-hover="lift" className="mt-8 grid gap-px md:grid-cols-2">
            {a.leadership.others.map((p) => (
              <div key={p.name} className="bg-white p-6">
                <h3 className="text-lg font-black text-navy">{p.name}</h3>
                <p className="mb-2 text-sm font-bold text-gold">{p.role}</p>
                <p className="text-sm">{p.bio}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* COMPANY INFO */}
      <section className="bg-navy text-white">
        <Container className="py-20">
          <SectionTitle eyebrow={a.info.eyebrow} title={a.info.title} dark />
          <dl data-hover="glow" className="grid gap-px sm:grid-cols-2 lg:grid-cols-4">
            {a.info.items.map((item) => (
              <div key={item.label} className="bg-navy-700 p-5">
                <dt className="text-[11px] font-bold uppercase tracking-[0.25em] text-gold">{item.label}</dt>
                <dd className="mt-2 font-bold">{item.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>
    </>
  );
}
