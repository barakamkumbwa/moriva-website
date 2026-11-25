"use client";

import Link from "next/link";
import { useState } from "react";

// Ukanda wa dhahabu juu ya Home (kama ule wa kijani wa NVIDIA). Unaweza kufungwa.
export default function AnnouncementBar({
  text,
  button,
  href,
  closeLabel,
}: {
  text: string;
  button: string;
  href: string;
  closeLabel: string;
}) {
  const [open, setOpen] = useState(true);

  return (
    <div
      className={`grid bg-gold transition-[grid-template-rows] duration-500 ease-[var(--ease-out-expo)] ${
        open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
      }`}
    >
      <div className="min-h-0 overflow-hidden">
        <div className="relative mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-5 gap-y-2 px-12 py-2.5 text-center">
          <p className="text-[15px] font-bold text-navy">{text}</p>
          <Link
            href={href}
            className="rounded-sm bg-navy px-4 py-1.5 text-sm font-bold text-white transition-colors hover:bg-navy-700"
          >
            {button}
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={closeLabel}
            className="absolute right-4 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-navy text-gold transition-transform hover:scale-110"
          >
            <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="m3 3 6 6M9 3 3 9" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
