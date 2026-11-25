import Image from "next/image";
import { Badge, Container, CtaBand, PageHero, pad } from "@/components/ui";
import { href, loadPage, pageMetadata } from "@/lib/i18n";
import { routes } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

export const generateMetadata = ({ params }: Props) => pageMetadata(params, "sectors");

// Picha ya kila sekta (kwa mpangilio 01..07). null = kisanduku cha navy chenye namba kubwa.
const visuals: ({ src: string; w: number; h: number; illustrative: boolean } | null)[] = [
  null,
  { src: "/images/sector-minerals.jpg", w: 504, h: 282, illustrative: true },
  { src: "/images/sector-agriculture.jpg", w: 316, h: 283, illustrative: true },
  { src: "/images/sector-industry.jpg", w: 512, h: 252, illustrative: true },
  { src: "/images/sector-transport.jpg", w: 503, h: 244, illustrative: true },
  { src: "/images/sector-gear.png", w: 437, h: 500, illustrative: false },
  null,
];

export default async function SectorsPage({ params }: Props) {
  const { lang, t } = await loadPage(params);
  const s = t.sectorsPage;

  return (
    <>
      <PageHero {...s.hero} />

      {s.items.map((item, i) => {
        const v = visuals[i];
        const reverse = i % 2 === 1; // picha kushoto kwa sekta za namba shufwa
        // Animation: sekta zinapishana - 01 inaingia kutoka kushoto, 02 kutoka kulia, n.k.
        const from = i % 2 === 0 ? "left" : "right";
        return (
          <section key={item.title} id={`sector-${i + 1}`} className={`scroll-mt-20 ${i % 2 ? "bg-mist" : ""}`}>
            <Container className="grid items-center gap-10 py-16 lg:grid-cols-[3fr_2fr]">
              <div data-reveal={from} className={reverse ? "lg:order-2" : ""}>
                <h2 className="text-2xl font-black text-navy">
                  <span className="mr-2 text-gold">{pad(i + 1)}</span>
                  {item.title}
                </h2>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <Badge muted={!item.priority}>
                    {item.priority ? t.common.firstPhase : t.common.inPreparation}
                  </Badge>
                  <span className="text-sm italic text-ink/70">{item.tagline}</span>
                </div>
                <p className="mt-4 leading-relaxed">{item.text}</p>
                <p className="mt-4 text-sm font-bold text-navy">{item.tags.join("  •  ")}</p>
              </div>

              <figure data-reveal={from} style={{ "--d": "180ms" } as React.CSSProperties} className={reverse ? "lg:order-1" : ""}>
                {v ? (
                  <>
                    {/* Hover: picha inakuza kidogo ndani ya fremu yake */}
                    <div className={`group overflow-hidden ${v.illustrative ? "shadow-md" : "mx-auto max-w-xs"}`}>
                      <Image
                        src={v.src}
                        alt={item.title}
                        width={v.w}
                        height={v.h}
                        className="mx-auto w-full transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-105"
                      />
                    </div>
                    {v.illustrative && (
                      <figcaption className="mt-2 text-center text-xs italic text-ink/60">
                        {t.common.illustrative}
                      </figcaption>
                    )}
                  </>
                ) : (
                  <div className="group flex aspect-[4/3] items-center justify-center bg-navy">
                    <span className="text-8xl font-black text-gold transition-transform duration-500 group-hover:scale-110">{pad(i + 1)}</span>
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
