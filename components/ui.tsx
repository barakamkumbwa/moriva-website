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

type ButtonVariant = "gold" | "outline" | "navy";

const variants: Record<ButtonVariant, string> = {
  gold: "bg-gold text-navy hover:bg-gold-light",
  outline: "border border-white text-white hover:bg-white hover:text-navy",
  navy: "bg-navy text-white hover:bg-navy-700",
};

export function ButtonLink({
  href,
  children,
  variant = "gold",
}: {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
}) {
  return (
    <Link
      href={href}
      className={`inline-block px-6 py-3 text-xs font-bold uppercase tracking-wider transition-colors ${variants[variant]}`}
    >
      {children}
    </Link>
  );
}
