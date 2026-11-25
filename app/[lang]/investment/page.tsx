import MailForm from "@/components/MailForm";
import Veins from "@/components/Veins";
import { Container, Eyebrow, NumberCard, PageHero, Section, SectionTitle, delay, pad } from "@/components/ui";
import { href, loadPage, pageMetadata } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

export const generateMetadata = ({ params }: Props) => pageMetadata(params, "investment");

export default async function InvestmentPage({ params }: Props) {
  const { lang, t } = await loadPage(params);
  const p = t.investment;
  const f = p.enquiry.fields;

  return (
    <>
      <PageHero {...p.hero} image="/images/hero-silos.jpg" crumbs={{ home: t.nav.home, homeHref: href(lang) }} />

      {/* ============ WHY MORIVA ============ */}
      <Section>
        <Container>
          <SectionTitle eyebrow={p.why.eyebrow} title={p.why.title} />
          <div data-stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {p.why.items.map((w, i) => (
              <NumberCard key={w.title} number={pad(i + 1)} title={w.title} text={w.text} />
            ))}
          </div>
        </Container>
      </Section>

      {/* ============ WHY TANZANIA ============ */}
      <Section tone="navy" className="overflow-hidden">
        <Veins className="opacity-25" />
        <Container className="relative">
          <SectionTitle eyebrow={p.tanzania.eyebrow} title={p.tanzania.title} dark />
          <div data-stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {p.tanzania.items.map((item) => (
              <div
                key={item}
                className="group relative flex min-h-40 items-end overflow-hidden bg-navy-700/60 p-7 ring-1 ring-white/10 hover:bg-navy-700"
              >
                <span
                  className="absolute right-6 top-6 h-10 w-10 rotate-45 border-2 border-gold/50 transition-all duration-700 group-hover:rotate-[135deg] group-hover:border-gold"
                  aria-hidden
                />
                <p className="relative text-lg font-black leading-snug">{item}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* ============ PARTNERSHIP MODELS ============ */}
      <Section tone="mist">
        <Container>
          <SectionTitle eyebrow={p.models.eyebrow} title={p.models.title} />
          <div data-stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {p.models.items.map((m) => (
              <div
                key={m.title}
                className="group relative overflow-hidden bg-white p-7 ring-1 ring-navy/10 hover:-translate-y-1 hover:shadow-[0_24px_50px_-20px_rgb(11_31_69/0.3)]"
              >
                <span className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-gold transition-transform duration-500 group-hover:scale-y-100" />
                <h3 className="text-lg font-black leading-snug text-navy">{m.title}</h3>
                <p className="mt-3 text-[15px] text-ink/70">{m.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* ============ EIGHT STEPS (mchakato) ============ */}
      <Section>
        <Container>
          <SectionTitle eyebrow={p.steps.eyebrow} title={p.steps.title} />
          <ol data-observe className="relative grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {p.steps.items.map((step, i) => (
              <li key={step} data-reveal="up" style={delay(150 + i * 90)} className="group relative">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-gold text-lg font-black text-navy transition-colors duration-500 group-hover:bg-gold">
                    {i + 1}
                  </span>
                  <span className="h-px flex-1 bg-gradient-to-r from-gold/70 to-transparent" aria-hidden />
                </div>
                <h3 className="mt-4 text-lg font-black text-navy">{step}</h3>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* ============ ENQUIRY FORM ============ */}
      <Section id="enquiry" tone="haze">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.3fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div data-reveal="fade">
              <Eyebrow>{p.enquiry.eyebrow}</Eyebrow>
            </div>
            <h2 data-reveal="up" className="text-3xl font-black leading-tight text-navy sm:text-4xl">
              {p.enquiry.title}
            </h2>
            <p data-reveal="up" style={delay(100)} className="mt-6 font-bold leading-relaxed text-navy/85">
              {p.enquiry.intro}
            </p>
            <p data-reveal="up" style={delay(180)} className="mt-5 border-l-2 border-gold pl-4 text-sm italic leading-relaxed text-ink/60">
              {p.enquiry.disclaimer}
            </p>
          </div>
          <div data-reveal="up" style={delay(120)} className="bg-white p-8 shadow-[0_40px_80px_-40px_rgb(11_31_69/0.35)] sm:p-10">
            <MailForm
              subject={p.enquiry.subject}
              submitLabel={p.enquiry.submit}
              selectPlaceholder={t.common.selectPlaceholder}
              note={t.common.mailNote}
              fields={[
                { name: "name", label: f.name, required: true },
                { name: "institution", label: f.institution, required: true },
                { name: "email", label: f.email, type: "email", required: true },
                { name: "phone", label: f.phone, type: "tel" },
                { name: "sector", label: f.sector, type: "select", options: t.home.sectors.items.map((s) => s.title) },
                { name: "type", label: f.type, type: "select", options: p.models.items.map((m) => m.title) },
                { name: "idea", label: f.idea, type: "textarea", required: true },
              ]}
            />
          </div>
        </Container>
      </Section>
    </>
  );
}
