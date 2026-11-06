"use client";

// Interactive, illustrative demos for /early-access. Everything runs in the
// browser on sample data: nothing is sent, searched or published, and every
// demo says so. Labels mirror the real product (Confirmed / Suggested, B- and
// S- aliases, post types) without claiming to be the live system.

import { useId, useRef, useState } from "react";
import {
  ArrowRight, BadgeCheck, Bookmark, Camera, Check, ChevronLeft, ChevronRight, CircleHelp, Factory, FileText, Heart,
  Keyboard, Lock, MapPin, Megaphone, MessageSquare, Mic, Package, RotateCcw, Search, Send, Sparkles, Tag, Unlock, Wrench, X,
} from "lucide-react";
import { HOW_STEPS, SEARCH_EXAMPLES } from "@/lib/early-access/content";
import { QuoteDemo } from "./demo";

const note = "mt-2 text-[11.5px] text-[#6B7A96]";
const card = "rounded-2xl border border-[#E3E9F4] bg-white p-4 shadow-sm sm:p-6";

function Tag2({ kind }: { kind: "confirmed" | "suggested" | "missing" }) {
  const map = {
    confirmed: ["Confirmed", "bg-emerald-50 text-emerald-700"],
    suggested: ["Suggested", "bg-[#EEF4FF] text-[#2072F8]"],
    missing: ["Missing", "bg-[#F1F4F9] text-[#4A5A78]"],
  } as const;
  const [label, cls] = map[kind];
  return <span className={`inline-flex shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold ${cls}`}>{label}</span>;
}

/* ------------------------------------------------------------------ */
/* How it works: five-step walkthrough with a small visual per step     */
/* ------------------------------------------------------------------ */

