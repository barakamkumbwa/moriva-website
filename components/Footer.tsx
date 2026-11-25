import Link from "next/link";
import type { Dictionary } from "@/dictionaries/en";
import { href, type Locale } from "@/lib/locales";
import { company, routes } from "@/lib/site";

function FooterHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-gold">{children}</h3>;
}

export default function Footer({ lang, t }: { lang: Locale; t: Dictionary["footer"] }) {
  const linkClass = "block py-0.5 text-white/80 hover:text-gold";

  return (
    <footer className="bg-navy text-sm text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <p className="mb-3 font-black">{company.name}</p>
          <p className="text-white/70">{t.about}</p>
        </div>

        <div>
          <FooterHeading>{t.companyTitle}</FooterHeading>
          <Link href={href(lang, routes.about)} className={linkClass}>{t.company.about}</Link>
          <Link href={href(lang, `${routes.about}#leadership`)} className={linkClass}>{t.company.leadership}</Link>
          <Link href={href(lang, routes.governance)} className={linkClass}>{t.company.governance}</Link>
          <Link href={href(lang, `${routes.contact}#careers`)} className={linkClass}>{t.company.careers}</Link>
        </div>

        <div>
          <FooterHeading>{t.workTitle}</FooterHeading>
          <Link href={href(lang, routes.sectors)} className={linkClass}>{t.work.sectors}</Link>
          <Link href={href(lang, routes.tesfos)} className={linkClass}>{t.work.projects}</Link>
          <Link href={href(lang, routes.tesfos)} className={linkClass}>{t.work.tesfos}</Link>
          <Link href={href(lang, routes.investment)} className={linkClass}>{t.work.investment}</Link>
        </div>

        <div>
          <FooterHeading>{t.contactTitle}</FooterHeading>
          <p className="text-white/80">{company.postal}</p>
          <p className="text-white/80">{company.address}</p>
          <p className="text-white/80">
            {company.phones.map((p, i) => (
              <span key={p}>
                {i > 0 && " | "}
                <a href={`tel:${p.replace(/\s/g, "")}`} className="hover:text-gold">{p}</a>
              </span>
            ))}
          </p>
          <a href={`mailto:${company.email}`} className="text-white/80 hover:text-gold">{company.email}</a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl space-y-2 px-4 py-5 text-xs text-white/60 sm:px-6 lg:px-8">
          <p>
            {t.rights} <span className="mx-1">|</span> {t.legal.join(" • ")}
          </p>
          <p>{t.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
