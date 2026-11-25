import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/dictionaries/en";
import { href, type Locale } from "@/lib/locales";
import { company, routes } from "@/lib/site";

function FooterHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="mb-4 text-xs font-black uppercase tracking-[0.25em] text-gold">{children}</h3>;
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group flex items-center gap-2 py-1 text-white/70 transition-colors hover:text-white">
      <span className="h-px w-0 bg-gold transition-all duration-300 group-hover:w-3" />
      {children}
    </Link>
  );
}

export default function Footer({
  lang,
  t,
  nav,
}: {
  lang: Locale;
  t: Dictionary["footer"];
  nav: Dictionary["nav"];
}) {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-sm text-white">
      {/* Mstari wa dhahabu juu */}
      <div className="h-1 bg-gradient-to-r from-gold-dark via-gold-light to-gold-dark" />

      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:px-8">
        <div>
          <div className="mb-5 flex items-center gap-3">
            <Image src="/images/logo-small.png" alt="" width={48} height={48} className="h-12 w-12" />
            <p className="font-black tracking-wide">{company.name}</p>
          </div>
          <p className="max-w-sm leading-relaxed text-white/60">{t.about}</p>
        </div>

        <div>
          <FooterHeading>{t.companyTitle}</FooterHeading>
          <FooterLink href={href(lang, routes.about)}>{t.company.about}</FooterLink>
          <FooterLink href={href(lang, `${routes.about}#leadership`)}>{t.company.leadership}</FooterLink>
          <FooterLink href={href(lang, routes.governance)}>{t.company.governance}</FooterLink>
          <FooterLink href={href(lang, `${routes.contact}#careers`)}>{t.company.careers}</FooterLink>
        </div>

        <div>
          <FooterHeading>{t.workTitle}</FooterHeading>
          <FooterLink href={href(lang, routes.sectors)}>{t.work.sectors}</FooterLink>
          <FooterLink href={href(lang, routes.tesfos)}>{t.work.projects}</FooterLink>
          <FooterLink href={href(lang, routes.tesfos)}>{t.work.tesfos}</FooterLink>
          <FooterLink href={href(lang, routes.investment)}>{t.work.investment}</FooterLink>
        </div>

        <div className="space-y-3">
          <FooterHeading>{t.contactTitle}</FooterHeading>
          <p className="text-white/70">
            {company.postal}
            <br />
            {company.address}
          </p>
          <p className="flex flex-col text-white/70">
            {company.phones.map((p) => (
              <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="w-fit transition-colors hover:text-gold">
                {p}
              </a>
            ))}
          </p>
          <a href={`mailto:${company.email}`} className="block w-fit text-gold transition-colors hover:text-gold-light">
            {company.email}
          </a>
          <Link
            href={href(lang, routes.contact)}
            className="mt-2 inline-block rounded-full border border-gold/50 px-5 py-2 text-xs font-bold text-gold transition-all duration-300 hover:border-gold hover:bg-gold hover:text-navy"
          >
            {nav.contact}
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl space-y-3 px-4 py-6 text-xs text-white/45 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-2 md:flex-row">
            <p>{t.rights}</p>
            <p className="flex flex-wrap gap-x-4 gap-y-1">
              {t.legal.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </p>
          </div>
          <p className="max-w-5xl leading-relaxed">{t.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
