"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Dictionary } from "@/dictionaries/en";
import { href, locales, type Locale } from "@/lib/locales";
import { company, routes } from "@/lib/site";

type NavKey = keyof typeof routes;
const navOrder: NavKey[] = ["home", "about", "sectors", "tesfos", "investment", "governance", "contact"];

export default function Header({ lang, nav }: { lang: Locale; nav: Dictionary["nav"] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Njia ya sasa bila lugha mbele, mf. "/sw/about" => "/about"
  const currentPath = pathname.replace(/^\/(sw|en)/, "") || "";

  const isActive = (key: NavKey) =>
    key === "home" ? currentPath === "" : currentPath.startsWith(routes[key]);

  const links = navOrder.map((key) => (
    <Link
      key={key}
      href={href(lang, routes[key])}
      onClick={() => setOpen(false)}
      className={`group relative py-1 transition-colors duration-300 hover:text-gold ${isActive(key) ? "text-gold" : "text-white/90"}`}
    >
      {nav[key]}
      <span
        aria-hidden
        className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left bg-gold transition-transform duration-300 ${
          isActive(key) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
        }`}
      />
    </Link>
  ));

  const langSwitch = (
    <div className="flex overflow-hidden rounded-sm border border-gold text-xs font-bold">
      {locales.map((l) => (
        <Link
          key={l}
          href={href(l, currentPath)}
          className={`px-2 py-1 uppercase ${l === lang ? "bg-gold text-navy" : "text-gold hover:bg-gold/10"}`}
        >
          {l}
        </Link>
      ))}
    </div>
  );

  return (
    <header className="sticky top-0 z-50 bg-navy shadow-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href={href(lang)} className="flex items-center gap-3">
          <Image src="/images/logo-small.png" alt="" width={40} height={40} className="h-10 w-10" priority />
          <span className="text-sm font-black tracking-wide text-white">{company.name}</span>
        </Link>

        {/* Desktop */}
        <nav className="hidden items-center gap-6 text-sm lg:flex">
          {links}
          {langSwitch}
        </nav>

        {/* Mobile button */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="rounded border border-white/30 px-3 py-1.5 text-sm text-white lg:hidden"
          aria-expanded={open}
        >
          {open ? nav.close : nav.menu}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="flex flex-col gap-4 border-t border-white/10 px-4 py-5 text-base lg:hidden">
          {links}
          <div className="pt-2">{langSwitch}</div>
        </nav>
      )}
    </header>
  );
}