function StepVisual({ i }: { i: number }) {
  if (i === 0) {
    return (
      <div className={card}>
        <div className="rounded-xl bg-[#EEF4FF] p-3.5 text-[14px] leading-relaxed text-[#001038]">
          &ldquo;Need 5,000 leak-proof 500 ml food containers with lids. Delivery in Hyderabad within 10 days.&rdquo;
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2 text-[13px]">
          {[[Keyboard, "Type"], [Mic, "Speak: EN · हिन्दी · తెలుగు"], [Camera, "Up to 4 photos"], [FileText, "PDF · CSV · Excel"]].map(([Icon, label]) => {
            const I = Icon as typeof Mic;
            return (
              <span key={label as string} className="flex items-center gap-2 rounded-xl border border-[#E3E9F4] px-3 py-2.5 text-[#0E2954]"><I size={16} className="shrink-0 text-[#2072F8]" aria-hidden />{label as string}</span>
            );
          })}
        </div>
        <p className={note}>Example for illustration.</p>
      </div>
    );
  }
  if (i === 1) {
    const rows: [string, string, "confirmed" | "suggested" | "missing"][] = [
      ["Category", "Food Packaging", "suggested"], ["Quantity", "5,000 pieces", "confirmed"], ["Capacity", "500 ml", "confirmed"],
      ["Lid", "Required", "confirmed"], ["Leak-proof", "Yes", "confirmed"], ["Material", "PP (polypropylene)", "suggested"],
      ["Delivery", "Hyderabad, Telangana · within 10 days", "confirmed"], ["Colour", "Not stated", "missing"],
    ];
    return (
      <div className={card}>
        <p className="font-display text-[16px] font-bold text-[#001038]">Leak-proof food containers with lids</p>
        <ul className="mt-3 divide-y divide-[#E3E9F4] text-[13.5px]">
          {rows.map(([k, v, t]) => (
            <li key={k} className="flex items-center justify-between gap-3 py-2"><span className="text-[#6B7A96]">{k}</span><span className="flex min-w-0 items-center gap-2 text-right font-medium text-[#001038]"><span className="truncate">{v}</span><Tag2 kind={t} /></span></li>
          ))}
        </ul>
        <p className="mt-3 rounded-xl bg-[#F3F7FF] p-3 text-[13px] text-[#4A5A78]"><span className="font-semibold text-[#001038]">Question:</span> Should the containers be microwave safe? <span className="font-medium text-[#2072F8]">Yes · No · Not needed</span></p>
        <p className={note}>Example for illustration. AI drafting depends on configuration; manual entry is always available.</p>
      </div>
    );
  }
  if (i === 2) {
    const sup: [string, string, string][] = [["S-1092", "Supplies food containers · delivers to Hyderabad · lead time fits", "Invited"], ["S-5140", "Supplies food packaging · MOQ 500 · in stock", "Invited"], ["S-7720", "Delivers to Telangana · 7-day lead time", "Held for later"], ["S-4410", "Doesn’t deliver to Hyderabad", "Not suitable"]];
    return (
      <div className={card}>
        <p className="text-[12px] font-bold uppercase tracking-wider text-[#2072F8]">Your request is evaluated</p>
        <ul className="mt-3 space-y-2.5">
          {sup.map(([a, why, st]) => (
            <li key={a} className="flex items-start justify-between gap-3 rounded-xl border border-[#E3E9F4] p-3 text-[13px]">
              <span className="min-w-0"><span className="block font-semibold text-[#001038]">{a}</span><span className="block text-[#4A5A78]">{why}</span></span>
              <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold ${st === "Invited" ? "bg-emerald-50 text-emerald-700" : st === "Held for later" ? "bg-[#EEF4FF] text-[#2072F8]" : "bg-[#F1F4F9] text-[#4A5A78]"}`}>{st}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[13px] text-[#4A5A78]">Suppliers see you as <span className="font-semibold text-[#001038]">B-2041</span>, with your city but not your name, number or address.</p>
        <p className={note}>Example for illustration. Aliases are not real suppliers.</p>
      </div>
    );
  }
  if (i === 3) return <QuoteDemo />;
  return (
    <div className={card}>
      <ol className="space-y-3 text-[13.5px]">
        {[["B-2041 requests a connection", "Ticks: mobile number"], ["S-1092 approves", "Ticks: business name, mobile number"], ["Only the ticked details are shared", "A private chat opens for both"]].map(([t, b], n) => (
          <li key={t} className="flex gap-3">
            <span className="font-display inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#2072F8] text-[13px] font-extrabold text-white">{n + 1}</span>
            <span><span className="block font-semibold text-[#001038]">{t}</span><span className="block text-[#4A5A78]">{b}</span></span>
          </li>
        ))}
      </ol>
      <p className="mt-4 rounded-xl bg-[#F3F7FF] p-3 text-[13px] text-[#4A5A78]"><Lock size={13} className="mr-1 inline text-[#2072F8]" aria-hidden />Shortlisting or receiving a quote shares nothing. Every consent is recorded.</p>
    </div>
  );
}

/** Changes step on a horizontal swipe (ignores vertical scrolling). */
function useSwipe(onLeft: () => void, onRight: () => void) {
  const start = useRef<{ x: number; y: number } | null>(null);
  return {
    onTouchStart: (e: React.TouchEvent) => { const t = e.touches[0]; start.current = { x: t.clientX, y: t.clientY }; },
    onTouchEnd: (e: React.TouchEvent) => {
      const s0 = start.current;
      start.current = null;
      if (!s0) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - s0.x;
      const dy = t.clientY - s0.y;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) (dx < 0 ? onLeft : onRight)();
    },
  };
}

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Keeps the chosen tab visible inside a horizontally scrolling row. */
export function revealTab(el: Element | null | undefined) {
  el?.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "nearest", inline: "center" });
}

/** Phone-width row that scrolls edge to edge, snaps, and fades at the edges to show there is more. */
export const scrollRow = "-mx-4 flex snap-x snap-mandatory gap-2 overflow-x-auto scroll-px-4 px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [mask-image:linear-gradient(to_right,transparent,#000_1rem,#000_calc(100%-1.5rem),transparent)] sm:-mx-6 sm:scroll-px-6 sm:px-6";

export function HowItWorks() {
  const [i, setI] = useState(0);
  const base = useId();
  const tabs = useRef<HTMLDivElement>(null);
  const s = HOW_STEPS[i];
  const last = HOW_STEPS.length - 1;
  const go = (n: number) => {
    const next = Math.max(0, Math.min(last, n));
    setI(next);
    revealTab(tabs.current?.children[next]);
  };
  const swipe = useSwipe(() => go(i + 1), () => go(i - 1));
  const nav = (cls: string) => (
    <div className={`items-center gap-2 ${cls}`}>
      <button type="button" onClick={() => go(i - 1)} disabled={i === 0} aria-label="Previous step"
        className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-[#0E2954] text-[#0E2954] transition hover:bg-[#0E2954] hover:text-white active:scale-95 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[#0E2954]"><ChevronLeft size={18} aria-hidden /></button>
      <button type="button" onClick={() => go(i + 1)} disabled={i === last}
        className="inline-flex min-h-12 flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#0E2954] px-4 text-[15px] font-bold text-white transition hover:bg-[#001038] active:scale-[0.98] disabled:opacity-30 lg:flex-none">{i === last ? "Last step" : "Next step"} <ChevronRight size={16} aria-hidden /></button>
    </div>
  );
  return (
    <div className="mt-8">
      <div ref={tabs} role="tablist" aria-label="Steps" className={`${scrollRow} lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0 lg:[mask-image:none]`}>
        {HOW_STEPS.map((step, n) => (
          <button key={step.title} id={`${base}-t${n}`} type="button" role="tab" aria-selected={i === n} aria-controls={`${base}-p`} onClick={() => go(n)}
            className={`inline-flex min-h-12 shrink-0 snap-start items-center gap-2 rounded-xl border px-3.5 text-left text-[14px] font-semibold leading-tight transition active:scale-[0.98] lg:min-h-11 lg:px-3 lg:py-2 lg:text-[13.5px] ${i === n ? "border-[#0E2954] bg-[#0E2954] text-white" : "border-[#E3E9F4] bg-white text-[#0E2954] hover:border-[#2072F8]"}`}>
            <span className={`font-display inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[12px] font-extrabold ${i === n ? "bg-[#2072F8] text-white" : "bg-[#EEF4FF] text-[#2072F8]"}`}>{n + 1}</span>{step.title}
          </button>
        ))}
      </div>
      <div id={`${base}-p`} role="tabpanel" aria-labelledby={`${base}-t${i}`} {...swipe} className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-start">
        <div className="min-w-0">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[12px] font-bold uppercase tracking-wider text-[#2072F8]">Step {i + 1} of {HOW_STEPS.length}</p>
            <p className="text-[12px] text-[#6B7A96] lg:hidden">Swipe for the next step</p>
          </div>
          <h3 className="font-display mt-1 text-[22px] font-extrabold leading-tight text-[#001038] sm:text-[26px]">{s.title}</h3>
          <p className="mt-3 text-[15.5px] leading-relaxed text-[#4A5A78]">{s.body}</p>
          <ul className="mt-4 space-y-2.5">
            {s.points.map((p) => (
              <li key={p} className="flex items-start gap-2.5 text-[14.5px] text-[#001038]"><Check size={18} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden />{p}</li>
            ))}
          </ul>
          {nav("mt-6 hidden lg:flex")}
        </div>
        <div className="min-w-0"><StepVisual i={i} /></div>
        <div className="lg:hidden">
          <div className="mb-3 flex justify-center gap-1.5" aria-hidden>
            {HOW_STEPS.map((step, n) => <span key={step.title} className={`h-1.5 rounded-full transition-all duration-300 ${n === i ? "w-6 bg-[#2072F8]" : "w-1.5 bg-[#C9D6EC]"}`} />)}
          </div>
          {nav("flex")}
        </div>
      </div>
    </div>
  );
}

/** Cards side by side on tablets and up; on phones a swipeable row with position dots. */
export function SwipeRow({ items, label, grid }: { items: React.ReactNode[]; label: string; grid: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const onScroll = () => {
    const el = ref.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    setAt(Math.min(items.length - 1, Math.round(el.scrollLeft / (first.offsetWidth + 12))));
  };
  return (
    <div>
      <div ref={ref} onScroll={onScroll} role="region" aria-label={label} tabIndex={0}
        className={`-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-2 pt-1 [scrollbar-width:none] focus-visible:outline-none [&::-webkit-scrollbar]:hidden sm:-mx-6 sm:scroll-px-6 sm:px-6 md:mx-0 md:grid md:overflow-visible md:px-0 md:pb-0 md:pt-0 ${grid}`}>
        {items.map((item, n) => (
          <div key={n} className="flex w-[86%] shrink-0 snap-start min-[480px]:w-[66%] md:w-auto [&>*]:w-full">{item}</div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-center gap-1.5 md:hidden" aria-hidden>
        {items.map((_, n) => <span key={n} className={`h-1.5 rounded-full transition-all duration-300 ${n === at ? "w-6 bg-[#2072F8]" : "w-1.5 bg-[#C9D6EC]"}`} />)}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Sourcing simulator: a tiny local parser, clearly not the real AI     */
/* ------------------------------------------------------------------ */

type Row = { label: string; value: string; kind: "confirmed" | "suggested" };
type Organised = { title: string; rows: Row[]; missing: string[]; questions: { q: string; options: string[] }[]; regulated: boolean; contact: boolean };

const CITIES: Record<string, string> = {
  hyderabad: "Telangana", secunderabad: "Telangana", warangal: "Telangana", bengaluru: "Karnataka", bangalore: "Karnataka", mysuru: "Karnataka",
  mumbai: "Maharashtra", pune: "Maharashtra", nashik: "Maharashtra", bhiwandi: "Maharashtra", nagpur: "Maharashtra", delhi: "Delhi", noida: "Uttar Pradesh",
  gurugram: "Haryana", chennai: "Tamil Nadu", coimbatore: "Tamil Nadu", kolkata: "West Bengal", ahmedabad: "Gujarat", surat: "Gujarat", rajkot: "Gujarat",
  jaipur: "Rajasthan", lucknow: "Uttar Pradesh", visakhapatnam: "Andhra Pradesh", vijayawada: "Andhra Pradesh", kochi: "Kerala", indore: "Madhya Pradesh", ludhiana: "Punjab",
};
const UNITS: Record<string, string> = { kg: "kg", kgs: "kg", pieces: "pieces", piece: "pieces", pcs: "pieces", nos: "pieces", units: "units", boxes: "boxes", tons: "tonnes", tonnes: "tonnes", litres: "litres", liters: "litres", metres: "metres", meters: "metres", sheets: "sheets", rolls: "rolls", bags: "bags" };
const SKIP = new Set(["ml", "mm", "cm", "day", "days", "week", "weeks", "inch", "in", "gsm", "micron", "ltr"]);

const CATEGORIES: { name: string; type: string; re: RegExp; missing: string[]; material?: string; regulated?: boolean }[] = [
  { name: "Machining (CNC / VMC)", type: "Outsourcing / job work", re: /\b(cnc|vmc|machin\w*|brackets?|tolerance|turning|milling)\b/i, missing: ["Drawing (PDF)", "Material grade", "Surface finish"] },
  { name: "Industrial Chemicals", type: "Raw material", re: /\b(chemicals?|solvents?|acids?|resins?|thinners?)\b/i, missing: ["Grade or purity", "Packing"], regulated: true },
  { name: "Food Packaging", type: "Raw material", re: /\b(containers?|takeaway|lids?|cups?)\b/i, missing: ["Material", "Colour"], material: "PP (polypropylene)" },
  { name: "Printing & Packaging", type: "Raw material", re: /\b(box|boxes|cartons?|pouch(es)?|packaging|bags?)\b/i, missing: ["Box size (L × W × H)", "Material", "Print colours"], material: "Corrugated board" },
  { name: "Food Ingredients", type: "Raw material", re: /\b(flour|maida|atta|sugar|butter|rice|oil|spices|dal)\b/i, missing: ["Grade or brand preference", "Packing size"] },
  { name: "Metals", type: "Raw material", re: /\b(steel|aluminium|aluminum|copper|brass|rods?|sheets?)\b/i, missing: ["Grade", "Form and dimensions"] },
  { name: "Textiles & Fabrics", type: "Raw material", re: /\b(fabric|cotton|polyester|yarn|cloth)\b/i, missing: ["Fabric weight (GSM)", "Width", "Colour"] },
];
const OPTIONS: Record<string, string[]> = {
  Material: ["PP", "PET", "Paper / board", "Not sure"], Colour: ["Transparent", "Black", "White", "Any"], "Print colours": ["1 colour", "2 colours", "Full colour"],
  "Delivery date": ["Within a week", "Within 2 weeks", "Flexible"], "Surface finish": ["As machined", "Anodised", "Powder coated"], "Packing size": ["25 kg bags", "50 kg bags", "Any"],
};

export function organise(text: string): Organised {
  const t = text.trim();
  const rows: Row[] = [];
  const found = new Set<string>();
  const cat = CATEGORIES.find((c) => c.re.test(t));
  rows.push({ label: "Category", value: cat ? `${cat.name} · ${cat.type}` : "Other (you pick the category)", kind: "suggested" });

  let qty: Row | null = null;
  for (const m of t.matchAll(/(±\s*)?(\d[\d,]*(?:\.\d+)?)\s*(k|lakh|lac)?\b\s*([a-z]+)?/gi)) {
    if (m[1]) continue;
    const word = (m[4] ?? "").toLowerCase();
    if (SKIP.has(word)) continue;
    const mult = m[3] ? (m[3].toLowerCase() === "k" ? 1000 : 100000) : 1;
    const n = Number(m[2].replace(/,/g, "")) * mult;
    if (!(n > 0)) continue;
    const unit = UNITS[word];
    qty = { label: "Quantity", value: `${n.toLocaleString("en-IN")} ${unit ?? ""}`.trim(), kind: "confirmed" };
    rows.push(qty);
    if (!unit) rows.push({ label: "Unit", value: "pieces", kind: "suggested" });
    break;
  }

  const spec = (re: RegExp, label: string, value: (m: RegExpMatchArray) => string) => {
    const m = t.match(re);
    if (m) { rows.push({ label, value: value(m), kind: "confirmed" }); found.add(label); }
  };
  spec(/(\d+)\s?ml\b/i, "Capacity", (m) => `${m[1]} ml`);
  spec(/leak[- ]?(proof|resistant)/i, "Leak-proof", () => "Yes");
  spec(/with\s+lids?/i, "Lid", () => "Required");
  spec(/\bprinted|custom print/i, "Printing", () => "Required");
  spec(/food[- ]?grade/i, "Food grade", () => "Yes");
  spec(/microwave/i, "Microwave safe", () => "Yes");
  spec(/±\s?(\d+(?:\.\d+)?)\s?mm/i, "Tolerance", (m) => `±${m[1]} mm`);
  spec(/\b(aluminium|aluminum|stainless steel|ss ?304|mild steel|copper|brass|kraft|polypropylene|pet)\b/i, "Material", (m) => m[1].replace(/^\w/, (c) => c.toUpperCase()));
  if (cat?.material && !found.has("Material")) rows.push({ label: "Material", value: cat.material, kind: "suggested" });

  const cityKey = Object.keys(CITIES).find((c) => new RegExp(`\\b${c}\\b`, "i").test(t));
  if (cityKey) rows.push({ label: "Delivery city", value: `${cityKey[0].toUpperCase()}${cityKey.slice(1)}, ${CITIES[cityKey]}`, kind: "confirmed" });
  const when = t.match(/\b(?:within|in)\s+(\d+)\s*(days?|weeks?)\b/i) ?? t.match(/\b(urgent|asap|this week|next week)\b/i);
  if (when) rows.push({ label: "Timeline", value: when[2] ? `Within ${when[1]} ${when[2]}` : when[1][0].toUpperCase() + when[1].slice(1), kind: "confirmed" });

  const missing = [
    ...(!qty ? ["Quantity"] : []), ...(!cityKey ? ["Delivery city"] : []), ...(!when ? ["Delivery date"] : []),
    ...(cat?.missing ?? ["Specifications"]).filter((m) => !found.has(m) && !(m === "Material" && cat?.material)),
  ];
  const questions = missing.filter((m) => OPTIONS[m]).slice(0, 3).map((m) => ({ q: `${m}?`, options: OPTIONS[m] }));
  const noun = t.match(/\b(containers?|boxes|brackets?|cups?|pouches|flour|sugar|fabric|sheets?|solvents?)\b/i)?.[0];
  return {
    title: noun ? `${noun[0].toUpperCase()}${noun.slice(1)}${found.has("Printing") ? ", printed" : ""}` : "Your requirement",
    rows, missing, questions, regulated: !!cat?.regulated,
    contact: /[\w.+-]+@[\w-]+\.\w+|\+?\d[\d\s-]{9,}\d|whatsapp/i.test(t),
  };
}

const PRESETS = [
  "Need 1,000 printed packaging boxes for my business in Hyderabad.",
  "Need 5000 leak-proof 500ml food containers with lids. Delivery in Hyderabad within 10 days.",
  "200 aluminium brackets, CNC machined, ±0.05 mm, Pune, in 3 weeks",
];

export function SourcingSimulator() {
  const [text, setText] = useState(PRESETS[0]);
  const [result, setResult] = useState<Organised | null>(null);
  const id = useId();
  return (
    <div className={card}>
      <div className="flex items-center gap-2"><Sparkles size={18} className="text-[#2072F8]" aria-hidden /><p className="font-display text-[17px] font-bold text-[#001038]">Try it: turn a sentence into a requirement</p></div>
      <label htmlFor={id} className="mt-3 block text-[13px] font-semibold text-[#0E2954]">Describe what you need</label>
      <textarea id={id} value={text} maxLength={300} rows={3} onChange={(e) => { setText(e.target.value); setResult(null); }}
        className="mt-1.5 w-full resize-none rounded-xl border border-[#C9D6EC] bg-white px-3.5 py-3 text-[16px] text-[#001038] focus:border-[#2072F8] focus:outline-none focus:ring-4 focus:ring-[#2072F8]/15" />
      <div className="mt-2 flex flex-wrap gap-1.5">
        {PRESETS.map((p, n) => (
          <button key={p} type="button" onClick={() => { setText(p); setResult(null); }} className="min-h-11 rounded-lg bg-[#EEF4FF] px-3 text-[13px] font-medium text-[#0E2954] hover:bg-[#E3ECFB] active:scale-[0.97]">Example {n + 1}</button>
        ))}
      </div>
      <button type="button" disabled={text.trim().length < 5} onClick={() => setResult(organise(text))}
        className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#2072F8] px-5 text-[15px] font-bold text-white hover:bg-[#1A5FD6] disabled:opacity-50">
        Organise my requirement <ArrowRight size={17} aria-hidden />
      </button>
      <div aria-live="polite">
        {result && (
          <div className="mt-5 rounded-xl border border-[#E3E9F4] p-3.5 sm:p-4">
            <p className="font-display text-[16px] font-bold text-[#001038]">{result.title}</p>
            <ul className="mt-2 divide-y divide-[#E3E9F4] text-[13.5px]">
              {result.rows.map((r) => (
                <li key={r.label} className="flex items-center justify-between gap-3 py-2"><span className="text-[#6B7A96]">{r.label}</span><span className="flex min-w-0 items-center gap-2 text-right font-medium text-[#001038]"><span className="break-words">{r.value}</span><Tag2 kind={r.kind} /></span></li>
              ))}
            </ul>
            {result.missing.length > 0 && (
              <p className="mt-3 text-[13px] text-[#4A5A78]"><span className="font-semibold text-[#001038]">Still missing:</span> {result.missing.join(", ")}</p>
            )}
            {result.questions.map((q) => (
              <p key={q.q} className="mt-2 rounded-lg bg-[#F3F7FF] px-3 py-2 text-[13px] text-[#4A5A78]"><span className="font-semibold text-[#001038]">{q.q}</span> <span className="text-[#2072F8]">{q.options.join(" · ")}</span></p>
            ))}
            {result.regulated && <p className="mt-2 rounded-lg bg-[#F3F7FF] px-3 py-2 text-[13px] text-[#4A5A78]">Regulated category: you acknowledge the terms, and only suppliers who confirm a licence are invited.</p>}
            {result.contact && <p className="mt-2 rounded-lg bg-red-50 px-3 py-2 text-[13px] font-medium text-red-700">This looks like contact details. ClearSource blocks them from what suppliers see.</p>}
            <p className="mt-3 text-[13px] text-[#4A5A78]"><span className="font-semibold text-emerald-700">Confirmed</span> values came from your words. <span className="font-semibold text-[#2072F8]">Suggested</span> ones must be confirmed or changed before you can publish.</p>
          </div>
        )}
      </div>
      <p className={note}>A simple illustration running in your browser. It isn&rsquo;t the ClearSource AI, and nothing is sent or published.</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Buying list: three comparison plans on one bakery list              */
/* ------------------------------------------------------------------ */

const LIST = ["100 kg flour", "50 kg sugar", "20 kg butter", "500 cake boxes", "500 takeaway containers"];
const PLANS = {
  best: { label: "Best price per product", note: "Lowest compliant price for each product. Uses 3 suppliers.", pick: ["S-6631", "S-2207", "S-2207", "S-5140", "S-5140"] },
  fewest: { label: "Fewest suppliers", note: "Covers every product with 2 suppliers, keeping one bundle discount.", pick: ["S-2207", "S-2207", "S-2207", "S-5140", "S-5140"] },
  one: { label: "One supplier", note: "S-6631 quoted only 3 of 5 products, so this plan is not fully covered.", pick: ["S-6631", "S-6631", null, "S-6631", null] },
} as const;

export function BuyingListDemo() {
  const [plan, setPlan] = useState<keyof typeof PLANS>("best");
  const p = PLANS[plan];
  return (
    <div className={card}>
      <p className="font-display text-[17px] font-bold text-[#001038]">Monday morning at the bakery</p>
      <p className="mt-1 text-[13.5px] text-[#4A5A78]">One list instead of five chats. Switch between plans to see the trade-offs.</p>
      <div className="mt-4 grid grid-cols-1 gap-1 rounded-xl bg-[#EEF4FF] p-1 min-[480px]:grid-cols-3" role="radiogroup" aria-label="Comparison plan">
        {(Object.keys(PLANS) as (keyof typeof PLANS)[]).map((k) => (
          <button key={k} type="button" role="radio" aria-checked={plan === k} onClick={() => setPlan(k)}
            className={`min-h-11 rounded-lg px-2 text-[13.5px] font-semibold transition ${plan === k ? "bg-[#0E2954] text-white shadow" : "text-[#0E2954] hover:bg-white"}`}>{PLANS[k].label}</button>
        ))}
      </div>
      <ul className="mt-4 divide-y divide-[#E3E9F4] rounded-xl border border-[#E3E9F4]">
        {LIST.map((item, n) => (
          <li key={item} className="flex items-center justify-between gap-3 px-3 py-2.5 text-[13.5px]">
            <span className="flex items-center gap-2 text-[#001038]"><Package size={15} className="shrink-0 text-[#2072F8]" aria-hidden />{item}</span>
            {p.pick[n] ? <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-0.5 text-[12px] font-bold text-emerald-700">{p.pick[n]}</span> : <span className="shrink-0 rounded-full bg-[#F1F4F9] px-2 py-0.5 text-[12px] font-bold text-[#4A5A78]">Not quoted</span>}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[13px] text-[#4A5A78]">{p.note} You can also split one product, like butter, between two suppliers.</p>
      <p className={note}>Example for illustration. Plans highlight facts; the choice is always yours.</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Identity protection: mutual consent, field by field                 */
/* ------------------------------------------------------------------ */

const BUYER_FIELDS = [["name", "Name", "Asha Rao"], ["phone", "Mobile", "+91 98765 43210"], ["email", "E-mail", "asha@example.in"], ["business", "Business name", "Asha's Kitchen"]] as const;
const SUPPLIER_FIELDS = [["business", "Business name", "Sample Packaging Co."], ["phone", "Mobile", "+91 90000 00000"], ["email", "E-mail", "sales@example.in"], ["name", "Contact person", "R. Kumar"]] as const;

function Party({ alias, sub, fields, picked, setPicked, stage, editable }: {
  alias: string; sub: string; fields: readonly (readonly [string, string, string])[]; picked: Set<string>; setPicked: (s: Set<string>) => void; stage: number; editable: boolean;
}) {
  const released = stage >= 2;
  return (
    <div className="min-w-0 rounded-xl bg-white/5 p-4 ring-1 ring-white/10">
      <p className="font-display text-[18px] font-extrabold text-white">{alias}</p>
      <p className="text-[12.5px] text-[#C7D5EE]">{sub}</p>
      <ul className="mt-2">
        {fields.map(([key, label, value]) => {
          const on = picked.has(key);
          const show = released && on;
          return (
            <li key={key}>
              <label className={`flex min-h-11 items-center gap-2.5 rounded-lg text-[13.5px] ${editable ? "cursor-pointer active:bg-white/5" : ""}`}>
              <input type="checkbox" aria-label={`Share ${label}`} checked={on} disabled={!editable}
                onChange={() => { const n = new Set(picked); if (on) n.delete(key); else n.add(key); setPicked(n); }}
                className="h-5 w-5 shrink-0 accent-[#2072F8] disabled:opacity-40" />
              <span className="w-24 shrink-0 text-[#C7D5EE] sm:w-28">{label}</span>
              <span className={`min-w-0 truncate font-medium ${show ? "text-emerald-300" : "text-[#8090AD]"}`}>
                {show ? value : released ? "Not shared" : <span className="inline-flex items-center gap-1"><Lock size={12} aria-hidden /> Hidden</span>}
              </span>
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function IdentityDemo() {
  const [stage, setStage] = useState(0);
  const [buyer, setBuyer] = useState<Set<string>>(new Set(["phone"]));
  const [supplier, setSupplier] = useState<Set<string>>(new Set(["business", "phone"]));
  const buyerOk = buyer.has("phone") || buyer.has("email");
  const steps = ["Before connecting", "Buyer requested", "Both approved"];
  return (
    <div className="rounded-2xl bg-gradient-to-br from-[#0E2954] to-[#001038] p-4 text-white ring-1 ring-white/10 min-[380px]:p-5 sm:p-6">
      <ol className="flex flex-wrap gap-2 text-[12px] font-bold">
        {steps.map((s, n) => (
          <li key={s} className={`rounded-full px-2.5 py-1 ${stage === n ? "bg-[#2072F8] text-white" : stage > n ? "bg-emerald-500/20 text-emerald-300" : "bg-white/10 text-[#C7D5EE]"}`}>{n + 1}. {s}</li>
        ))}
      </ol>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <Party alias="B-2041" sub="Buyer · Hyderabad, Telangana" fields={BUYER_FIELDS} picked={buyer} setPicked={setBuyer} stage={stage} editable={stage === 0} />
        <Party alias="S-1092" sub="Packaging manufacturer · Telangana" fields={SUPPLIER_FIELDS} picked={supplier} setPicked={setSupplier} stage={stage} editable={stage === 1} />
      </div>
      <div className="mt-4" aria-live="polite">
        {stage === 0 && (
          <>
            <p className="text-[13.5px] text-[#C7D5EE]">You&rsquo;re the buyer. Tick what you&rsquo;re willing to share, then request a connection. Nothing is shown yet.</p>
            {!buyerOk && <p className="mt-1 text-[13px] font-medium text-[#7FB0FF]">Pick at least a mobile number or e-mail so the supplier can reach you.</p>}
            <button type="button" disabled={!buyerOk} onClick={() => setStage(1)} className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-[#2072F8] px-4 text-[14px] font-bold text-white hover:bg-[#1A5FD6] disabled:opacity-50"><Send size={15} aria-hidden /> Request connection</button>
          </>
        )}
        {stage === 1 && (
          <>
            <p className="text-[13.5px] text-[#C7D5EE]">Now the supplier decides, separately. It ticks its own details. Your choices are locked and still hidden.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" disabled={supplier.size === 0} onClick={() => setStage(2)} className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-[#2072F8] px-4 text-[14px] font-bold text-white hover:bg-[#1A5FD6] disabled:opacity-50"><Unlock size={15} aria-hidden /> Supplier approves</button>
              <button type="button" onClick={() => setStage(0)} className="inline-flex min-h-11 items-center gap-1.5 rounded-xl px-4 text-[14px] font-semibold text-[#C7D5EE] ring-1 ring-white/20 hover:bg-white/10"><X size={15} aria-hidden /> Supplier declines</button>
            </div>
          </>
        )}
        {stage === 2 && (
          <>
            <p className="text-[13.5px] text-[#C7D5EE]"><span className="font-semibold text-emerald-300">Connected.</span> Each side sees only the ticked details, and a private chat opens. Unticked details stay private.</p>
            <button type="button" onClick={() => setStage(0)} className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-xl px-4 text-[14px] font-semibold text-white ring-1 ring-white/20 hover:bg-white/10"><RotateCcw size={15} aria-hidden /> Start again</button>
          </>
        )}
      </div>
      <p className="mt-3 text-[11.5px] text-[#8090AD]">Sample names and numbers for illustration only.</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Discover: sample posts for each post type                           */
/* ------------------------------------------------------------------ */

type Post = { type: string; icon: typeof Package; title: string; author: string; price?: string; facts: [string, string][]; body?: string; linked: boolean; likes: number };
const POSTS: Post[] = [
  { type: "Product", icon: Package, title: "Food-grade kraft cake boxes", author: "S-5140 · Hyderabad", price: "₹14–18 per piece · indicative", facts: [["MOQ", "500 pieces"], ["Stock", "In stock"], ["Sizes", "8, 10, 12 inch"], ["Customisation", "Logo printing"], ["Delivers to", "Hyderabad, Secunderabad"]], linked: true, likes: 12 },
  { type: "Service", icon: Wrench, title: "Custom offset printing", author: "S-2873 · Secunderabad", price: "Price on request", facts: [["Turnaround", "3–5 days"], ["Machines", "4-colour offset"], ["Coverage", "Telangana"]], linked: false, likes: 5 },
  { type: "Business update", icon: Megaphone, title: "We’ve opened a second warehouse", author: "S-6631 · Medchal", body: "More stock of paper and bagasse packaging, with faster dispatch across Hyderabad.", facts: [], linked: false, likes: 8 },
  { type: "Manufacturing / factory", icon: Factory, title: "Corrugated box manufacturing", author: "S-7720 · Rangareddy", facts: [["Process", "3-ply and 5-ply corrugation"], ["Monthly capacity", "2 lakh boxes"], ["MOQ", "1,000 boxes"], ["Customisation", "Sizes and printing"]], linked: false, likes: 21 },
  { type: "Wholesale offer", icon: Tag, title: "Paper cups 250 ml, bulk", author: "S-3318 · Hyderabad", price: "₹0.95 per cup · negotiable", facts: [["MOQ", "5,000 cups"], ["Pricing", "5,000+ · 20,000+ cups"], ["Stock", "In stock"], ["Valid until", "30 days from posting"]], linked: true, likes: 17 },
  { type: "Other", icon: CircleHelp, title: "Checklist: choosing food-grade packaging", author: "B-2041 · Food services · Telangana", body: "What we ask every packaging supplier before ordering. Shared by a buyer, under an anonymous code.", facts: [], linked: false, likes: 9 },
];

export function DiscoverDemo() {
  const [i, setI] = useState(0);
  const [liked, setLiked] = useState<Set<number>>(new Set());
  const [saved, setSaved] = useState<Set<number>>(new Set());
  const [panel, setPanel] = useState<"none" | "ask" | "enquire">("none");
  const p = POSTS[i];
  const Icon = p.icon;
  const toggle = (s: Set<number>, set: (n: Set<number>) => void) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); set(n); };
  return (
    <div>
      <div className={`${scrollRow} sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:[mask-image:none]`} role="tablist" aria-label="Post type">
        {POSTS.map((post, n) => (
          <button key={post.type} type="button" role="tab" aria-selected={i === n} onClick={() => { setI(n); setPanel("none"); }}
            className={`min-h-11 shrink-0 snap-start rounded-lg px-3 text-[13px] font-semibold transition active:scale-[0.97] ${i === n ? "bg-[#0E2954] text-white" : "bg-[#EEF4FF] text-[#0E2954] hover:bg-[#E3ECFB]"}`}>{post.type}</button>
        ))}
      </div>
      <article className="mt-4 overflow-hidden rounded-2xl border border-[#E3E9F4] bg-white shadow-sm" aria-label="Sample post">
        <div className="relative flex h-44 items-center justify-center bg-gradient-to-br from-[#0E2954] to-[#001038] sm:h-52">
          <Icon size={44} className="text-[#7FB0FF]" aria-hidden />
          <span className="absolute left-3 top-3 rounded-full bg-white/15 px-2.5 py-1 text-[11.5px] font-bold text-white">{p.type}</span>
          <span className="absolute bottom-3 left-3 text-[11.5px] text-[#C7D5EE]">Photo or video</span>
        </div>
        <div className="p-4">
          <p className="text-[12.5px] font-semibold text-[#6B7A96]">{p.author}</p>
          <p className="font-display mt-0.5 text-[18px] font-bold text-[#001038]">{p.title}</p>
          {p.price && <p className="mt-1 text-[14px] font-semibold text-[#2072F8]">{p.price}</p>}
          {p.body && <p className="mt-2 text-[13.5px] text-[#4A5A78]">{p.body}</p>}
          {p.facts.length > 0 && (
            <dl className="mt-3 grid grid-cols-1 gap-x-4 gap-y-1.5 text-[13px] min-[420px]:grid-cols-2">
              {p.facts.map(([k, v]) => <div key={k} className="flex gap-2"><dt className="text-[#6B7A96]">{k}:</dt><dd className="font-medium text-[#001038]">{v}</dd></div>)}
            </dl>
          )}
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#E3E9F4] pt-3">
            <button type="button" aria-pressed={liked.has(i)} onClick={() => toggle(liked, setLiked)} className={`inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 text-[13px] font-semibold ${liked.has(i) ? "bg-[#EEF4FF] text-[#2072F8]" : "text-[#4A5A78] hover:bg-[#F3F7FF]"}`}>
              <Heart size={15} className={liked.has(i) ? "fill-current" : ""} aria-hidden /> {p.likes + (liked.has(i) ? 1 : 0)}
            </button>
            <button type="button" aria-pressed={saved.has(i)} onClick={() => toggle(saved, setSaved)} className={`inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 text-[13px] font-semibold ${saved.has(i) ? "bg-[#EEF4FF] text-[#2072F8]" : "text-[#4A5A78] hover:bg-[#F3F7FF]"}`}>
              <Bookmark size={15} className={saved.has(i) ? "fill-current" : ""} aria-hidden /> {saved.has(i) ? "Saved" : "Save"}
            </button>
            <button type="button" aria-expanded={panel === "ask"} onClick={() => setPanel(panel === "ask" ? "none" : "ask")} className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 text-[13px] font-semibold text-[#4A5A78] hover:bg-[#F3F7FF]"><MessageSquare size={15} aria-hidden /> Ask</button>
            {p.author.startsWith("S-") && (
              <button type="button" aria-expanded={panel === "enquire"} onClick={() => setPanel(panel === "enquire" ? "none" : "enquire")} className="ml-auto inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-[#2072F8] px-3.5 text-[13px] font-bold text-white hover:bg-[#1A5FD6]">Enquire <ArrowRight size={14} aria-hidden /></button>
            )}
          </div>
          <div aria-live="polite">
            {panel === "ask" && (
              <div className="mt-3 rounded-xl bg-[#F3F7FF] p-3 text-[13px]">
                <p className="text-[#001038]"><span className="font-semibold">B-7310:</span> Can you deliver to Kukatpally?</p>
                <p className="mt-1 text-[#4A5A78]"><span className="font-semibold text-[#001038]">{p.author.split(" ")[0]}:</span> Yes, within 2 days.</p>
                <p className="mt-2 text-[12px] text-[#6B7A96]">Questions and answers are public. Phone numbers, e-mails and links are blocked.</p>
              </div>
            )}
            {panel === "enquire" && (
              <p className="mt-3 rounded-xl bg-[#F3F7FF] p-3 text-[13px] text-[#4A5A78]">
                {p.linked ? "This post is linked to a catalogue product, so enquiring starts a quotation request for it." : "Enquiring sends a connection request to the business. Details are shared only if you both approve."}
              </p>
            )}
          </div>
        </div>
      </article>
      <p className={note}>Sample posts for illustration. These are not real businesses or prices.</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Search: show what a query is understood as                          */
/* ------------------------------------------------------------------ */

export function SearchDemo() {
  const [i, setI] = useState(0);
  const [removed, setRemoved] = useState<Set<string>>(new Set());
  const ex = SEARCH_EXAMPLES[i];
  const chips = ex.chips.filter((c) => !removed.has(c));
  return (
    <div className={`${card} min-w-0`}>
      <div className="flex items-center gap-2 rounded-xl border border-[#C9D6EC] px-3.5 py-3">
        <Search size={18} className="shrink-0 text-[#2072F8]" aria-hidden />
        <span className="min-w-0 truncate text-[15px] text-[#001038]">{ex.q}</span>
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {SEARCH_EXAMPLES.map((e, n) => (
          <button key={e.q} type="button" aria-pressed={i === n} onClick={() => { setI(n); setRemoved(new Set()); }}
            className={`min-h-11 max-w-full rounded-lg px-3 text-left text-[13px] font-medium transition active:scale-[0.97] ${i === n ? "bg-[#0E2954] text-white" : "bg-[#EEF4FF] text-[#0E2954] hover:bg-[#E3ECFB]"}`}>{e.q}</button>
        ))}
      </div>
      <p className="mt-4 text-[12px] font-bold uppercase tracking-wider text-[#2072F8]">What search understood</p>
      <ul className="mt-2 flex flex-wrap gap-1.5" aria-live="polite">
        {chips.map((c) => (
          <li key={c}>
            <button type="button" onClick={() => setRemoved(new Set(removed).add(c))} aria-label={`Remove filter ${c}`}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#2072F8]/30 bg-[#EEF4FF] px-3 text-[13px] font-medium text-[#0E2954] hover:border-[#2072F8]">
              {c.startsWith("City") ? <MapPin size={13} aria-hidden /> : c.startsWith("Credential") ? <BadgeCheck size={13} aria-hidden /> : null}{c}<X size={13} className="text-[#6B7A96]" aria-hidden />
            </button>
          </li>
        ))}
        {chips.length === 0 && <li className="text-[13px] text-[#4A5A78]">No filters left: search uses your exact words.</li>}
      </ul>
      <p className="mt-3 text-[13px] text-[#4A5A78]">Every filter search infers is shown as a chip you can remove. If the filters leave no results, search reruns on your exact words and tells you.</p>
      <p className={note}>Example of how queries are read. Not a live search.</p>
    </div>
  );
}

