"use client";

import { useState } from "react";
import { company } from "@/lib/site";

// Form inayotuma ujumbe kwa kufungua email app ya mtumiaji (mailto:).
// Hakuna backend kwa sasa. Baadaye tunaweza kubadilisha submit() itume kwenye API (mf. /api/contact).

export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "select" | "textarea";
  required?: boolean;
  options?: string[];
  full?: boolean; // chukua upana wote (columns 2)
};

// Icon ndogo ndani ya sehemu ya kujaza, kulingana na aina/jina
const iconPaths: Record<string, string> = {
  name: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0",
  institution: "M4 20V9l8-5 8 5v11M9 20v-6h6v6M3 20h18",
  email: "M3 6h18v12H3zM3 6l9 7 9-7",
  phone:
    "M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1Z",
  subject: "M4 6h16M4 12h10M4 18h7",
};

function FieldIcon({ name, dark }: { name: string; dark: boolean }) {
  const d = iconPaths[name];
  if (!d) return null;
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={`pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 transition-colors ${
        dark ? "text-white/40 group-focus-within:text-gold" : "text-navy/35 group-focus-within:text-gold-dark"
      }`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d} />
    </svg>
  );
}

export default function MailForm({
  fields,
  subject,
  submitLabel,
  selectPlaceholder,
  consentLabel,
  note,
  dark = false,
}: {
  fields: Field[];
  subject: string;
  submitLabel: string;
  selectPlaceholder: string;
  consentLabel?: string;
  note: string;
  dark?: boolean;
}) {
  const [sent, setSent] = useState(false);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = fields
      .map((f) => `${f.label}: ${String(data.get(f.name) ?? "").trim()}`)
      .join("\n");
    const topic = String(data.get("subject") ?? "").trim();
    const mailSubject = topic ? `${subject}: ${topic}` : subject;
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const labelCls = `mb-2 block text-sm font-bold ${dark ? "text-white/90" : "text-navy"}`;
  const control = `w-full rounded-md border px-4 py-3 text-[15px] outline-none transition-all duration-200 ${
    dark
      ? "border-white/15 bg-white/5 text-white placeholder:text-white/35 hover:border-white/30 focus:border-gold focus:bg-white/10 focus:ring-2 focus:ring-gold/30"
      : "border-navy/15 bg-white text-ink placeholder:text-ink/35 hover:border-navy/30 focus:border-gold focus:ring-2 focus:ring-gold/25"
  }`;

  return (
    <form onSubmit={submit} className="space-y-6">
      <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
        {fields.map((f) => {
          const wide = f.full || f.type === "textarea";
          const iconName = iconPaths[f.name] ? f.name : f.type === "email" ? "email" : f.type === "tel" ? "phone" : "";
          return (
            <div key={f.name} className={wide ? "sm:col-span-2" : ""}>
              <label htmlFor={`f-${f.name}`} className={labelCls}>
                {f.label}
                {f.required && <span className="ml-0.5 text-gold">*</span>}
              </label>
              <div className="group relative">
                {f.type === "textarea" ? (
                  <textarea id={`f-${f.name}`} name={f.name} required={f.required} rows={5} className={`${control} resize-y`} />
                ) : f.type === "select" ? (
                  <>
                    <select
                      id={`f-${f.name}`}
                      name={f.name}
                      required={f.required}
                      defaultValue=""
                      className={`${control} cursor-pointer appearance-none pr-10 ${dark ? "[&>option]:text-ink" : ""}`}
                    >
                      <option value="" disabled>
                        {selectPlaceholder}
                      </option>
                      {f.options?.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                    <svg
                      viewBox="0 0 16 16"
                      aria-hidden
                      className={`pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 ${dark ? "text-gold" : "text-navy/50"}`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="m4 6 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </>
                ) : (
                  <>
                    <input
                      id={`f-${f.name}`}
                      name={f.name}
                      type={f.type ?? "text"}
                      required={f.required}
                      className={`${control} ${iconName ? "pl-11" : ""}`}
                    />
                    {iconName && <FieldIcon name={iconName} dark={dark} />}
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {consentLabel && (
        <label className={`flex cursor-pointer items-center gap-3 text-sm ${dark ? "text-white/85" : "text-ink/80"}`}>
          <input type="checkbox" required className="h-[18px] w-[18px] cursor-pointer accent-[var(--color-gold)]" />
          {consentLabel}
        </label>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="group inline-flex shrink-0 items-center justify-center gap-2.5 rounded-md bg-gold px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-navy shadow-lg shadow-gold/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-light hover:shadow-gold/40 active:translate-y-0"
        >
          {submitLabel}
          <svg
            viewBox="0 0 24 24"
            aria-hidden
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z" />
          </svg>
        </button>
        <p
          className={`text-xs leading-relaxed ${sent ? "font-bold text-gold" : dark ? "text-white/50" : "text-ink/55"}`}
          aria-live="polite"
        >
          {sent ? `✓ ${note}` : note}
        </p>
      </div>
    </form>
  );
}
