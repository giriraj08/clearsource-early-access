"use client";

import { useState, useTransition } from "react";
import { ArrowRight, CheckCircle2, Loader2, Lock } from "lucide-react";
import { CONSENT_TEXT, PERSONA, PERSONAS, type Persona } from "@/lib/early-access/content";
import { joinEarlyAccess } from "@/server/early-access-actions";

export type LeadStage = "form" | "done";

// 16px text stops iOS Safari zooming into fields; 48px height is a comfortable tap target.
const input = "h-12 w-full rounded-xl border border-[#C9D6EC] bg-white px-3.5 text-[16px] text-[#001038] placeholder:text-[#8090AD] transition focus:border-[#2072F8] focus:outline-none focus:ring-4 focus:ring-[#2072F8]/15 aria-[invalid=true]:border-red-500 aria-[invalid=true]:ring-red-500/10";
export const cta = "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#2072F8] px-5 text-[16px] font-bold text-white shadow-[0_8px_20px_-6px_rgba(32,114,248,0.55)] transition hover:bg-[#1A5FD6] active:scale-[0.99] disabled:opacity-60";

function source() {
  try {
    const q = new URLSearchParams(window.location.search);
    const out: Record<string, string> = {};
    for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "ref"]) { const v = q.get(k); if (v) out[k] = v.slice(0, 200); }
    if (document.referrer) out.referrer = new URL(document.referrer).host;
    return out;
  } catch { return {}; }
}

function Field({ label, error, children }: { label: string; error?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className={`mb-1 block text-[13px] font-semibold ${error ? "text-red-600" : "text-[#0E2954]"}`}>{label}</span>
      {children}
    </label>
  );
}

export function LeadForm({ persona, setPersona, stage, setStage, idPrefix }: {
  persona: Persona; setPersona: (p: Persona) => void; stage: LeadStage; setStage: (s: LeadStage) => void; idPrefix: string;
}) {
  const [pending, start] = useTransition();
  const [error, setError] = useState<{ text: string; field?: string } | null>(null);
  const id = (s: string) => `${idPrefix}-${s}`;
  const bad = (f: string) => error?.field === f || undefined;

  if (stage === "done") {
    return (
      <div className="py-6 text-center" role="status">
        <CheckCircle2 size={48} className="mx-auto text-emerald-600" aria-hidden />
        <p className="font-display mt-3 text-[21px] font-bold text-[#001038]">You&rsquo;re on the early-access list</p>
        <p className="mx-auto mt-2 max-w-xs text-[14.5px] text-[#4A5A78]">We&rsquo;re opening access in batches. Our team will contact you on WhatsApp or phone to set up your account.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const f = new FormData(form);
        setError(null);
        start(async () => {
          const r = await joinEarlyAccess({
            persona, full_name: f.get("full_name"), phone: f.get("phone"), email: f.get("email"), city: f.get("city"),
            consent: f.get("consent") === "on", website: f.get("website") || undefined, source: source(),
          });
          if (r.ok) { setStage("done"); return; }
          const field = "field" in r ? r.field : undefined;
          setError({ text: r.error, field });
          if (field) form.querySelector<HTMLElement>(`[name="${field}"]`)?.focus();
        });
      }}
      className="space-y-3.5"
      noValidate
    >
      <fieldset>
        <legend className="mb-1.5 text-[13px] font-semibold text-[#0E2954]">I am a</legend>
        <div className="grid grid-cols-3 gap-1 rounded-xl bg-[#EEF4FF] p-1" role="radiogroup" aria-label="I am a">
          {PERSONAS.map((k) => (
            <button key={k} type="button" role="radio" aria-checked={persona === k} onClick={() => setPersona(k)}
              className={`min-h-11 rounded-lg px-1 text-[14px] font-semibold transition ${persona === k ? "bg-[#0E2954] text-white shadow" : "text-[#0E2954] hover:bg-white"}`}>
              {PERSONA[k].tab}
            </button>
          ))}
        </div>
        <p className="mt-1.5 text-[12.5px] text-[#4A5A78]">{PERSONA[persona].who}</p>
      </fieldset>

      <Field label="Full name" error={bad("full_name")}>
        <input id={id("name")} name="full_name" required autoComplete="name" autoCapitalize="words" enterKeyHint="next" maxLength={80} placeholder="e.g. Asha Rao" aria-invalid={bad("full_name")} className={input} />
      </Field>
      <Field label="WhatsApp / mobile number" error={bad("phone")}>
        <div className="flex">
          <span className="inline-flex h-12 shrink-0 items-center rounded-l-xl border border-r-0 border-[#C9D6EC] bg-[#EEF4FF] px-3 text-[16px] font-medium text-[#4A5A78]">+91</span>
          <input id={id("phone")} name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" enterKeyHint="next" required maxLength={14} placeholder="98765 43210" aria-invalid={bad("phone")} className={`${input} min-w-0 rounded-l-none`} />
        </div>
      </Field>
      <div className="grid gap-3.5 min-[480px]:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <Field label="E-mail" error={bad("email")}>
          <input id={id("email")} name="email" type="email" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false} enterKeyHint="next" required maxLength={254} placeholder="you@business.com" aria-invalid={bad("email")} className={input} />
        </Field>
        <Field label="City" error={bad("city")}>
          <input id={id("city")} name="city" required autoComplete="address-level2" autoCapitalize="words" enterKeyHint="done" maxLength={60} placeholder="e.g. Pune" aria-invalid={bad("city")} className={input} />
        </Field>
      </div>

      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      <label className="flex cursor-pointer items-start gap-3 rounded-xl py-1 text-[12.5px] leading-snug text-[#4A5A78]">
        <input type="checkbox" name="consent" required aria-invalid={bad("consent")} className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded accent-[#2072F8]" />
        <span className={bad("consent") ? "text-red-600" : undefined}>{CONSENT_TEXT} <a href="/early-access/privacy" className="font-semibold text-[#2072F8] underline underline-offset-2">Privacy notice</a></span>
      </label>
      {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-[13.5px] font-medium text-red-700" role="alert">{error.text}</p>}
      <button type="submit" disabled={pending} className={cta}>
        {pending ? <Loader2 size={18} className="animate-spin" aria-hidden /> : null} Get free early access {!pending && <ArrowRight size={18} aria-hidden />}
      </button>
      <p className="flex items-center justify-center gap-1.5 text-[12px] text-[#6B7A96]"><Lock size={12} aria-hidden /> Your number stays hidden until you agree to connect</p>
    </form>
  );
}
