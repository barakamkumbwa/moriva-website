import Accordion from "@/components/Accordion";
import MailForm from "@/components/MailForm";
import { ButtonLink, Container, Eyebrow, PageHero, SectionTitle } from "@/components/ui";
import { loadPage, pageMetadata } from "@/lib/i18n";
import { company } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

export const generateMetadata = ({ params }: Props) => pageMetadata(params, "contact");

// Ramani ya Google bila API key. Badilisha "q" ukipata location sahihi zaidi ya ofisi.
const mapSrc =
  "https://maps.google.com/maps?q=" +
  encodeURIComponent("Mivumoni, Wazo, Tegeta, Dar es Salaam, Tanzania") +
  "&z=14&output=embed";

// Weka faili la PDF hapa: public/downloads/moriva-company-profile-2026.pdf
const profilePdf = "/downloads/moriva-company-profile-2026.pdf";

export default async function ContactPage({ params }: Props) {
  const { t } = await loadPage(params);
  const c = t.contact;
  const f = c.form.fields;

  const infoRows = [
    { label: c.info.office, value: <>{c.info.officeValue}</> },
    { label: c.info.postal, value: <>{c.info.postalValue}</> },
    {
      label: c.info.phone,
      value: (
        <>
          {company.phones.map((p, i) => (
            <span key={p}>
              {i > 0 && "  |  "}
              <a href={`tel:${p.replace(/\s/g, "")}`} className="hover:text-gold">
                {p}
              </a>
            </span>
          ))}
        </>
      ),
    },
    {
      label: c.info.email,
      value: (
        <a href={`mailto:${company.email}`} className="hover:text-gold">
          {company.email}
        </a>
      ),
    },
  ];

  return (
    <>
      <PageHero {...c.hero} />

      {/* INFO + FORM */}
      <section className="bg-mist">
        <Container className="grid gap-10 py-20 lg:grid-cols-2">
          <div>
            <h2 className="mb-5 text-2xl font-black text-navy">{c.info.title}</h2>
            <div className="overflow-hidden rounded-xl border border-navy/10 bg-white shadow-sm">
              {infoRows.map((row) => (
                <div key={row.label} className="border-b border-navy/10 p-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-gold">{row.label}</p>
                  <p className="mt-1 font-bold text-navy">{row.value}</p>
                </div>
              ))}
              <iframe
                title={c.info.mapTitle}
                src={mapSrc}
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div
            id="message"
            className="scroll-mt-20 self-start rounded-xl border-t-4 border-gold bg-navy p-6 shadow-2xl shadow-navy/25 sm:p-10"
          >
            <div className="mb-8 flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden>
                  <path d="M3 6h18v12H3zM3 6l9 7 9-7" />
                </svg>
              </span>
              <h2 className="text-2xl font-black text-white sm:text-3xl">{c.form.title}</h2>
            </div>
            <MailForm
              dark
              subject={c.form.mailSubject}
              submitLabel={c.form.submit}
              selectPlaceholder={t.common.selectPlaceholder}
              consentLabel={c.form.consent}
              note={t.common.mailNote}
              fields={[
                { name: "name", label: f.name, required: true },
                { name: "institution", label: f.institution },
                { name: "phone", label: f.phone, type: "tel" },
                { name: "email", label: f.email, type: "email", required: true },
                { name: "subject", label: f.subject, required: true },
                { name: "area", label: f.area, type: "select", options: c.form.areas },
                { name: "message", label: f.message, type: "textarea", required: true },
              ]}
            />
          </div>
        </Container>
      </section>

      {/* CAREERS + DOWNLOADS */}
      <section id="careers" className="scroll-mt-20">
        <Container className="grid items-center gap-12 py-20 lg:grid-cols-2">
          <div>
            <Eyebrow>{c.careers.eyebrow}</Eyebrow>
            <h2 className="text-3xl font-black text-navy">{c.careers.title}</h2>
            <p className="mt-4 leading-relaxed">{c.careers.text}</p>
            <p className="mt-3 text-sm italic text-ink/60">{c.careers.note}</p>
            <div className="mt-6">
              <ButtonLink href={`mailto:${company.email}?subject=${encodeURIComponent(c.careers.cvSubject)}`}>
                {c.careers.button}
              </ButtonLink>
            </div>
          </div>
          <div className="bg-navy p-8 text-white">
            <Eyebrow>{c.downloads.eyebrow}</Eyebrow>
            <h3 className="text-2xl font-black">{c.downloads.title}</h3>
            <p className="mt-3 text-sm text-white/80">{c.downloads.text}</p>
            <a
              href={profilePdf}
              download
              className="mt-6 inline-block bg-gold px-6 py-3 text-xs font-bold uppercase tracking-wider text-navy hover:bg-gold-light"
            >
              {c.downloads.button}
            </a>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="bg-mist">
        <Container className="py-20">
          <div className="text-center">
            <SectionTitle eyebrow={c.faq.eyebrow} title={c.faq.title} />
          </div>
          <div className="mx-auto max-w-3xl">
            <Accordion items={c.faq.items} />
          </div>
        </Container>
      </section>
    </>
  );
}
