"use client";

import { useState } from "react";

// FAQ kwa mtindo wa dropdown: swali moja hufunguka kwa wakati mmoja,
// mshale unageuka na jibu linashuka kwa animation laini.
export default function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="border-t border-navy/15">
      {items.map((item, i) => {
        const isOpen = open === i;
        const id = `faq-${i}`;
        return (
          <div key={item.q} className="border-b border-navy/15">
            <h3>
              <button
                type="button"
                id={`${id}-q`}
                aria-expanded={isOpen}
                aria-controls={`${id}-a`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center justify-between gap-6 py-5 text-left"
              >
                <span
                  className={`text-[17px] transition-colors duration-300 ${
                    isOpen ? "font-bold text-navy" : "text-ink group-hover:text-navy"
                  }`}
                >
                  {item.q}
                </span>
                <svg
                  viewBox="0 0 16 16"
                  aria-hidden
                  className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                    isOpen ? "rotate-180 text-gold" : "text-ink/50 group-hover:text-navy"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="m4 6 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </h3>
            <div
              id={`${id}-a`}
              role="region"
              aria-labelledby={`${id}-q`}
              className={`grid transition-[grid-template-rows,opacity] duration-400 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="pb-6 pr-10 leading-relaxed text-ink/75">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
