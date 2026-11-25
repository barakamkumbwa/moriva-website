"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Dictionary } from "@/dictionaries/en";
import { href, locales, type Locale } from "@/lib/locales";
import { company, routes } from "@/lib/site";

type NavKey = keyof typeof routes;
const navOrder: NavKey[] = ["home", "about", "sectors", "tesfos", "investment", "governance", "contact"];

export default function Header({ lang, nav }: { lang: Locale; nav: Dictionary["nav"] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Header inakuwa navy + kivuli baada ya ku-scroll kidogo
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid ? "bg-navy/95 shadow-xl shadow-navy-950/30 backdrop-blur-md" : "bg-gradient-to-b from-navy-950/80 to-transparent"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-[height] duration-500 sm:px-6 lg:px-8 ${
          scrolled ? "h-16" : "h-20"
        }`}
      >
        <Link href={href(lang)} className="group flex items-center gap-3" aria-label={company.name}>
          <Image
            src="/images/logo-small.png"
            alt=""
            width={44}
            height={44}
            priority
            className="h-11 w-11 transition-transform duration-700 group-hover:rotate-[20deg]"
          />
          <span className="text-[13px] font-black leading-tight tracking-[0.14em] text-white">
            MORIVA
            <span className="block text-[10px] font-bold tracking-[0.32em] text-gold">GROUP LIMITED</span>
          </span>
        </Link>

        {/* Desktop */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navOrder.map((key) => (
            <Link
              key={key}
              href={href(lang, routes[key])}
              className={`group relative px-3 py-2 text-[14px] font-bold transition-colors duration-300 ${
                isActive(key) ? "text-gold" : "text-white/85 hover:text-white"
              }`}
            >
              {nav[key]}
              <span
                className={`absolute inset-x-3 -bottom-0.5 h-0.5 origin-left bg-gold transition-transform duration-500 ease-[var(--ease-out-expo)] ${
                  isActive(key) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </Link>
          ))}
          <LangSwitch lang={lang} currentPath={currentPath} />
        </nav>

        {/* Kitufe cha menyu (simu) */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? nav.close : nav.menu}
          className="relative flex h-11 w-11 items-center justify-center lg:hidden"
        >
          <span
            className={`absolute h-0.5 w-6 bg-white transition-all duration-500 ${open ? "rotate-45" : "-translate-y-2"}`}
          />
          <span className={`absolute h-0.5 w-6 bg-gold transition-all duration-300 ${open ? "opacity-0" : ""}`} />
          <span
            className={`absolute h-0.5 w-6 bg-white transition-all duration-500 ${open ? "-rotate-45" : "translate-y-2"}`}
          />
        </button>
      </div>

      {/* Menyu ya simu */}
      <div
        className={`grid overflow-hidden transition-[grid-template-rows] duration-700 ease-[var(--ease-out-expo)] lg:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0">
          <nav className="flex h-[calc(100dvh-5rem)] flex-col gap-1 overflow-y-auto border-t border-white/10 px-6 pb-10 pt-6">
            {navOrder.map((key, i) => (
              <Link
                key={key}
                href={href(lang, routes[key])}
                style={{ transitionDelay: open ? `${120 + i * 50}ms` : "0ms" }}
                className={`border-b border-white/5 py-3 text-2xl font-black transition-all duration-500 ${
                  open ? "translate-x-0 opacity-100" : "-translate-x-6 opacity-0"
                } ${isActive(key) ? "text-gold" : "text-white"}`}
              >
                {nav[key]}
              </Link>
            ))}
            <div className="mt-6">
              <LangSwitch lang={lang} currentPath={currentPath} />
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}

// EN | SW: kibonye cha dhahabu kinateleza kwenda lugha iliyochaguliwa
function LangSwitch({ lang, currentPath }: { lang: Locale; currentPath: string }) {
  const index = locales.indexOf(lang);
  return (
    <div className="relative ml-3 grid grid-cols-2 rounded-full border border-gold/60 p-0.5 text-xs font-black">
      <span
        aria-hidden
        className="absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-full bg-gold transition-transform duration-500 ease-[var(--ease-out-expo)]"
        style={{ transform: `translateX(${index * 100}%)` }}
      />
      {locales.map((l) => (
        <Link
          key={l}
          href={href(l, currentPath)}
          hrefLang={l}
          className={`relative z-10 rounded-full px-3 py-1.5 text-center uppercase transition-colors duration-300 ${
            l === lang ? "text-navy" : "text-gold hover:text-gold-light"
          }`}
        >
          {l}
        </Link>
      ))}
    </div>
  );
}
