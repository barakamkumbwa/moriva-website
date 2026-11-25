"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type Card = {
  label: string;
  title: string;
  text: string;
  href: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  contain?: boolean;
};

// Safu ya kadi inayotembea (mtindo wa NVIDIA): kichwa kushoto, mishale kulia.
export default function CardCarousel({
  title,
  subtitle,
  cards,
  more,
  labels,
}: {
  labels: { previous: string; next: string };
  title: string;
  subtitle?: string;
  cards: Card[];
  more?: { title: string; text: string; cta: string; href: string };
}) {
  const track = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = () => {
    const el = track.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const arrow = (dir: 1 | -1, enabled: boolean) => (
    <button
      type="button"
      onClick={() => scroll(dir)}
      disabled={!enabled}
      aria-label={dir === 1 ? labels.next : labels.previous}
      className="flex h-10 w-10 items-center justify-center rounded-sm bg-gold text-navy transition-all duration-200 hover:bg-gold-light disabled:cursor-default disabled:bg-navy/10 disabled:text-navy/30"
    >
      <svg viewBox="0 0 16 16" className={`h-4 w-4 ${dir === -1 ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
        <path d="m6 3 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );

  return (
    <div>
      <div className="mb-8 flex items-end justify-between gap-6">
        <div data-reveal="up">
          <h2 className="text-3xl font-bold text-navy sm:text-4xl">{title}</h2>
          {subtitle && <p className="mt-3 text-lg text-ink/70">{subtitle}</p>}
        </div>
        <div className="hidden shrink-0 gap-2 sm:flex">
          {arrow(-1, canPrev)}
          {arrow(1, canNext)}
        </div>
      </div>

      <div
        ref={track}
        onScroll={update}
        data-stagger
        className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-6 overflow-x-auto scroll-smooth px-5 pb-4 sm:-mx-8 sm:scroll-px-8 sm:px-8 [scrollbar-width:none]"
      >
        {cards.map((c) => (
          <Link
            key={c.title}
            href={c.href}
            className="group w-[82%] shrink-0 snap-start sm:w-[45%] lg:w-[31%] xl:w-[23.6%]"
          >
            <div className={`relative aspect-[16/10] overflow-hidden ${c.contain ? "bg-navy" : "bg-mist"}`}>
              <Image
                src={c.image}
                alt={c.title}
                width={c.imageWidth}
                height={c.imageHeight}
                sizes="(min-width: 1280px) 24vw, (min-width: 640px) 45vw, 82vw"
                className={`h-full w-full transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-105 ${
                  c.contain ? "object-contain p-6" : "object-cover"
                }`}
              />
            </div>
            <p className="mt-4 text-xs font-bold text-gold-dark">{c.label}</p>
            <h3 className="mt-1.5 text-lg font-bold leading-snug text-navy decoration-gold decoration-2 underline-offset-4 group-hover:underline">
              {c.title}
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink/70">{c.text}</p>
          </Link>
        ))}

        {more && (
          <Link
            href={more.href}
            className="group flex w-[82%] shrink-0 snap-start flex-col justify-between bg-navy p-7 text-white sm:w-[45%] lg:w-[31%] xl:w-[23.6%]"
          >
            <div>
              <h3 className="text-2xl font-bold">{more.title}</h3>
              <p className="mt-3 text-white/70">{more.text}</p>
            </div>
            <span className="mt-8 inline-flex items-center gap-2 text-[15px] font-bold text-gold">
              {more.cta}
              <svg viewBox="0 0 16 16" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M3 8h10m-4-4 4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </Link>
        )}
      </div>

      {/* Mishale ya simu */}
      <div className="mt-4 flex gap-2 sm:hidden">
        {arrow(-1, canPrev)}
        {arrow(1, canNext)}
      </div>
    </div>
  );
}
