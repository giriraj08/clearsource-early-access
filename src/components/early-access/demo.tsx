"use client";

import { useEffect, useRef, useState } from "react";
import { BadgeCheck, FileText, Minus, Plus, Trophy } from "lucide-react";

// Illustrative example only (clearly labelled on the page): how one requirement
// turns into comparable quotes.
const QUOTES = [
  { alias: "S-4821", place: "Pune", unit: 9.4, freight: 2500, days: 6, verified: false },
  { alias: "S-1307", place: "Bhiwandi", unit: 8.7, freight: 4200, days: 9, verified: true },
  { alias: "S-7765", place: "Nashik", unit: 9.1, freight: 1800, days: 5, verified: true },
];
const QTY = 5000;
const GST = 0.18;
const total = (q: (typeof QUOTES)[number]) => Math.round((q.unit * QTY + q.freight) * (1 + GST));
const best = QUOTES.reduce((a, b) => (total(b) < total(a) ? b : a));
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export function QuoteDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || timer) return;
      if (reduced) { setStage(4); return; }
      timer = setInterval(() => setStage((s) => (s >= 4 ? 4 : s + 1)), 900);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); if (timer) clearInterval(timer); };
  }, []);

  return (
    <div ref={ref} className="rounded-2xl border border-[#E3E9F4] bg-white p-4 shadow-sm sm:p-6">
      <div className="flex items-start gap-3 rounded-xl bg-[#EEF4FF] p-3.5">
        <FileText size={20} className="mt-0.5 shrink-0 text-[#2072F8]" aria-hidden />
        <div className="min-w-0 text-[13.5px]">
          <p className="font-semibold text-[#001038]">Your requirement, posted once</p>
          <p className="text-[#4A5A78]">Kraft cake boxes, 10×10×5 in · {QTY.toLocaleString("en-IN")} units · Deliver to Pune · Buyer B-2290 (anonymous)</p>
        </div>
      </div>
      <div className="mt-4 overflow-hidden rounded-xl border border-[#E3E9F4]">
        <div className="grid grid-cols-[1.3fr_1fr_1fr] gap-2 bg-[#0E2954] px-3 py-2 text-[11.5px] font-semibold uppercase tracking-wide text-[#C7D5EE] sm:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <span>Supplier</span><span className="text-right">Unit price</span><span className="hidden text-right sm:block">Delivery</span><span className="text-right">Total incl. GST</span>
        </div>
        {QUOTES.map((q, i) => {
          const shown = stage > i;
          const win = stage >= 4 && q === best;
          return (
            <div key={q.alias}
              className={`grid grid-cols-[1.3fr_1fr_1fr] items-center gap-2 border-t border-[#E3E9F4] px-3 py-3 text-[13.5px] transition-all duration-500 sm:grid-cols-[1.4fr_1fr_1fr_1fr] ${shown ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"} ${win ? "bg-emerald-50" : "bg-white"}`}>
              <span className="min-w-0">
                <span className="flex items-center gap-1 font-semibold text-[#001038]">{q.alias}{q.verified && <BadgeCheck size={14} className="text-emerald-600" aria-label="Verified" />}</span>
                <span className="block truncate text-[12px] text-[#6B7A96]">{q.place}</span>
              </span>
              <span className="tabular text-right">₹{q.unit.toFixed(2)}</span>
              <span className="tabular hidden text-right sm:block">{q.days} days</span>
              <span className={`tabular text-right font-semibold ${win ? "text-emerald-700" : "text-[#001038]"}`}>{inr(total(q))}{win && <Trophy size={14} className="ml-1 inline text-emerald-600" aria-label="Lowest total" />}</span>
            </div>
          );
        })}
      </div>
      <p className={`mt-3 text-[13px] transition-opacity duration-500 ${stage >= 4 ? "opacity-100" : "opacity-0"}`}>
        <span className="font-semibold text-emerald-700">The lowest unit price isn&rsquo;t always the lowest total.</span>{" "}
        <span className="text-[#4A5A78]">ClearSource adds freight and tax for you, so you compare what you&rsquo;ll actually pay.</span>
      </p>
      <p className="mt-2 text-[11.5px] text-[#6B7A96]">Example for illustration. Suppliers and prices are not real.</p>
    </div>
  );
}

