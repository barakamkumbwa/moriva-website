"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/dictionaries/en";
import { flags, languageNames } from "@/components/Flags";
import { href, locales, type Locale } from "@/lib/locales";
import { company, routes } from "@/lib/site";

type NavKey = keyof typeof routes;
const navOrder: NavKey[] = ["home", "about", "sectors", "tesfos", "investment", "governance", "contact"];

// Navbar ya ngazi mbili (mtindo wa TIB Rasilimali):
//  1. Ukanda mweupe: logo kushoto, jina la kampuni katikati, lugha (bendera) kulia
//  2. Ukanda wa navy: menyu katikati (unabaki juu unapo-scroll)
export default function Header({
  lang,
  nav,
  tagline,
}: {
  lang: Locale;
  nav: Dictionary["nav"];
  tagline: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Funga menyu ya simu ukibadilisha ukurasa
  useEffect(() => setOpen(false), [pathname]);

  // Njia ya sasa bila lugha mbele, mf. "/sw/about" => "/about"
  const currentPath = pathname.replace(/^\/(en|sw)(?=\/|$)/, "");
  const isActive = (key: NavKey) =>
    key === "home" ? currentPath === "" : currentPath.startsWith(routes[key]);

  return (
    <>
      {/* ============ 1. UKANDA MWEUPE ============ */}
      <div className="relative overflow-x-clip bg-white">
        <div className="mx-auto grid h-20 max-w-6xl grid-cols-[auto_1fr_auto] items-center gap-3 px-4 sm:h-28 sm:px-6">
          {/* Kushoto: logo ndani ya duara za mapambo */}
          <Link href={href(lang)} aria-label={company.name} className="relative flex h-full items-center">
            <Rings />
            <Image
              src="/images/logo.png"
              alt=""
              width={96}
              height={96}
              priority
              className="relative h-14 w-14 transition-transform duration-500 hover:rotate-[8deg] sm:h-[5.5rem] sm:w-[5.5rem]"
            />
          </Link>

          {/* Katikati: jina la kampuni + maelezo mafupi */}
          <Link href={href(lang)} className="text-center">
            <p className="font-display text-lg font-black leading-tight tracking-tight text-navy sm:text-3xl lg:text-[2.1rem]">
              {company.name}
            </p>
            <p className="mt-1 hidden text-[11px] font-medium uppercase tracking-[0.14em] text-ink/60 sm:block lg:text-xs">
              {tagline}
            </p>
          </Link>

          {/* Kulia: lugha (bendera) */}
          <div className="relative flex h-full items-center justify-end">
            <Rings right />
            <LangMenu lang={lang} currentPath={currentPath} />
          </div>
        </div>
      </div>

      {/* ============ 2. UKANDA WA NAVY (menyu) ============ */}
      <nav className="sticky top-0 z-50 bg-navy shadow-md">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Desktop: menyu katikati */}
          <div className="hidden h-14 items-center justify-center gap-10 lg:flex">
            {navOrder.map((key) => (
              <Link
                key={key}
                href={href(lang, routes[key])}
                className={`group relative py-1 text-sm font-bold transition-colors duration-300 hover:text-gold ${
                  isActive(key) ? "text-gold" : "text-white"
                }`}
              >
                {nav[key]}
                <span
                  aria-hidden
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left bg-gold transition-transform duration-300 ${
                    isActive(key) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            ))}
          </div>

          {/* Simu: kitufe cha menyu katikati */}
          <div className="flex h-12 items-center justify-center lg:hidden">
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              className="flex items-center gap-2 text-sm font-bold text-white"
            >
              <span className="relative flex h-4 w-5 flex-col justify-between" aria-hidden>
                <span className={`h-0.5 w-5 bg-gold transition-transform duration-300 ${open ? "translate-y-[7px] rotate-45" : ""}`} />
                <span className={`h-0.5 w-5 bg-gold transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
                <span className={`h-0.5 w-5 bg-gold transition-transform duration-300 ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
              </span>
              {open ? nav.close : nav.menu}
            </button>
          </div>
        </div>

        {/* Menyu ya simu */}
        {open && (
          <div className="flex flex-col border-t border-white/10 px-6 py-3 lg:hidden">
            {navOrder.map((key) => (
              <Link
                key={key}
                href={href(lang, routes[key])}
                className={`border-b border-white/5 py-3 text-center font-bold transition-colors hover:text-gold ${
                  isActive(key) ? "text-gold" : "text-white"
                }`}
              >
                {nav[key]}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </>
  );
}

// Duara nyembamba za mapambo nyuma ya logo na bendera (kama kwenye TIB)
function Rings({ right = false }: { right?: boolean }) {
  return (
    <span aria-hidden className={`pointer-events-none absolute top-1/2 hidden -translate-y-1/2 sm:block ${right ? "-right-8" : "-left-8"}`}>
      <span className="absolute left-1/2 top-1/2 block h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-navy/10" />
      <span className="absolute left-1/2 top-1/2 block h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-navy/[0.06]" />
      <span
        className={`absolute left-1/2 top-1/2 block h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-transparent ${
          right ? "border-t-gold/70 rotate-[20deg]" : "border-t-gold/70 -rotate-[20deg]"
        }`}
      />
    </span>
  );
}

// Kubadilisha lugha: kitufe chenye bendera, kinafungua orodha ndogo
function LangMenu({ lang, currentPath }: { lang: Locale; currentPath: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const Flag = flags[lang];

  // Funga ukibonyeza nje au ukibonyeza Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative z-[60]">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={languageNames[lang]}
        className="flex items-center gap-2 rounded-full border border-navy/15 bg-white py-1 pl-1 pr-2.5 text-xs font-bold text-navy shadow-sm transition-colors hover:border-gold sm:pr-3"
      >
        <span className="block h-7 w-7 overflow-hidden rounded-full ring-1 ring-navy/10 sm:h-8 sm:w-8">
          <Flag className="h-full w-full" />
        </span>
        <span className="uppercase">{lang}</span>
        <svg
          viewBox="0 0 12 12"
          className={`h-3 w-3 text-gold-dark transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden
        >
          <path d="m2 4 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div
        role="menu"
        className={`absolute right-0 top-full mt-2 w-48 origin-top-right overflow-hidden rounded-md bg-white py-1 shadow-xl ring-1 ring-navy/10 transition-all duration-200 ${
          open ? "scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0"
        }`}
      >
        {locales.map((l) => {
          const F = flags[l];
          return (
            <Link
              key={l}
              href={href(l, currentPath)}
              hrefLang={l}
              role="menuitem"
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors hover:bg-mist ${
                l === lang ? "font-bold text-navy" : "text-ink/80"
              }`}
            >
              <span className="block h-4 w-6 overflow-hidden rounded-sm ring-1 ring-navy/10">
                <F className="h-full w-full" />
              </span>
              <span className="flex-1">{languageNames[l]}</span>
              {l === lang && (
                <svg viewBox="0 0 16 16" className="h-4 w-4 text-gold" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
                  <path d="m3 8 3.5 3.5L13 5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
