import Link from "next/link";

// Vipande vidogo vinavyotumika kwenye kurasa zote.

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`mb-3 text-xs font-bold uppercase tracking-[0.3em] text-gold ${className}`}>{children}</p>
  );
}

// Eyebrow + kichwa (h2) + maelezo mafupi (hiari)
export function SectionTitle({
  eyebrow,
  title,
  text,
  dark = false,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  dark?: boolean;
}) {
  return (
    <div className="mb-10">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className={`text-3xl font-black sm:text-4xl ${dark ? "text-white" : "text-navy"}`}>{title}</h2>
      {text && <p className={`mt-3 max-w-3xl ${dark ? "text-white/80" : ""}`}>{text}</p>}
    </div>
  );
}

// Hero ya kurasa za ndani (About, Sectors, n.k.)
export function PageHero({
  eyebrow,
  titleStart,
  titleHighlight,
  text,
}: {
  eyebrow: string;
  titleStart: string;
  titleHighlight: string;
  text: string;
}) {
  return (
    <section className="border-b-4 border-gold bg-navy text-white">
      <Container className="hero-in py-16 md:py-20">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="text-4xl font-black leading-tight sm:text-5xl">
          {titleStart}
          <span className="text-gold">{titleHighlight}</span>
        </h1>
        <p className="mt-5 max-w-4xl text-lg text-white/85">{text}</p>
      </Container>
    </section>
  );
}

export function Badge({ children, muted = false }: { children: React.ReactNode; muted?: boolean }) {
  return (
    <span
      className={`inline-block px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide ${
        muted ? "bg-gold/25 text-navy" : "bg-gold text-navy"
      }`}
    >
      {children}
    </span>
  );
}

// Kadi yenye namba (01, 02...) + kichwa + maelezo
export function NumberCard({
  number,
  title,
  text,
  dark = false,
}: {
  number: string;
  title: string;
  text?: string;
  dark?: boolean;
}) {
  return (
    <div className={`p-6 ${dark ? "bg-navy-700 text-white" : "bg-mist"}`}>
      <p className="text-3xl font-black text-gold">{number}</p>
      <h3 className={`mt-3 font-bold ${dark ? "" : "text-navy"}`}>{title}</h3>
      {text && <p className={`mt-2 text-sm ${dark ? "text-white/75" : "text-ink/80"}`}>{text}</p>}
    </div>
  );
}

export const pad = (n: number) => String(n).padStart(2, "0");

type ButtonVariant = "gold" | "outline" | "outlineGold" | "navy";

const variants: Record<ButtonVariant, string> = {
  gold: "bg-gold text-navy hover:bg-gold-light",
  outline: "border border-white text-white hover:bg-white hover:text-navy",
  outlineGold: "border border-gold text-white hover:bg-gold hover:text-navy",
  navy: "bg-navy text-white hover:bg-navy-700",
};

export const buttonClass = (variant: ButtonVariant = "gold") =>
  `inline-block px-6 py-3 text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 ${variants[variant]}`;

export function ButtonLink({
  href,
  children,
  variant = "gold",
}: {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
}) {
  // Link za nje (mailto:, tel:, http) hutumia <a> ya kawaida
  if (/^(mailto:|tel:|https?:)/.test(href)) {
    return (
      <a href={href} className={buttonClass(variant)}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={buttonClass(variant)}>
      {children}
    </Link>
  );
}

// Mstari wa dhahabu wenye wito (call to action) mwishoni mwa kurasa
export function CtaBand({
  title,
  text,
  button,
  href,
}: {
  title: string;
  text: string;
  button: string;
  href: string;
}) {
  return (
    <section className="bg-gold text-navy">
      <Container className="flex flex-col items-start justify-between gap-6 py-10 md:flex-row md:items-center">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-black">{title}</h2>
          <p className="mt-1">{text}</p>
        </div>
        <ButtonLink href={href} variant="navy">
          {button}
        </ButtonLink>
      </Container>
    </section>
  );
}