const field = "h-12 w-full border border-[#C9D6EC] bg-white px-3.5 text-[16px] tabular focus:border-[#2072F8] focus:outline-none focus:ring-2 focus:ring-[#2072F8]/15";
const clamp = (v: string, max: number) => Math.max(0, Math.min(max, Math.round(Number(v) || 0)));

/** Same calculation as before: the visitor picks both inputs; nothing is promised. */
export function SavingsCalculator() {
  const [spend, setSpend] = useState(500000);
  const [pct, setPct] = useState(3);
  const yearly = Math.round(spend * 12 * (pct / 100));
  return (
    <div className="rounded-2xl border border-[#E3E9F4] bg-white p-4 shadow-sm sm:p-6">
      <p className="font-display text-[17px] font-bold text-[#001038]">What would a better price be worth to you?</p>
      <p className="mt-1 text-[13px] text-[#4A5A78]">Enter what you buy in a month, then pick a percentage to test. You choose the number; we don&rsquo;t.</p>
      <label className="mt-4 block text-[13px] font-semibold text-[#001038]">Your monthly purchases
        <div className="mt-1.5 flex">
          <span className="inline-flex h-12 items-center rounded-l-xl border border-r-0 border-[#C9D6EC] bg-[#EEF4FF] px-3 text-[16px] text-[#4A5A78]">₹</span>
          <input type="number" min={0} step={10000} inputMode="numeric" value={spend}
            onChange={(e) => setSpend(Math.max(0, Math.min(1e10, Number(e.target.value) || 0)))}
            className={`${field} rounded-r-xl`} />
        </div>
      </label>
      <label className="mt-4 block text-[13px] font-semibold text-[#001038]">
        <span className="flex justify-between"><span>Price improvement to test</span><span className="tabular">{pct}%</span></span>
        <input type="range" min={1} max={10} value={pct} onChange={(e) => setPct(Number(e.target.value))} className="mt-1 h-9 w-full cursor-pointer accent-[#2072F8]" />
      </label>
      <div className="mt-5 rounded-xl bg-gradient-to-br from-[#0E2954] to-[#001038] p-4 text-white">
        <p className="text-[12.5px] text-[#C7D5EE]">{pct}% of {inr(spend)} a month, over a year</p>
        <p className="font-display tabular mt-0.5 text-[30px] font-extrabold text-[#7FB0FF]">{inr(yearly)}</p>
      </div>
      <p className="mt-2 text-[11.5px] text-[#6B7A96]">Your own estimate, not a promise. ClearSource doesn&rsquo;t guarantee lower prices; results depend on your category and the quotes you receive.</p>
    </div>
  );
}

function Stepper({ label, value, set, max, step }: { label: string; value: number; set: (n: number) => void; max: number; step: number }) {
  const btn = "inline-flex h-12 w-12 items-center justify-center text-[#0E2954] transition active:bg-[#EEF4FF] disabled:opacity-30";
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="min-w-0 text-[13.5px] font-semibold leading-snug text-[#001038]">{label}</span>
      <div className="flex shrink-0 items-center overflow-hidden rounded-xl border border-[#C9D6EC] bg-white focus-within:border-[#2072F8] focus-within:ring-2 focus-within:ring-[#2072F8]/15">
        <button type="button" aria-label={`Decrease: ${label}`} disabled={value <= 0} onClick={() => set(Math.max(0, value - step))} className={btn}><Minus size={16} aria-hidden /></button>
        <input aria-label={label} type="number" min={0} max={max} inputMode="numeric" value={value} onChange={(e) => set(clamp(e.target.value, max))}
          className="tabular h-12 w-14 border-x border-[#E3E9F4] bg-white text-center text-[16px] font-semibold text-[#001038] focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none" />
        <button type="button" aria-label={`Increase: ${label}`} disabled={value >= max} onClick={() => set(Math.min(max, value + step))} className={btn}><Plus size={16} aria-hidden /></button>
      </div>
    </div>
  );
}

