import Image from "next/image";
import Link from "next/link";
import Veins from "./Veins";

// Vipande vinavyotumika kwenye kurasa zote.
// Animation: data-reveal / data-stagger (angalia globals.css + RevealObserver.tsx)

type CSSVars = React.CSSProperties & Record<`--${string}`, string>;
export const delay = (ms: number): CSSVars => ({ "--d": `${ms}ms` });

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

export function Section({
  children,
  className = "",
  id,
  tone = "white",
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  tone?: "white" | "mist" | "navy" | "haze";
}) {
  const tones = {
    white: "bg-white",
    mist: "bg-mist",
    haze: "bg-haze",
    navy: "bg-navy text-white",
  };
  return (
    <section id={id} className={`relative scroll-mt-20 py-20 md:py-28 ${tones[tone]} ${className}`}>
      {children}
    </section>
  );
}

export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`mb-4 flex items-center gap-3 text-xs font-black uppercase tracking-[0.3em] text-gold ${className}`}>
      <span className="h-px w-8 bg-gold" aria-hidden />
      {children}
    </p>
  );
}

// Eyebrow + kichwa (h2) + maelezo (hiari). Vinaingia kwa animation.
export function SectionTitle({
  eyebrow,
  title,
  text,
  dark = false,
  center = false,
  className = "",
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  dark?: boolean;
  center?: boolean;
  className?: string;
}) {
  return (
    <div className={`mb-12 max-w-3xl md:mb-14 ${center ? "mx-auto text-center" : ""} ${className}`}>
      {eyebrow && (
        <div data-reveal="fade">
          <Eyebrow className={center ? "justify-center" : ""}>{eyebrow}</Eyebrow>
        </div>
      )}
      <h2
        data-reveal="up"
        style={delay(80)}
        className={`text-3xl font-black leading-[1.15] sm:text-4xl lg:text-[2.75rem] ${dark ? "text-white" : "text-navy"}`}
      >
        {title}
      </h2>
      {text && (
        <p data-reveal="up" style={delay(180)} className={`mt-5 text-lg ${dark ? "text-white/75" : "text-ink/75"}`}>
          {text}
        </p>
      )}
    </div>
  );
}

// Hero ya kurasa za ndani: maandishi kushoto, picha kulia, mishipa ya dhahabu nyuma
export function PageHero({
  eyebrow,
  titleStart,
  titleHighlight,
  text,
  image,
  imageAlt = "",
  crumbs,
  children,
}: {
  eyebrow: string;
  titleStart: string;
  titleHighlight: string;
  text: string;
  image?: string;
  imageAlt?: string;
  crumbs: { home: string; homeHref: string };
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy pt-20 text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,var(--color-navy-600),transparent_60%)]" />
      <Veins className="-z-10 opacity-70" />

      {image && (
        <div className="absolute inset-y-0 right-0 -z-10 hidden w-[44%] overflow-hidden lg:block [clip-path:polygon(18%_0,100%_0,100%_100%,0_100%)]">
          <Image src={image} alt={imageAlt} fill priority sizes="44vw" className="hero-image object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/55 to-navy/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
        </div>
      )}

      <Container className="relative py-16 md:py-24">
        <div className="hero-in max-w-2xl lg:max-w-[52%]">
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs font-bold text-white/55">
            <Link href={crumbs.homeHref} className="transition-colors hover:text-gold">
              {crumbs.home}
            </Link>
            <span className="text-gold">/</span>
            <span className="text-white/85">{eyebrow}</span>
          </nav>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="text-4xl font-black leading-[1.08] sm:text-5xl lg:text-6xl">
            {titleStart}
            <span className="text-gold">{titleHighlight}</span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-white/80">{text}</p>
          {children && <div className="mt-9 flex flex-wrap gap-4">{children}</div>}
        </div>
      </Container>
      <div className="h-1 bg-gradient-to-r from-gold via-gold-light to-gold-dark" />
    </section>
  );
}

export function Badge({ children, muted = false }: { children: React.ReactNode; muted?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-black uppercase tracking-wider ${
        muted ? "bg-navy/5 text-navy ring-1 ring-navy/15" : "bg-gold text-navy"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${muted ? "bg-navy/40" : "bg-navy"}`} aria-hidden />
      {children}
    </span>
  );
}

// Kadi yenye namba: mstari wa dhahabu juu unakua ukipita na mouse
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
    <div
      className={`group relative h-full overflow-hidden p-7 transition-all duration-500 hover:-translate-y-1 ${
        dark
          ? "bg-navy-700/70 text-white ring-1 ring-white/10 hover:bg-navy-700"
          : "bg-white ring-1 ring-navy/10 hover:shadow-[0_24px_50px_-20px_rgb(11_31_69/0.35)]"
      }`}
    >
      <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gold transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-x-100" />
      <p className="text-4xl font-black text-gold transition-transform duration-500 group-hover:translate-x-1">{number}</p>
      <h3 className={`mt-4 text-lg font-black leading-snug ${dark ? "" : "text-navy"}`}>{title}</h3>
      {text && <p className={`mt-2 text-[15px] ${dark ? "text-white/70" : "text-ink/70"}`}>{text}</p>}
    </div>
  );
}

export const pad = (n: number) => String(n).padStart(2, "0");

type ButtonVariant = "gold" | "outline" | "outlineGold" | "navy";

const variants: Record<ButtonVariant, { base: string; fill: string }> = {
  gold: { base: "bg-gold text-navy", fill: "bg-gold-light" },
  outline: { base: "border border-white/70 text-white hover:text-navy", fill: "bg-white" },
  outlineGold: { base: "border border-gold text-gold hover:text-navy", fill: "bg-gold" },
  navy: { base: "bg-navy text-white", fill: "bg-navy-700" },
};

// Kitufe: rangi inajaa kutoka kushoto kwenda kulia ukipita na mouse
export const buttonClass = (variant: ButtonVariant = "gold") =>
  `group relative inline-flex items-center justify-center overflow-hidden px-7 py-3.5 text-xs font-black uppercase tracking-[0.14em] transition-all duration-300 active:scale-[0.98] ${variants[variant].base}`;

function ButtonInner({ children, variant }: { children: React.ReactNode; variant: ButtonVariant }) {
  return (
    <>
      <span
        aria-hidden
        className={`absolute inset-0 origin-left scale-x-0 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-x-100 ${variants[variant].fill}`}
      />
      <span className="relative">{children}</span>
    </>
  );
}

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
        <ButtonInner variant={variant}>{children}</ButtonInner>
      </a>
    );
  }
  return (
    <Link href={href} className={buttonClass(variant)}>
      <ButtonInner variant={variant}>{children}</ButtonInner>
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
    <section className="relative isolate overflow-hidden bg-gold text-navy">
      <div className="absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full border-[40px] border-white/15" aria-hidden />
      <div className="absolute -bottom-32 left-1/3 -z-10 h-72 w-72 rounded-full border-[30px] border-navy/5" aria-hidden />
      <Container className="flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-center">
        <div data-reveal="left" className="max-w-3xl">
          <h2 className="text-2xl font-black leading-tight sm:text-3xl">{title}</h2>
          <p className="mt-2 text-navy/75">{text}</p>
        </div>
        <div data-reveal="right" style={delay(150)} className="shrink-0">
          <ButtonLink href={href} variant="navy">
            {button}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
