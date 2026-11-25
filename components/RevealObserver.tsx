"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Huangalia elements zenye data-reveal / data-stagger / data-observe.
// Zikionekana kwenye skrini, huongeza data-shown (CSS kwenye globals.css hufanya animation).
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(
      "[data-reveal]:not([data-shown]), [data-stagger]:not([data-shown]), [data-observe]:not([data-shown])",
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
          // Baada ya stagger kuisha, ondoa delay ili hover iwe ya haraka
          if (el.hasAttribute("data-stagger")) {
            window.setTimeout(() => el.setAttribute("data-done", ""), 1600);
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
