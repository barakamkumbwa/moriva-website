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

  const box = `block border p-3 ${dark ? "border-white/20 bg-white" : "border-navy/20 bg-white"}`;
  const labelCls = "block text-xs font-bold text-navy";
  const input = "mt-1 w-full bg-transparent text-sm text-ink outline-none";

  return (
    <form onSubmit={submit}>
      <div className="grid gap-px sm:grid-cols-2">
        {fields.map((f) => (
          <label key={f.name} className={`${box} ${f.full || f.type === "textarea" ? "sm:col-span-2" : ""}`}>
            <span className={labelCls}>
              {f.label}
              {f.required && <span className="text-gold"> *</span>}
            </span>
            {f.type === "textarea" ? (
              <textarea name={f.name} required={f.required} rows={4} className={input} />
            ) : f.type === "select" ? (
              <select name={f.name} required={f.required} defaultValue="" className={input}>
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
          </label>
        ))}
      </div>

      {consentLabel && (
        <label className={`mt-4 flex items-center gap-2 text-sm ${dark ? "text-white/90" : ""}`}>
          <input type="checkbox" required className="h-4 w-4 accent-[var(--color-gold)]" />
          {consentLabel}
        </label>
      )}

      <button
        type="submit"
        className="mt-5 bg-gold px-6 py-3 text-xs font-bold uppercase tracking-wider text-navy transition-colors hover:bg-gold-light"
      >
        {submitLabel}
      </button>

      <p className={`mt-3 text-xs ${dark ? "text-white/60" : "text-ink/60"}`}>{sent ? `✓ ${note}` : note}</p>
    </form>
  );
}
