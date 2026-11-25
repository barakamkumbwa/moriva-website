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

// Navbar (mtindo wa NVIDIA): nyeupe, logo kushoto, menyu katikati, lugha (bendera) kulia.
export default function Header({ lang, nav }: { lang: Locale; nav: Dictionary["nav"] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Funga menyu ya simu ukibadilisha ukurasa; zuia ku-scroll ikiwa wazi
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Njia ya sasa bila lugha mbele, mf. "/en/about" => "/about"
  const currentPath = pathname.replace(/^\/(en|sw)(?=\/|$)/, "");
  const isActive = (key: NavKey) =>
    key === "home" ? currentPath === "" : currentPath.startsWith(routes[key]);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-navy/10 bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-[0_6px_24px_-12px_rgb(11_31_69/0.25)]" : ""
      }`}
    >
      <div className="mx-auto grid h-16 max-w-[1440px] grid-cols-[1fr_auto] items-center gap-6 px-5 sm:px-8 xl:grid-cols-[1fr_auto_1fr]">
        {/* Kushoto: logo */}
        <Link href={href(lang)} className="flex items-center gap-2.5 justify-self-start" aria-label={company.name}>
          <Image src="/images/logo-small.png" alt="" width={40} height={40} priority className="h-10 w-10" />
          <span className="text-[15px] font-black leading-none tracking-tight text-navy">
            MORIVA <span className="font-bold text-gold-dark">GROUP</span>
          </span>
        </Link>

        {/* Katikati: menyu (desktop) */}
        <nav className="hidden items-center gap-1 xl:flex" aria-label="Main">
          {navOrder.map((key) => (
            <Link
              key={key}
              href={href(lang, routes[key])}
              className={`group relative px-3 py-5 text-[15px] transition-colors duration-200 ${
                isActive(key) ? "font-bold text-navy" : "text-ink/75 hover:text-navy"
              }`}
            >
              {nav[key]}
              <span
                className={`absolute inset-x-3 bottom-0 h-[3px] origin-left bg-gold transition-transform duration-300 ${
                  isActive(key) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </Link>
          ))}
        </nav>

        {/* Kulia: lugha + kitufe cha menyu (simu) */}
        <div className="flex items-center gap-2 justify-self-end">
          <LangMenu lang={lang} currentPath={currentPath} />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? nav.close : nav.menu}
            className="relative flex h-10 w-10 items-center justify-center xl:hidden"
          >
            <span className={`absolute h-0.5 w-5 bg-navy transition-all duration-300 ${open ? "rotate-45" : "-translate-y-1.5"}`} />
            <span className={`absolute h-0.5 w-5 bg-navy transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
            <span className={`absolute h-0.5 w-5 bg-navy transition-all duration-300 ${open ? "-rotate-45" : "translate-y-1.5"}`} />
          </button>
        </div>
      </div>

      {/* Menyu ya simu */}
      <div
        className={`grid overflow-hidden bg-white transition-[grid-template-rows] duration-500 ease-[var(--ease-out-expo)] xl:hidden ${
          open ? "grid-rows-[1fr] border-t border-navy/10" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0">
          <nav className="flex h-[calc(100dvh-4rem)] flex-col overflow-y-auto px-5 pb-10 pt-2 sm:px-8">
            {navOrder.map((key, i) => (
              <Link
                key={key}
                href={href(lang, routes[key])}
                style={{ transitionDelay: open ? `${80 + i * 40}ms` : "0ms" }}
                className={`flex items-center justify-between border-b border-navy/10 py-4 text-lg transition-all duration-500 ${
                  open ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"
                } ${isActive(key) ? "font-bold text-navy" : "text-ink/80"}`}
              >
                {nav[key]}
                {isActive(key) && <span className="h-2 w-2 rounded-full bg-gold" />}
              </Link>
            ))}
          </nav>
        </div>
      </div>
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
        className="flex items-center gap-2 rounded-full border border-navy/15 py-1 pl-1 pr-3 text-sm font-bold text-navy transition-colors hover:border-gold"
      >
        <span className="block h-7 w-7 overflow-hidden rounded-full ring-1 ring-navy/10">
          <Flag className="h-full w-full" />
        </span>
        <span className="uppercase">{lang}</span>
        <svg
          viewBox="0 0 12 12"
          className={`h-3 w-3 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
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
        className={`absolute right-0 top-full mt-2 w-48 origin-top-right overflow-hidden rounded-md bg-white py-1 shadow-[0_18px_40px_-12px_rgb(11_31_69/0.35)] ring-1 ring-navy/10 transition-all duration-200 ${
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
                <svg viewBox="0 0 16 16" className="h-4 w-4 text-gold-dark" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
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
