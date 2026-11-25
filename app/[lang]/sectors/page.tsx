import Image from "next/image";
import Veins from "@/components/Veins";
import { Badge, Container, CtaBand, PageHero, delay, pad } from "@/components/ui";
import { href, loadPage, pageMetadata } from "@/lib/i18n";
import { routes } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

export const generateMetadata = ({ params }: Props) => pageMetadata(params, "sectors");

// Picha ya kila sekta (kwa mpangilio 01..07). null = kisanduku cha navy chenye namba kubwa (kama PDF).
const visuals: ({ src: string; w: number; h: number; illustrative: boolean } | null)[] = [
  null,
  { src: "/images/sector-minerals.jpg", w: 504, h: 282, illustrative: true },
  { src: "/images/sector-agriculture.jpg", w: 316, h: 283, illustrative: true },
  { src: "/images/sector-industry.jpg", w: 512, h: 252, illustrative: true },
  { src: "/images/sector-transport.jpg", w: 503, h: 244, illustrative: true },
  { src: "/images/sector-gear.png", w: 562, h: 640, illustrative: false },
  null,
];

export default async function SectorsPage({ params }: Props) {
  const { lang, t } = await loadPage(params);
  const s = t.sectorsPage;

  return (
    <>
      <PageHero {...s.hero} image="/images/hero-refinery.jpg" crumbs={{ home: t.nav.home, homeHref: href(lang) }} />

      {/* Menyu ndogo ya sekta: inabaki juu unapo-scroll */}
      <nav className="sticky top-16 z-30 border-b border-navy/10 bg-white/90 backdrop-blur-md">
        <Container className="flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
          {s.items.map((item, i) => (
            <a
              key={item.title}
              href={`#sector-${i + 1}`}
              className="group flex shrink-0 items-center gap-2 rounded-full border border-navy/10 px-4 py-2 text-[13px] font-bold text-navy transition-all duration-300 hover:border-gold hover:bg-gold"
            >
              <span className="font-black text-gold-dark group-hover:text-navy">{pad(i + 1)}</span>
              <span className="max-w-[16rem] truncate">{item.title}</span>
            </a>
          ))}
        </Container>
      </nav>

      {s.items.map((item, i) => {
        const v = visuals[i];
        const reverse = i % 2 === 1; // picha kushoto kwa sekta za namba shufwa
        return (
          <section
            key={item.title}
            id={`sector-${i + 1}`}
            className={`relative scroll-mt-32 overflow-hidden py-20 md:py-24 ${i % 2 ? "bg-mist" : "bg-white"}`}
          >
            {/* Namba kubwa nyuma (mapambo) */}
            <span
              aria-hidden
              className={`pointer-events-none absolute top-4 select-none text-[12rem] font-black leading-none text-navy/[0.035] ${
                reverse ? "right-6" : "left-6"
              }`}
            >
              {pad(i + 1)}
            </span>

            <Container className="relative grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
              <div className={reverse ? "lg:order-2" : ""}>
                <p data-reveal="fade" className="text-sm font-black tracking-[0.2em] text-gold-dark">
                  {pad(i + 1)} / 07
                </p>
                <h2 data-reveal="up" className="mt-3 text-3xl font-black leading-tight text-navy sm:text-4xl">
                  {item.title}
                </h2>
                <div data-reveal="up" style={delay(80)} className="mt-5 flex flex-wrap items-center gap-3">
                  <Badge muted={!item.priority}>
                    {item.priority ? t.common.firstPhase : t.common.inPreparation}
                  </Badge>
                  <span className="italic text-ink/60">{item.tagline}</span>
                </div>
                <p data-reveal="up" style={delay(160)} className="mt-6 text-lg leading-relaxed text-ink/80">
                  {item.text}
                </p>
                <ul data-stagger className="mt-7 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full bg-navy/[0.06] px-4 py-1.5 text-[13px] font-bold text-navy transition-colors duration-300 hover:bg-gold"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>

              <figure className={reverse ? "lg:order-1" : ""}>
                {v ? (
                  v.illustrative ? (
                    <div className="relative">
                      <div
                        className={`absolute -bottom-4 h-full w-full border-2 border-gold ${reverse ? "-left-4" : "-right-4"}`}
                        aria-hidden
                      />
                      <div data-reveal="clip" className="group relative overflow-hidden">
                        <Image
                          src={v.src}
                          alt={item.title}
                          width={v.w}
                          height={v.h}
                          className="aspect-[4/3] w-full object-cover transition-transform duration-[1.5s] ease-[var(--ease-out-expo)] group-hover:scale-105"
                        />
                      </div>
                      <figcaption className="relative mt-7 text-center text-xs italic text-ink/50">{t.common.illustrative}</figcaption>
                    </div>
                  ) : (
                    <div data-reveal="scale" className="flex justify-center">
                      <Image src={v.src} alt={item.title} width={v.w} height={v.h} className="float-slow w-full max-w-xs" />
                    </div>
                  )
                ) : (
                  <div data-reveal="scale" className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-navy">
                    <Veins className="opacity-50" />
                    <span className="relative text-[9rem] font-black leading-none text-gold">{pad(i + 1)}</span>
                  </div>
                )}
              </figure>
            </Container>
          </section>
        );
      })}

      <CtaBand {...s.cta} href={href(lang, routes.investment) + "#enquiry"} />
    </>
  );
}
