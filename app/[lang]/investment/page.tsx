import MailForm from "@/components/MailForm";
import { Container, Eyebrow, NumberCard, PageHero, SectionTitle, pad } from "@/components/ui";
import { loadPage, pageMetadata } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

export const generateMetadata = ({ params }: Props) => pageMetadata(params, "investment");

export default async function InvestmentPage({ params }: Props) {
  const { t } = await loadPage(params);
  const p = t.investment;
  const f = p.enquiry.fields;

  return (
    <>
      <PageHero {...p.hero} />

      {/* WHY MORIVA */}
      <section>
        <Container className="py-20">
          <SectionTitle eyebrow={p.why.eyebrow} title={p.why.title} />
          <div data-hover="line-left" className="grid gap-px sm:grid-cols-2 lg:grid-cols-3">
            {p.why.items.map((w, i) => (
              <NumberCard key={w.title} number={pad(i + 1)} title={w.title} text={w.text} />
            ))}
          </div>
        </Container>
      </section>

      {/* WHY TANZANIA */}
      <section className="bg-navy text-white">
        <Container className="py-20">
          <SectionTitle eyebrow={p.tanzania.eyebrow} title={p.tanzania.title} dark />
          <div data-hover="glow" className="grid gap-px sm:grid-cols-2 lg:grid-cols-4">
            {p.tanzania.items.map((item) => (
              <div key={item} className="flex items-center justify-center bg-navy-700 p-6 text-center font-bold">
                {item}
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* PARTNERSHIP MODELS */}
      <section className="bg-mist">
        <Container className="py-20">
          <SectionTitle eyebrow={p.models.eyebrow} title={p.models.title} />
          <div data-hover="fill" className="grid gap-px border border-navy/10 bg-navy/10 sm:grid-cols-2 lg:grid-cols-5">
            {p.models.items.map((m) => (
              <div key={m.title} className="bg-white p-5">
                <h3 className="font-bold text-navy">{m.title}</h3>
                <p className="mt-2 text-sm">{m.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* EIGHT STEPS */}
      <section>
        <Container className="py-20">
          <SectionTitle eyebrow={p.steps.eyebrow} title={p.steps.title} />
          <ol data-hover="underline" className="grid gap-px sm:grid-cols-2 lg:grid-cols-4">
            {p.steps.items.map((step, i) => (
              <li key={step}>
                <NumberCard number={String(i + 1)} title={step} />
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ENQUIRY FORM */}
      <section id="enquiry" className="scroll-mt-20 bg-haze">
        <Container className="grid gap-12 py-20 lg:grid-cols-[2fr_3fr]">
          <div>
            <Eyebrow>{p.enquiry.eyebrow}</Eyebrow>
            <h2 className="text-3xl font-black text-navy">{p.enquiry.title}</h2>
            <p className="mt-5 font-bold">{p.enquiry.intro}</p>
            <p className="mt-4 text-sm italic text-ink/70">{p.enquiry.disclaimer}</p>
          </div>
          <div className="self-start rounded-xl border-t-4 border-gold bg-white p-6 shadow-2xl shadow-navy/10 sm:p-10">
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
      </section>
    </>
  );
}
