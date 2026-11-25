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

  const labelCls = `block text-[11px] font-black uppercase tracking-[0.18em] transition-colors duration-300 ${
    dark ? "text-white/60 group-focus-within:text-gold" : "text-navy/55 group-focus-within:text-gold-dark"
  }`;
  const input = `mt-2 w-full border-0 bg-transparent pb-2 text-[15px] outline-none placeholder:text-transparent ${
    dark ? "text-white [&>option]:text-ink" : "text-ink"
  }`;

  return (
    <form onSubmit={submit}>
      <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
        {fields.map((f) => (
          <label key={f.name} className={`group relative block ${f.full || f.type === "textarea" ? "sm:col-span-2" : ""}`}>
            <span className={labelCls}>
              {f.label}
              {f.required && <span className="text-gold"> *</span>}
            </span>
            {f.type === "textarea" ? (
              <textarea name={f.name} required={f.required} rows={4} className={`${input} resize-none`} />
            ) : f.type === "select" ? (
              <select name={f.name} required={f.required} defaultValue="" className={`${input} cursor-pointer`}>
                <option value="" disabled>
                  {selectPlaceholder}
                </option>
                {f.options?.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : (
              <input name={f.name} type={f.type ?? "text"} required={f.required} className={input} />
            )}
            {/* Mstari wa chini: kijivu, na wa dhahabu unaojaa ukiwa ndani ya sehemu */}
            <span className={`absolute inset-x-0 bottom-0 h-px ${dark ? "bg-white/25" : "bg-navy/20"}`} aria-hidden />
            <span
              className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-500 ease-[var(--ease-out-expo)] group-focus-within:scale-x-100"
              aria-hidden
            />
          </label>
        ))}
      </div>

      {consentLabel && (
        <label className={`mt-7 flex cursor-pointer items-center gap-3 text-sm ${dark ? "text-white/85" : "text-ink/80"}`}>
          <input type="checkbox" required className="h-4 w-4 cursor-pointer accent-[var(--color-gold)]" />
          {consentLabel}
        </label>
      )}

      <button
        type="submit"
        className="group relative mt-8 inline-flex overflow-hidden bg-gold px-8 py-4 text-xs font-black uppercase tracking-[0.14em] text-navy transition-transform active:scale-[0.98]"
      >
        <span
          aria-hidden
          className="absolute inset-0 origin-left scale-x-0 bg-gold-light transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
        />
        <span className="relative">{submitLabel}</span>
      </button>

      <p
        className={`mt-4 text-xs transition-colors duration-500 ${
          sent ? "font-bold text-gold" : dark ? "text-white/50" : "text-ink/50"
        }`}
        aria-live="polite"
      >
        {sent ? `✓ ${note}` : note}
      </p>
    </form>
  );
}
