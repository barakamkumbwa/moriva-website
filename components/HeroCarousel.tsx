"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export type Slide = {
  label: string;
  title: string;
  text: string;
  cta?: { label: string; href: string };
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  contain?: boolean; // picha isikatwe (mf. TESFOS book) - inawekwa juu ya background ya navy
};

const DURATION = 8000; // muda wa kila slide (ms)

// Hero ya mtindo wa NVIDIA: maandishi kushoto, picha kulia,
// na vichupo (tabs) chini vyenye mstari unaojaa kuonyesha muda wa slide.
export default function HeroCarousel({ slides }: { slides: Slide[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [auto, setAuto] = useState(true);

  // Watu waliozima animation: hakuna kubadilika kwa slide kwa wenyewe
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAuto(false);
  }, []);

  const next = () => setActive((i) => (i + 1) % slides.length);

  return (
    <section
      className="bg-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        {/* Slides: zote ziko kwenye cell moja ya grid (zinapangwa juu ya nyingine) */}
        <div className="grid pt-10 md:pt-16">
          {slides.map((s, i) => {
            const on = i === active;
            return (
              <div
                key={s.title}
                aria-hidden={!on}
                className={`col-start-1 row-start-1 grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-14 ${
                  on ? "z-10" : "pointer-events-none z-0"
                }`}
              >
                <div className="order-2 lg:order-1">
                  <p
                    className={`text-sm font-bold text-gold-dark transition-all duration-700 ${
                      on ? "translate-y-0 opacity-100 delay-100" : "translate-y-3 opacity-0"
                    }`}
                  >
                    {s.label}
                  </p>
                  <h1
                    className={`mt-4 text-[2.1rem] font-bold leading-[1.12] text-navy transition-all duration-700 sm:text-5xl lg:text-[3.35rem] ${
                      on ? "translate-y-0 opacity-100 delay-200" : "translate-y-4 opacity-0"
                    }`}
                  >
                    {s.title}
                  </h1>
                  <p
                    className={`mt-6 max-w-xl text-lg leading-relaxed text-ink/75 transition-all duration-700 lg:text-xl ${
                      on ? "translate-y-0 opacity-100 delay-300" : "translate-y-4 opacity-0"
                    }`}
                  >
                    {s.text}
                  </p>
                  {s.cta && (
                    <div
                      className={`mt-8 transition-all duration-700 ${
                        on ? "translate-y-0 opacity-100 delay-[400ms]" : "translate-y-4 opacity-0"
                      }`}
                    >
                      <Link
                        href={s.cta.href}
                        tabIndex={on ? 0 : -1}
                        className="inline-flex items-center gap-2 rounded-sm bg-gold px-6 py-3 text-[15px] font-bold text-navy transition-colors duration-200 hover:bg-gold-light"
                      >
                        {s.cta.label}
                        <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                          <path d="M3 8h10m-4-4 4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </Link>
                    </div>
                  )}
                </div>

                <div
                  className={`relative order-1 aspect-[16/10] overflow-hidden transition-opacity duration-700 lg:order-2 ${
                    on ? "opacity-100" : "opacity-0"
                  } ${s.contain ? "bg-navy" : "bg-mist"}`}
                >
                  <Image
                    src={s.image}
                    alt={s.imageAlt}
                    width={s.imageWidth}
                    height={s.imageHeight}
                    priority={i === 0}
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className={`h-full w-full transition-transform duration-[2500ms] ease-[var(--ease-out-expo)] ${
                      s.contain ? "object-contain p-8 sm:p-12" : "object-cover"
                    } ${on ? "scale-100" : "scale-105"}`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Vichupo (tabs) */}
        <div role="tablist" className="mt-12 grid grid-flow-col auto-cols-[70%] gap-6 overflow-x-auto pb-2 sm:auto-cols-[40%] lg:auto-cols-fr [scrollbar-width:none]">
          {slides.map((s, i) => {
            const on = i === active;
            return (
              <button
                key={s.title}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setActive(i)}
                className="group pb-6 text-left"
              >
                <span className="relative block h-[3px] overflow-hidden bg-navy/15">
                  {on && (
                    <span
                      key={`${active}-${auto}`}
                      className="absolute inset-0 origin-left bg-gold"
                      style={{
                        animation: auto ? `progress ${DURATION}ms linear forwards` : undefined,
                        animationPlayState: paused ? "paused" : "running",
                      }}
                      onAnimationEnd={() => auto && next()}
                    />
                  )}
                </span>
                <span className={`mt-4 block text-xs font-bold ${on ? "text-gold-dark" : "text-ink/50"}`}>{s.label}</span>
                <span
                  className={`mt-1.5 line-clamp-2 block text-[15px] leading-snug transition-colors ${
                    on ? "font-bold text-navy" : "text-ink/60 group-hover:text-navy"
                  }`}
                >
                  {s.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="border-b border-navy/10" />
    </section>
  );
}
