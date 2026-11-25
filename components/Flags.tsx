// Bendera ndogo (SVG) kwa kubadilisha lugha.
// EN = Uingereza (Union Jack), SW = Tanzania.

export function FlagGB({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <g>
        <rect width="60" height="30" fill="#012169" />
        <path d="M0 0 60 30M60 0 0 30" stroke="#fff" strokeWidth="6" />
        <path d="M0 0 60 30M60 0 0 30" stroke="#C8102E" strokeWidth="2" />
        <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
        <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" />
      </g>
    </svg>
  );
}

export function FlagTZ({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 48" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <g>
        <rect width="72" height="48" fill="#00A3DD" />
        <path d="M0 0h72L0 48z" fill="#1EB53A" />
        <path d="M0 48 72 0" stroke="#FCD116" strokeWidth="19" />
        <path d="M0 48 72 0" stroke="#000" strokeWidth="12" />
      </g>
    </svg>
  );
}

export const flags = { en: FlagGB, sw: FlagTZ } as const;
export const languageNames = { en: "English", sw: "Kiswahili" } as const;
