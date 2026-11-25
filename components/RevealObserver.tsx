"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Animation za kuingia unapo-scroll, bila kubadilisha design ya kurasa.
//
// Kwa kila <section> ndani ya <main> (isipokuwa hero ya kwanza):
//   - kila kipande kikuu ndani yake hupewa data-reveal="up" (kinaingia kwa fade + slide)
//   - kila gridi yenye vitu 3+ hupewa data-stagger (kadi zinaingia moja baada ya nyingine)
// Elements zinazoonekana tayari ukurasa unapofunguka haziguswi (ili zisipepese).
// CSS ya animation iko kwenye app/globals.css.

function tag(section: HTMLElement) {
  const container = section.firstElementChild as HTMLElement | null;
  if (!container) return;

  // Gridi za kadi (vitu 3 au zaidi)
  const grids = Array.from(section.querySelectorAll<HTMLElement>(".grid")).filter(
    (g) => g.children.length >= 3 && !g.closest("form"),
  );
  grids.forEach((g) => {
    if (!g.hasAttribute("data-stagger")) g.setAttribute("data-stagger", "");
  });

  // Vipande vikuu vya section (kichwa, maandishi, picha, form...)
  if (container.hasAttribute("data-stagger")) return;
  Array.from(container.children).forEach((child, i) => {
    const el = child as HTMLElement;
    if (el.hasAttribute("data-stagger") || el.hasAttribute("data-reveal")) return;
    el.setAttribute("data-reveal", "up");
    el.style.setProperty("--d", `${Math.min(i, 4) * 110}ms`);
  });
}

export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    // Waliozima animation: onyesha kila kitu mara moja
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll("[data-reveal], [data-stagger]").forEach((el) => el.setAttribute("data-shown", ""));
      return;
    }

    const fold = window.innerHeight * 0.92;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section")).filter(
      (s) => !s.parentElement?.closest("section"), // sections za juu tu (si zilizo ndani ya nyingine)
    );

    // Ruka hero (ya kwanza) na sections zinazoonekana tayari kwenye skrini
    sections.slice(1).forEach((s) => {
      if (s.hasAttribute("data-no-reveal")) return; // sehemu zisizohitaji animation
      if (s.getBoundingClientRect().top > fold) tag(s);
    });

    const els = document.querySelectorAll<HTMLElement>(
      "[data-reveal]:not([data-shown]), [data-stagger]:not([data-shown])",
    );
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.setAttribute("data-shown", ""));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.setAttribute("data-shown", "");
          // Baada ya kadi kuingia, ondoa delay ili hover iwe ya haraka
          if (el.hasAttribute("data-stagger")) {
            window.setTimeout(() => el.setAttribute("data-done", ""), 1400);
          }
          io.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