/** Estimates the time the visitor's current process takes. Not a claim about time saved. */
export function TimeCalculator() {
  const [suppliers, setSuppliers] = useState(5);
  const [minutes, setMinutes] = useState(15);
  const [purchases, setPurchases] = useState(8);
  const monthly = (suppliers * minutes * purchases) / 60;
  const fmt = (h: number) => (h < 10 ? h.toFixed(1) : Math.round(h).toLocaleString("en-IN"));
  const inputs: [string, number, (n: number) => void, number, number][] = [
    ["Suppliers contacted per purchase", suppliers, setSuppliers, 50, 1],
    ["Minutes per supplier (calls, chats, follow-ups)", minutes, setMinutes, 240, 5],
    ["Purchases per month", purchases, setPurchases, 500, 1],
  ];
  return (
    <div className="rounded-2xl border border-[#E3E9F4] bg-white p-4 shadow-sm sm:p-6">
      <p className="font-display text-[17px] font-bold text-[#001038]">How long does buying take you today?</p>
      <p className="mt-1 text-[13px] text-[#4A5A78]">Count only the time spent asking for and chasing quotes.</p>
      <div className="mt-4 space-y-3">
        {inputs.map(([label, v, set, max, step]) => <Stepper key={label} label={label} value={v} set={set} max={max} step={step} />)}
      </div>
      <div className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-[#0E2954]">
        {[["Hours a month", monthly], ["Hours a year", monthly * 12]].map(([label, h]) => (
          <div key={label as string} className="bg-gradient-to-br from-[#0E2954] to-[#001038] p-4 text-white">
            <p className="text-[12.5px] text-[#C7D5EE]">{label}</p>
            <p className="font-display tabular text-[26px] font-extrabold text-[#7FB0FF]">{fmt(h as number)}</p>
          </div>
        ))}
      </div>
      <p className="mt-2 text-[11.5px] text-[#6B7A96]">An estimate of your current process, from your own numbers. It isn&rsquo;t a measure of time ClearSource will save.</p>
    </div>
  );
}

// Quote challenge: the lower unit price costs more once GST and freight are added.
const CQ = 1000;
type ChallengeQuote = { key: "A" | "B"; alias: string; unit: number; gst: string; gstRate: number; freight: number; freightLabel: string; days: number; moq: number; validity: number };
const CHALLENGE: ChallengeQuote[] = [
  { key: "A", alias: "S-1092", unit: 100, gst: "Included", gstRate: 0, freight: 0, freightLabel: "Included", days: 3, moq: 500, validity: 7 },
  { key: "B", alias: "S-3318", unit: 92, gst: "18% extra", gstRate: 0.18, freight: 3000, freightLabel: "₹3,000 extra", days: 7, moq: 1000, validity: 3 },
];
const goods = (q: ChallengeQuote) => q.unit * CQ;
const tax = (q: ChallengeQuote) => Math.round(goods(q) * q.gstRate);
const complete = (q: ChallengeQuote) => goods(q) + tax(q) + q.freight;
const CHEAPER = CHALLENGE.reduce((a, b) => (complete(b) < complete(a) ? b : a));
const GAP = Math.abs(complete(CHALLENGE[0]) - complete(CHALLENGE[1]));
const ROWS: [string, (q: ChallengeQuote) => string][] = [
  ["Unit price", (q) => `₹${q.unit}`],
  ["GST", (q) => q.gst],
  ["Freight", (q) => q.freightLabel],
  ["Delivery", (q) => `${q.days} days`],
  ["MOQ", (q) => q.moq.toLocaleString("en-IN")],
  ["Valid for", (q) => `${q.validity} days`],
];

export function QuoteChallenge() {
  const [pick, setPick] = useState<"A" | "B" | null>(null);
  return (
    <div className="rounded-2xl border border-[#E3E9F4] bg-white p-4 shadow-sm sm:p-6">
      <div className="flex items-start gap-3 rounded-xl bg-[#EEF4FF] p-3.5">
        <FileText size={20} className="mt-0.5 shrink-0 text-[#2072F8]" aria-hidden />
        <p className="min-w-0 text-[13.5px] text-[#4A5A78]"><span className="font-semibold text-[#001038]">1,000 printed cake boxes</span> · Deliver to Hyderabad. Two suppliers replied. <span className="font-semibold text-[#001038]">Which quotation would you choose?</span></p>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-3">
        {CHALLENGE.map((q) => {
          const chosen = pick === q.key;
          const best = !!pick && q === CHEAPER;
          return (
            <div key={q.key} className={`min-w-0 rounded-xl border p-3 transition sm:p-4 ${best ? "border-emerald-500 bg-emerald-50" : chosen ? "border-[#2072F8] ring-1 ring-[#2072F8]" : "border-[#E3E9F4]"}`}>
              <p className="text-[12px] font-bold uppercase tracking-wider text-[#2072F8]">Quote {q.key}</p>
              <p className="text-[13px] font-semibold text-[#001038]">{q.alias}</p>
              <dl className="mt-3 space-y-1.5 text-[12.5px] sm:text-[13px]">
                {ROWS.map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-2"><dt className="text-[#6B7A96]">{label}</dt><dd className="tabular text-right font-medium text-[#001038]">{value(q)}</dd></div>
                ))}
              </dl>
              {pick && (
                <div className="mt-3 space-y-0.5 border-t border-[#E3E9F4] pt-3 text-[12.5px]">
                  <div className="flex justify-between gap-2 text-[#6B7A96]"><span>Goods</span><span className="tabular">{inr(goods(q))}</span></div>
                  <div className="flex justify-between gap-2 text-[#6B7A96]"><span>GST</span><span className="tabular">{q.gstRate ? inr(tax(q)) : "in price"}</span></div>
                  <div className="flex justify-between gap-2 text-[#6B7A96]"><span>Freight</span><span className="tabular">{q.freight ? inr(q.freight) : "in price"}</span></div>
                  <div className={`flex justify-between gap-2 pt-1 text-[13.5px] font-bold ${best ? "text-emerald-700" : "text-[#001038]"}`}><span>Total</span><span className="tabular">{inr(complete(q))}</span></div>
                </div>
              )}
              <button type="button" onClick={() => setPick(q.key)} aria-pressed={chosen}
                className={`mt-3 inline-flex min-h-12 w-full items-center justify-center rounded-xl text-[14px] font-bold transition active:scale-[0.98] ${chosen ? "bg-[#0E2954] text-white" : "border-2 border-[#0E2954] text-[#0E2954] hover:bg-[#0E2954] hover:text-white"}`}>
                {chosen ? "Your choice" : `Choose ${q.key}`}
              </button>
            </div>
          );
        })}
      </div>
      <div aria-live="polite">
        {pick && (
          <div className="mt-4 rounded-xl bg-[#F3F7FF] p-3.5 text-[13.5px] leading-relaxed text-[#4A5A78]">
            <p className="font-semibold text-[#001038]">{pick === CHEAPER.key ? "Good call. " : "Look again. "}Quote {CHEAPER.key} costs {inr(GAP)} less in total, even though Quote B has the lower unit price.</p>
            <p className="mt-1">Quote B adds 18% GST and freight, delivers four days later, needs at least 1,000 pieces and expires in 3 days. ClearSource shows all of this in one view, so you decide on the complete offer.</p>
            <button type="button" onClick={() => setPick(null)} className="mt-1 min-h-11 text-[13.5px] font-semibold text-[#2072F8] underline underline-offset-2">Try again</button>
          </div>
        )}
      </div>
      <p className="mt-2 text-[11.5px] text-[#6B7A96]">Example for illustration. Suppliers and prices are not real.</p>
    </div>
  );
}

