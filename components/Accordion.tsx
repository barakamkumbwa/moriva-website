"use client";

import { useState } from "react";

// FAQ: swali moja hufunguka kwa wakati mmoja, kwa animation laini ya urefu.
export default function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-navy/10 border-y border-navy/10">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="group flex w-full items-center justify-between gap-6 py-5 text-left"
            >
              <span
                className={`text-lg font-bold transition-colors duration-300 ${
                  isOpen ? "text-gold-dark" : "text-navy group-hover:text-gold-dark"
                }`}
              >
                {item.q}
              </span>
              <span
                aria-hidden
                className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
                  isOpen ? "rotate-180 border-gold bg-gold text-navy" : "border-navy/20 text-navy group-hover:border-gold"
                }`}
              >
                <span className="absolute h-0.5 w-3.5 bg-current" />
                <span
                  className={`absolute h-3.5 w-0.5 bg-current transition-transform duration-500 ${isOpen ? "scale-y-0" : ""}`}
                />
              </span>
            </button>
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-out-expo)] ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-3xl pb-6 text-ink/80">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
