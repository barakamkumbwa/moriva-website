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

// Navbar ya navy: logo kushoto, menyu katikati, lugha (bendera) kulia.
export default function Header({ lang, nav }: { lang: Locale; nav: Dictionary["nav"] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Funga menyu ya simu ukibadilisha ukurasa
  useEffect(() => setOpen(false), [pathname]);

  // Njia ya sasa bila lugha mbele, mf. "/sw/about" => "/about"
  const currentPath = pathname.replace(/^\/(en|sw)(?=\/|$)/, "");
  const isActive = (key: NavKey) =>
    key === "home" ? currentPath === "" : currentPath.startsWith(routes[key]);

  return (
    <header className="sticky top-0 z-50 bg-navy shadow-md">
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto] items-center gap-4 px-4 sm:px-6 lg:px-8 xl:grid-cols-[1fr_auto_1fr]">
        {/* Kushoto: logo */}
        <Link href={href(lang)} className="flex items-center gap-3 justify-self-start">
          <Image src="/images/logo-small.png" alt="" width={40} height={40} className="h-10 w-10" priority />
          <span className="text-sm font-black tracking-wide text-white">{company.name}</span>
        </Link>

        {/* Katikati: menyu (desktop) */}
        <nav className="hidden items-center gap-6 text-sm xl:flex">
          {navOrder.map((key) => (
            <Link
              key={key}
              href={href(lang, routes[key])}
              className={`group relative py-1 transition-colors duration-300 hover:text-gold ${
                isActive(key) ? "text-gold" : "text-white/90"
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
        </nav>

        {/* Kulia: lugha (bendera) + kitufe cha menyu ya simu */}
        <div className="flex items-center gap-2 justify-self-end">
          <LangMenu lang={lang} currentPath={currentPath} />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="rounded border border-white/30 px-3 py-1.5 text-sm text-white xl:hidden"
            aria-expanded={open}
          >
            {open ? nav.close : nav.menu}
          </button>
        </div>
      </div>

      {/* Menyu ya simu */}
      {open && (
        <nav className="flex flex-col gap-4 border-t border-white/10 px-4 py-5 text-base xl:hidden">
          {navOrder.map((key) => (
            <Link
              key={key}
              href={href(lang, routes[key])}
              className={`transition-colors hover:text-gold ${isActive(key) ? "text-gold" : "text-white/90"}`}
            >
              {nav[key]}
            </Link>
          ))}
        </nav>
      )}
    </header>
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
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={languageNames[lang]}
        className="flex items-center gap-2 rounded-full border border-gold/60 py-1 pl-1 pr-3 text-xs font-bold text-white transition-colors hover:border-gold hover:bg-white/5"
      >
        <span className="block h-7 w-7 overflow-hidden rounded-full ring-1 ring-white/30">
          <Flag className="h-full w-full" />
        </span>
        <span className="uppercase">{lang}</span>
        <svg
          viewBox="0 0 12 12"
          className={`h-3 w-3 text-gold transition-transform duration-300 ${open ? "rotate-180" : ""}`}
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
