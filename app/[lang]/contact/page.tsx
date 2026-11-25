import Accordion from "@/components/Accordion";
import MailForm from "@/components/MailForm";
import Veins from "@/components/Veins";
import { ButtonLink, Container, Eyebrow, PageHero, Section, SectionTitle, delay } from "@/components/ui";
import { href, loadPage, pageMetadata } from "@/lib/i18n";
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

// Icons ndogo (SVG) kwa kila aina ya mawasiliano
const icons = {
  pin: "M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  box: "M4 7h16v12H4zM4 7l8 6 8-6",
  phone:
    "M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1Z",
  mail: "M3 6h18v12H3zM3 6l9 7 9-7",
};

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  );
}

export default async function ContactPage({ params }: Props) {
  const { lang, t } = await loadPage(params);
  const c = t.contact;
  const f = c.form.fields;

  const infoRows = [
    { icon: icons.pin, label: c.info.office, value: <>{c.info.officeValue}</> },
    { icon: icons.box, label: c.info.postal, value: <>{c.info.postalValue}</> },
    {
      icon: icons.phone,
      label: c.info.phone,
      value: (
        <span className="flex flex-col">
          {company.phones.map((p) => (
            <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="w-fit transition-colors hover:text-gold-dark">
              {p}
            </a>
          ))}
        </span>
      ),
    },
    {
      icon: icons.mail,
      label: c.info.email,
      value: (
        <a href={`mailto:${company.email}`} className="transition-colors hover:text-gold-dark">
          {company.email}
        </a>
      ),
    },
  ];

  return (
    <>
      <PageHero {...c.hero} crumbs={{ home: t.nav.home, homeHref: href(lang) }} />

      {/* ============ INFO + FORM ============ */}
      <Section tone="mist">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.25fr]">
          <div>
            <h2 data-reveal="up" className="mb-7 text-3xl font-black text-navy">
              {c.info.title}
            </h2>
            <div data-stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {infoRows.map((row) => (
                <div key={row.label} className="group flex gap-4 bg-white p-5 ring-1 ring-navy/10 hover:ring-gold">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy text-gold transition-colors duration-500 group-hover:bg-gold group-hover:text-navy">
                    <Icon d={row.icon} />
                  </span>
                  <div>
                    <p className="text-[11px] font-black uppercase tracking-[0.22em] text-gold-dark">{row.label}</p>
                    <div className="mt-1 font-bold text-navy">{row.value}</div>
                  </div>
                </div>
              ))}
            </div>
            <div data-reveal="up" className="mt-4 overflow-hidden ring-1 ring-navy/10">
              <iframe
                title={c.info.mapTitle}
                src={mapSrc}
                className="h-72 w-full border-0 grayscale-[30%] transition-all duration-700 hover:grayscale-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div
            id="message"
            data-reveal="right"
            className="relative scroll-mt-24 self-start overflow-hidden bg-navy p-8 sm:p-10 lg:sticky lg:top-24"
          >
            <Veins className="opacity-20" />
            <div className="relative">
              <h2 className="mb-8 text-3xl font-black text-white">{c.form.title}</h2>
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
          </div>
        </Container>
      </Section>

      {/* ============ CAREERS + DOWNLOADS ============ */}
      <Section id="careers">
        <Container className="grid items-center gap-14 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <div data-reveal="fade">
              <Eyebrow>{c.careers.eyebrow}</Eyebrow>
            </div>
            <h2 data-reveal="up" className="text-3xl font-black leading-tight text-navy sm:text-4xl">
              {c.careers.title}
            </h2>
            <p data-reveal="up" style={delay(100)} className="mt-6 text-lg leading-relaxed text-ink/80">
              {c.careers.text}
            </p>
            <p data-reveal="up" style={delay(160)} className="mt-4 border-l-2 border-gold pl-4 text-sm italic text-ink/60">
              {c.careers.note}
            </p>
            <div data-reveal="up" style={delay(220)} className="mt-8">
              <ButtonLink href={`mailto:${company.email}?subject=${encodeURIComponent(c.careers.cvSubject)}`}>
                {c.careers.button}
              </ButtonLink>
            </div>
          </div>

          <div data-reveal="right" className="group relative overflow-hidden bg-navy p-10 text-white">
            <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-gold/10 transition-transform duration-700 group-hover:scale-125" aria-hidden />
            {/* Ikoni ya hati (PDF) */}
            <svg viewBox="0 0 48 60" className="relative mb-6 h-16 w-14" aria-hidden>
              <path d="M2 2h30l14 14v42H2z" fill="none" stroke="var(--color-gold)" strokeWidth="2.5" />
              <path d="M32 2v14h14" fill="none" stroke="var(--color-gold)" strokeWidth="2.5" />
              <text x="24" y="44" textAnchor="middle" fontSize="11" fontWeight="900" fill="var(--color-gold)">
                PDF
              </text>
            </svg>
            <Eyebrow className="relative">{c.downloads.eyebrow}</Eyebrow>
            <h3 className="relative text-3xl font-black">{c.downloads.title}</h3>
            <p className="relative mt-3 text-white/70">{c.downloads.text}</p>
            <a
              href={profilePdf}
              download
              className="group/btn relative mt-8 inline-flex items-center gap-3 overflow-hidden bg-gold px-7 py-3.5 text-xs font-black uppercase tracking-[0.14em] text-navy"
            >
              <span
                aria-hidden
                className="absolute inset-0 origin-left scale-x-0 bg-gold-light transition-transform duration-500 group-hover/btn:scale-x-100"
              />
              <svg viewBox="0 0 24 24" className="relative h-4 w-4 transition-transform duration-500 group-hover/btn:translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
                <path d="M12 4v12m0 0-5-5m5 5 5-5M5 20h14" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="relative">{c.downloads.button}</span>
            </a>
          </div>
        </Container>
      </Section>

      {/* ============ FAQ ============ */}
      <Section tone="mist">
        <Container className="grid gap-12 lg:grid-cols-[1fr_2fr]">
          <SectionTitle eyebrow={c.faq.eyebrow} title={c.faq.title} className="lg:sticky lg:top-28 lg:self-start" />
          <div data-reveal="up">
            <Accordion items={c.faq.items} />
          </div>
        </Container>
      </Section>
    </>
  );
}
