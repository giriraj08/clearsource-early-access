"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowRight, BadgeCheck, Building2, Check, ChevronDown, ClipboardList, Compass, Eye, FileText, FolderLock, Handshake, Inbox, Lock,
  Menu, MessageSquare, Radar, Scale, ShieldCheck, Sparkles, Star, Store, Target, Users, X, ChevronRight,
} from "lucide-react";
import {
  BUYER_TABS, DIRECTORY, FAQ_GROUPS, FOUNDING_STEPS, HERO_POINTS, PAINS, PERSONA, PERSONAS, PROMISES, QUOTE_FEATURES, REPUTATION_RULES,
  REPUTATION_STEPS, SCENARIOS, SEARCH_FEATURES, SUPPLIER_BLOCKS, TRUST, VENDOR_POINTS, type BuyerTabKey, type Persona,
} from "@/lib/early-access/content";
import { cta, LeadForm, type LeadStage } from "./lead-form";
import { QuoteChallenge, SavingsCalculator, TimeCalculator } from "./demo";
import { BuyingListDemo, DiscoverDemo, HowItWorks, IdentityDemo, revealTab, scrollRow, SearchDemo, SourcingSimulator, SwipeRow } from "./interactive";

// Palette taken from the logo:
//   #001038 wordmark navy: authority and trust (headings, dark sections)
//   #0E2954 mark navy: stability (secondary surfaces, selected states)
//   #2072F8 mark blue: clarity and action (the one call-to-action colour)
//   emerald: only for "verified" and success, so green always means "safe"
const TRUST_ICONS = [Lock, Target, Star, Scale];
const SUPPLIER_ICONS = [Inbox, FileText, Building2, Eye, BadgeCheck];
const BUYER_ICONS: Record<BuyerTabKey, typeof Lock> = { rfq: Sparkles, lists: ClipboardList, raw: Store, outsourcing: Target, docs: FolderLock };
const SEARCH_ICONS = [ClipboardList, Users, Compass, Radar];
// Side padding never smaller than the iPhone landscape safe areas (notch / Dynamic Island).
const wrap = "mx-auto w-full max-w-6xl pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:pl-[max(1.5rem,env(safe-area-inset-left))] sm:pr-[max(1.5rem,env(safe-area-inset-right))]";
const H2 = "font-display text-[26px] font-extrabold leading-tight tracking-tight text-[#001038] [text-wrap:balance] min-[380px]:text-[28px] sm:text-[36px]";
const H2_DARK = "font-display text-[26px] font-extrabold leading-tight tracking-tight [text-wrap:balance] min-[380px]:text-[28px] sm:text-[38px]";
const LEAD = "mx-auto mt-2 max-w-2xl text-[15.5px] leading-relaxed text-[#4A5A78]";
const EYEBROW = "text-[12px] font-bold uppercase tracking-wider text-[#2072F8]";
const CARD = "rounded-2xl border border-[#E3E9F4] bg-white p-5 shadow-sm sm:p-6";
const SECTION = "scroll-mt-[calc(4.5rem+env(safe-area-inset-top))] py-12 sm:py-20";
const outline = "inline-flex min-h-12 items-center justify-center gap-1.5 rounded-xl border-2 border-[#0E2954] px-5 text-[15px] font-bold text-[#0E2954] transition hover:bg-[#0E2954] hover:text-white active:scale-[0.98]";

const NAV = [["#how", "How it works"], ["#buyers", "Buyers"], ["#suppliers", "Suppliers"], ["#vendors", "Vendors"], ["#privacy", "Privacy"], ["#faq", "FAQ"]] as const;

export function BrandLogo({ className = "h-7 w-auto sm:h-8" }: { className?: string }) {
  return <Image src="/brand/clearsource-logo.webp" alt="ClearSource" width={892} height={160} priority className={className} />;
}

function PersonaTabs({ persona, setPersona, dark = false }: { persona: Persona; setPersona: (p: Persona) => void; dark?: boolean }) {
  return (
    <div className={`grid w-full grid-cols-3 gap-1 rounded-xl p-1 sm:inline-grid sm:w-auto ${dark ? "bg-white/10 ring-1 ring-white/10" : "bg-[#E3ECFB]"}`} role="tablist" aria-label="Choose your business type">
      {PERSONAS.map((k) => (
        <button key={k} type="button" role="tab" aria-selected={persona === k} onClick={() => setPersona(k)}
          className={`min-h-11 rounded-lg px-2 text-[14px] font-semibold transition sm:px-5 ${persona === k ? (dark ? "bg-white text-[#001038] shadow" : "bg-[#0E2954] text-white shadow") : (dark ? "text-[#C7D5EE] hover:bg-white/10" : "text-[#0E2954] hover:bg-white")}`}>
          <span className="sm:hidden">{PERSONA[k].tab}s</span><span className="hidden sm:inline">For {PERSONA[k].tab.toLowerCase()}s</span>
        </button>
      ))}
    </div>
  );
}

function Heading({ eyebrow, title, lead, center = true }: { eyebrow?: string; title: React.ReactNode; lead?: React.ReactNode; center?: boolean }) {
  return (
    <div className={center ? "text-center" : undefined}>
      {eyebrow && <p className={EYEBROW}>{eyebrow}</p>}
      <h2 className={`${H2} ${eyebrow ? "mt-2" : ""}`}>{title}</h2>
      {lead && <p className={center ? LEAD : "mt-2 max-w-2xl text-[15.5px] leading-relaxed text-[#4A5A78]"}>{lead}</p>}
    </div>
  );
}

function Ticks({ items, className = "" }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={`space-y-2 ${className}`}>
      {items.map((t) => <li key={t} className="flex items-start gap-2.5 text-[14px] text-[#001038]"><Check size={17} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden />{t}</li>)}
    </ul>
  );
}

export function Landing({ contactEmail, year }: { contactEmail: string | null; year: number }) {
  const [persona, setPersona] = useState<Persona>("buyer");
  const [stage, setStage] = useState<LeadStage>("form");
  const [formsHidden, setFormsHidden] = useState(false);
  const [typing, setTyping] = useState(false);
  const [buyerTab, setBuyerTab] = useState<BuyerTabKey>("rfq");
  const [faqGroup, setFaqGroup] = useState(FAQ_GROUPS[0].key);
  const [menuOpen, setMenuOpen] = useState(false);
  const [allPains, setAllPains] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const menuPanel = useRef<HTMLDivElement>(null);
  const heroForm = useRef<HTMLDivElement>(null);
  const finalForm = useRef<HTMLDivElement>(null);
  const p = PERSONA[persona];
  const pain = PAINS[persona];
  const tab = BUYER_TABS.find((t) => t.key === buyerTab)!;
  const TabIcon = BUYER_ICONS[buyerTab];
  const faq = FAQ_GROUPS.find((g) => g.key === faqGroup)!;

  // Mobile sticky button: shown only while neither form is on screen.
  useEffect(() => {
    const seen = new Map<Element, boolean>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => seen.set(e.target, e.isIntersecting));
      setFormsHidden(![...seen.values()].some(Boolean) && window.scrollY > 300);
    });
    [heroForm.current, finalForm.current].forEach((el) => { if (el) { seen.set(el, false); io.observe(el); } });
    return () => io.disconnect();
  }, []);

  // Hide the sticky button while the keyboard is open, so it never covers a field.
  useEffect(() => {
    const isField = (t: EventTarget | null) => t instanceof HTMLElement && t.matches("input, select, textarea");
    const on = (e: FocusEvent) => { if (isField(e.target)) setTyping(true); };
    const off = (e: FocusEvent) => { if (isField(e.target)) setTyping(false); };
    document.addEventListener("focusin", on);
    document.addEventListener("focusout", off);
    return () => { document.removeEventListener("focusin", on); document.removeEventListener("focusout", off); };
  }, []);

  // Smooth scrolling for in-page links, unless the visitor prefers reduced motion.
  useEffect(() => {
    const html = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const before = html.style.scrollBehavior;
    html.style.scrollBehavior = "smooth";
    return () => { html.style.scrollBehavior = before; };
  }, []);

  // Phone menu: lock the page behind it, close on Escape, and move focus in and back out.
  useEffect(() => {
    if (!menuOpen) return;
    const html = document.documentElement;
    const before = html.style.overflow;
    html.style.overflow = "hidden";
    const button = menuButton.current;
    // The panel becomes focusable only once it is visible, which can take a frame or two
    // on slower phones, so retry briefly until focus lands inside it.
    let tries = 0;
    let focusTimer = 0;
    const focusFirst = () => {
      const target = menuPanel.current?.querySelector<HTMLElement>("a, button");
      target?.focus({ preventScroll: true });
      if (target && document.activeElement !== target && tries++ < 12) focusTimer = window.setTimeout(focusFirst, 50);
    };
    focusTimer = window.setTimeout(focusFirst, 30);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    const onResize = () => { if (window.matchMedia("(min-width: 1280px)").matches) setMenuOpen(false); };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.clearTimeout(focusTimer);
      html.style.overflow = before;
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      button?.focus({ preventScroll: true });
    };
  }, [menuOpen]);

  const goTo = (href: string) => {
    setMenuOpen(false);
    // Wait for the menu to release the scroll lock before moving.
    window.setTimeout(() => document.querySelector(href)?.scrollIntoView({ block: "start" }), 20);
  };

  const join = (k?: Persona) => {
    if (k) setPersona(k);
    heroForm.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => heroForm.current?.querySelector<HTMLInputElement>("input[name=full_name]")?.focus({ preventScroll: true }), 550);
  };
  const joinButton = (k: Persona, label: string) => (
    <button type="button" onClick={() => join(k)} className={outline}>{label} <ArrowRight size={16} aria-hidden /></button>
  );

  return (
    <>
      {/* 1. Sticky header: white, so the logo shows exactly as designed; it extends behind the status bar / Dynamic Island. */}
      <header className="sticky top-0 z-40 border-b border-[#E3E9F4] bg-white/95 pt-[env(safe-area-inset-top)] backdrop-blur supports-[backdrop-filter]:bg-white/85">
        <div className={`${wrap} flex h-14 items-center gap-2 min-[360px]:gap-3 sm:h-16`}>
          <BrandLogo className="h-[22px] w-auto min-[360px]:h-7 sm:h-8" />
          <span className="hidden border-l border-[#E3E9F4] pl-3 text-[13px] font-medium text-[#4A5A78] lg:inline xl:hidden">Privacy-first B2B sourcing for India</span>
          <nav aria-label="On this page" className="hidden items-center gap-1 border-l border-[#E3E9F4] pl-3 xl:flex">
            {NAV.map(([href, label]) => <a key={href} href={href} className="rounded-lg px-2.5 py-2 text-[13.5px] font-medium text-[#4A5A78] hover:bg-[#F3F7FF] hover:text-[#001038]">{label}</a>)}
          </nav>
          <button type="button" onClick={() => join()} className="ml-auto inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-xl bg-[#2072F8] px-3.5 text-[14px] font-bold text-white transition hover:bg-[#1A5FD6] active:scale-[0.97] max-[339px]:hidden sm:min-h-10">
            <span className="min-[400px]:hidden">Join free</span><span className="hidden min-[400px]:inline">Get early access</span> <ArrowRight size={15} aria-hidden />
          </button>
          <button ref={menuButton} type="button" onClick={() => setMenuOpen(true)} aria-label="Open page menu" aria-expanded={menuOpen} aria-controls="page-menu"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[#0E2954] transition hover:bg-[#F3F7FF] active:scale-95 max-[339px]:ml-auto min-[360px]:-mr-1.5 xl:hidden">
            <Menu size={22} aria-hidden />
          </button>
        </div>
      </header>

      {/* Phone / tablet menu: slides down from the top, clear of the notch and Dynamic Island. */}
      <div id="page-menu" inert={!menuOpen} className={`fixed inset-0 z-50 xl:hidden ${menuOpen ? "" : "pointer-events-none"}`} role="dialog" aria-modal="true" aria-label="Page sections">
        <button type="button" tabIndex={-1} aria-hidden onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 h-full w-full bg-[#001038]/50 backdrop-blur-[2px] transition-opacity duration-300 ${menuOpen ? "opacity-100" : "opacity-0"}`} />
        <div ref={menuPanel} className={`absolute inset-x-0 top-0 max-h-dvh overflow-y-auto overscroll-contain rounded-b-[28px] bg-white pt-[env(safe-area-inset-top)] transition-[transform,visibility,box-shadow] duration-300 ease-out motion-reduce:transition-none ${menuOpen ? "visible translate-y-0 shadow-[0_24px_60px_-20px_rgba(0,16,56,0.5)]" : "invisible -translate-y-full"}`}>
          <div className={`${wrap} flex h-14 items-center sm:h-16`}>
            <BrandLogo className="h-[22px] w-auto min-[360px]:h-7 sm:h-8" />
            <button type="button" onClick={() => setMenuOpen(false)} aria-label="Close menu" className="-mr-1.5 ml-auto inline-flex h-11 w-11 items-center justify-center rounded-xl text-[#0E2954] hover:bg-[#F3F7FF] active:scale-95"><X size={22} aria-hidden /></button>
          </div>
          <nav aria-label="On this page" className={`${wrap} pb-[calc(1.25rem+env(safe-area-inset-bottom))]`}>
            <ul className="divide-y divide-[#E3E9F4] border-y border-[#E3E9F4]">
              {NAV.map(([href, label]) => (
                <li key={href}>
                  <a href={href} onClick={(e) => { e.preventDefault(); goTo(href); }} className="flex min-h-14 items-center justify-between text-[17px] font-semibold text-[#001038] active:bg-[#F3F7FF]">
                    {label}<ChevronRight size={18} className="text-[#8090AD]" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
            <button type="button" onClick={() => { setMenuOpen(false); window.setTimeout(() => join(), 20); }} className={`${cta} mt-5`}>Get free early access <ArrowRight size={18} aria-hidden /></button>
            <p className="mt-3 text-center text-[12.5px] text-[#6B7A96]">Free during early access · No lead fees</p>
          </nav>
        </div>
      </div>

      <main>
        {/* 2. Hero: what ClearSource is, in one line, with the form beside it */}
        <section className="relative overflow-hidden bg-[#001038] text-white">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_90%_5%,rgba(32,114,248,0.45),transparent),radial-gradient(45%_55%_at_0%_100%,rgba(14,41,84,0.9),transparent)]" />
          <div aria-hidden className="pointer-events-none absolute -right-24 top-10 hidden h-[420px] w-[420px] rotate-12 rounded-[64px] border border-white/5 bg-gradient-to-br from-[#2072F8]/20 to-transparent lg:block" />
          <div className={`${wrap} relative grid gap-8 pb-10 pt-8 sm:py-14 lg:grid-cols-[minmax(0,1fr)_440px] lg:gap-12 lg:py-20`}>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7FB0FF]/30 bg-[#2072F8]/20 px-3 py-1 text-[12.5px] font-semibold text-[#CFE0FF]">
                  <Sparkles size={13} aria-hidden /> Early access is open · Free
                </span>
                <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#7FB0FF]">Building a better way to source in India</span>
              </div>
              <h1 className="font-display mt-5 text-[30px] font-extrabold leading-[1.1] tracking-tight [text-wrap:balance] min-[380px]:text-[34px] sm:text-[46px] lg:text-[52px] [@media(max-height:500px)_and_(orientation:landscape)]:text-[36px]">
                One requirement. Relevant suppliers. <span className="bg-gradient-to-r from-[#7FB0FF] to-[#2072F8] bg-clip-text text-transparent">Quotes you can actually compare.</span>
              </h1>
              <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-[#C7D5EE] sm:text-[18px]">
                Raw materials, packaging, finished products or job work: ClearSource helps you reach suitable businesses, compare their offers properly and decide when to share your details.
              </p>
              <ul className="mt-6 space-y-3">
                {HERO_POINTS.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-[15px] text-white">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500"><Check size={13} strokeWidth={3} aria-hidden /></span>{b}
                  </li>
                ))}
              </ul>
              <div className="mt-7 rounded-2xl bg-white/5 p-3 ring-1 ring-white/10 sm:p-4">
                <PersonaTabs persona={persona} setPersona={setPersona} dark />
                <p className="font-display mt-3 text-[17px] font-bold text-white sm:text-[19px]">{p.message}</p>
                <p className="mt-1 text-[14.5px] leading-relaxed text-[#C7D5EE]">{p.sub}</p>
              </div>
              <div className="mt-6 flex flex-col gap-3 min-[420px]:flex-row">
                <button type="button" onClick={() => join()} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#2072F8] px-5 text-[16px] font-bold text-white shadow-[0_8px_20px_-6px_rgba(32,114,248,0.55)] hover:bg-[#1A5FD6]">Get early access <ArrowRight size={18} aria-hidden /></button>
                <a href="#how" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 text-[16px] font-bold text-white ring-1 ring-white/25 hover:bg-white/10">See how it works</a>
              </div>
            </div>
            <div ref={heroForm} id="join" className="h-fit scroll-mt-[calc(4.5rem+env(safe-area-inset-top))] rounded-2xl bg-white p-4 text-[#001038] shadow-[0_24px_60px_-20px_rgba(0,16,56,0.6)] ring-1 ring-black/5 min-[380px]:p-5 sm:p-6">
              {stage === "form" && (
                <div className="mb-4">
                  <p className="font-display text-[20px] font-bold text-[#001038]">Join ClearSource early access</p>
                  <p className="text-[13.5px] text-[#4A5A78]">Pick your role and leave five details. Under a minute, no fees.</p>
                </div>
              )}
              <LeadForm idPrefix="hero" persona={persona} setPersona={setPersona} stage={stage} setStage={setStage} />
            </div>
          </div>
        </section>

        {/* 3. Trust strip */}
        <section aria-label="How ClearSource works for you" className="border-b border-[#E3E9F4] bg-white">
          <ul className={`${wrap} grid grid-cols-1 gap-x-4 gap-y-5 py-6 min-[400px]:grid-cols-2 lg:grid-cols-4`}>
            {TRUST.map((t, i) => {
              const Icon = TRUST_ICONS[i];
              return (
                <li key={t.title} className="flex items-start gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#2072F8]"><Icon size={19} aria-hidden /></span>
                  <span className="min-w-0"><span className="block text-[14px] font-bold text-[#001038]">{t.title}</span><span className="block text-[12.5px] leading-snug text-[#4A5A78]">{t.body}</span></span>
                </li>
              );
            })}
          </ul>
        </section>

        {/* 4. Pain points, per persona */}
        <section className={`${wrap} ${SECTION}`}>
          <Heading title="You shouldn’t have to work this hard to buy something." lead="Business sourcing shouldn’t mean endless calls, repeated explanations and scattered quotations. Selling shouldn’t mean chasing vague enquiries either." />
          <div className="mt-5 text-center"><PersonaTabs persona={persona} setPersona={setPersona} /></div>
          <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-6">
            <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#0E2954] to-[#001038] p-5 text-white sm:p-7">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-wider text-[#7FB0FF]">{pain.label}</p>
                <p className="font-display mt-3 text-[22px] font-extrabold leading-snug sm:text-[26px]">&ldquo;{pain.quote}&rdquo;</p>
              </div>
              <p className="mt-6 text-[14px] text-[#C7D5EE]">{persona === "buyer" ? "“Send price.” “GST extra or included?” “Delivery included?” Sound familiar?" : persona === "supplier" ? "“Can you supply 5,000 pieces?” … and nothing else. Sound familiar?" : "“Do you do custom printing?” “What’s the MOQ?” Asked again and again."}</p>
            </div>
            <div>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {pain.items.map((t, n) => (
                  <li key={t} className={`${n >= 4 && !allPains ? "hidden sm:flex" : "flex"} items-start gap-2.5 rounded-xl border border-[#E3E9F4] bg-white px-3.5 py-3 text-[14px] text-[#4A5A78]`}><X size={17} className="mt-0.5 shrink-0 text-red-500" aria-hidden />{t}</li>
                ))}
              </ul>
              {!allPains && pain.items.length > 4 && (
                <button type="button" onClick={() => setAllPains(true)} className="mt-2.5 inline-flex min-h-12 w-full items-center justify-center gap-1.5 rounded-xl border border-[#C9D6EC] bg-white text-[14.5px] font-semibold text-[#0E2954] active:scale-[0.99] sm:hidden">
                  Show all {pain.items.length} <ChevronDown size={17} aria-hidden />
                </button>
              )}
            </div>
          </div>
        </section>

        {/* 5. Not another directory */}
        <section className="bg-white">
          <div className={`${wrap} ${SECTION}`}>
            <Heading title="Finding a name is easy. Finding the right business is what matters." lead="Most platforms stop at a list of names and a phone number. ClearSource is built around what comes after." />
            <div className="mt-8 overflow-hidden rounded-2xl border border-[#E3E9F4] bg-white shadow-sm">
              <div className="hidden grid-cols-2 bg-[#EEF4FF] text-[12.5px] font-bold uppercase tracking-wide md:grid">
                <span className="px-5 py-3 text-[#4A5A78]">The usual way</span><span className="border-l border-[#E3E9F4] px-5 py-3 text-[#2072F8]">With ClearSource</span>
              </div>
              <ul className="divide-y divide-[#E3E9F4]">
                {DIRECTORY.map((m) => (
                  <li key={m.old} className="grid md:grid-cols-2">
                    <p className="hidden items-start gap-2.5 px-4 py-4 text-[14.5px] text-[#4A5A78] sm:px-5 md:flex"><X size={18} className="mt-0.5 shrink-0 text-red-500" aria-label="Usual way" />{m.old}</p>
                    <p className="flex items-start gap-2.5 px-4 py-3.5 text-[14.5px] font-medium text-[#001038] sm:px-5 md:border-l md:border-[#E3E9F4] md:bg-[#F3F7FF] md:py-4"><Check size={18} className="mt-0.5 shrink-0 text-emerald-600" aria-label="With ClearSource" /><span>{m.now}<span className="mt-0.5 block text-[12.5px] font-normal text-[#6B7A96] md:hidden">Instead of: {m.old.charAt(0).toLowerCase() + m.old.slice(1)}</span></span></p>
                  </li>
                ))}
              </ul>
            </div>
            <p className="font-display mx-auto mt-6 max-w-2xl text-center text-[18px] font-bold text-[#001038] sm:text-[20px]">ClearSource is built around the complete sourcing journey, not just supplier discovery.</p>
          </div>
        </section>

        {/* 6. How it works */}
        <section id="how" className={`${wrap} ${SECTION}`}>
          <Heading eyebrow="How it works" title="From requirement to quotation. From quotation to connection." lead="Five steps, the same for one product or a full buying list. You decide when to connect and what to share." />
          <HowItWorks />
        </section>

        {/* 7. Buyers */}
        <section id="buyers" className={`bg-white ${SECTION}`}>
          <div className={wrap}>
            <Heading eyebrow="For buyers" title="Everything your business needs to source, in one clearer workflow." lead="From buying one product to organising a whole monthly purchase list, with the structure that phone calls and chats don’t give you." />
            <div role="tablist" aria-label="Buying features" className={`${scrollRow} mt-8 lg:mx-0 lg:justify-center lg:overflow-visible lg:px-0 lg:[mask-image:none]`}>
              {BUYER_TABS.map((t) => {
                const Icon = BUYER_ICONS[t.key];
                return (
                  <button key={t.key} id={`buyer-tab-${t.key}`} type="button" role="tab" aria-selected={buyerTab === t.key} aria-controls="buyer-panel" onClick={(e) => { setBuyerTab(t.key); revealTab(e.currentTarget); }}
                    className={`inline-flex min-h-12 shrink-0 snap-start items-center gap-2 rounded-xl border px-3.5 text-[14px] font-semibold transition active:scale-[0.98] lg:min-h-11 ${buyerTab === t.key ? "border-[#0E2954] bg-[#0E2954] text-white" : "border-[#E3E9F4] bg-white text-[#0E2954] hover:border-[#2072F8]"}`}>
                    <Icon size={16} aria-hidden /> {t.label}
                  </button>
                );
              })}
            </div>
            <div id="buyer-panel" role="tabpanel" aria-labelledby={`buyer-tab-${buyerTab}`} className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start">
              <div className="min-w-0 rounded-2xl border border-[#E3E9F4] p-5 sm:p-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0E2954] text-[#7FB0FF]"><TabIcon size={20} aria-hidden /></span>
                <h3 className="font-display mt-4 text-[21px] font-extrabold leading-tight text-[#001038] sm:text-[24px]">{tab.title}</h3>
                <p className="mt-3 rounded-xl bg-[#F3F7FF] p-3.5 text-[14px] italic leading-relaxed text-[#4A5A78]">{tab.problem}</p>
                <p className="mt-3 text-[14.5px] leading-relaxed text-[#4A5A78]">{tab.feature}</p>
                <Ticks items={tab.points} className="mt-4 sm:grid sm:grid-cols-2 sm:gap-x-4 sm:space-y-0 sm:gap-y-2" />
                <div className="mt-5 flex flex-wrap gap-2">
                  {tab.benefits.map((b) => <span key={b} className="rounded-full bg-emerald-50 px-3 py-1 text-[12.5px] font-semibold text-emerald-700">{b}</span>)}
                </div>
              </div>
              <div className="min-w-0">
                {buyerTab === "rfq" && <SourcingSimulator />}
                {buyerTab === "lists" && <BuyingListDemo />}
                {buyerTab === "raw" && (
                  <div className={CARD}>
                    <p className={EYEBROW}>Materials covered</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {["Metals", "Polymers & plastics", "Industrial chemicals", "Textiles & fabrics", "Construction materials", "Electronic components", "Food ingredients", "Packaging", "Industrial supplies & spares"].map((c) => <span key={c} className="rounded-lg bg-[#EEF4FF] px-2.5 py-1.5 text-[13px] font-medium text-[#0E2954]">{c}</span>)}
                    </div>
                    <p className="mt-5 text-[12px] font-bold uppercase tracking-wider text-[#2072F8]">What suppliers tell you</p>
                    <dl className="mt-2 divide-y divide-[#E3E9F4] text-[13.5px]">
                      {[["Offer", "Full, partial or alternative"], ["Stock", "In stock, quantity and when it was updated"], ["Price", "Firm, or subject to confirmation"], ["Basis", "Price basis and validity"], ["Total", "Landed cost with GST and freight"]].map(([k, v]) => (
                        <div key={k} className="flex justify-between gap-3 py-2"><dt className="text-[#6B7A96]">{k}</dt><dd className="text-right font-medium text-[#001038]">{v}</dd></div>
                      ))}
                    </dl>
                    <p className="mt-3 text-[13px] text-[#4A5A78]">Only offers that cover the full quantity, are complete and still valid can be marked &ldquo;lowest compliant landed cost&rdquo;.</p>
                  </div>
                )}
                {buyerTab === "outsourcing" && (
                  <div className={CARD}>
                    <p className={EYEBROW}>Job work you can post</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {["CNC / VMC machining", "Fabrication", "Contract & OEM manufacturing", "Plastic processing", "Textile job work", "Printing & packaging", "Food processing", "Electronics assembly", "Surface treatment", "Assembly & inspection"].map((c) => <span key={c} className="rounded-lg bg-[#EEF4FF] px-2.5 py-1.5 text-[13px] font-medium text-[#0E2954]">{c}</span>)}
                    </div>
                    <p className="mt-5 text-[12px] font-bold uppercase tracking-wider text-[#2072F8]">After you connect</p>
                    <ol className="mt-2 space-y-2 text-[13.5px] text-[#001038]">
                      {["First-article sample requested", "Sample dispatched and approved", "Production milestones recorded and acknowledged"].map((s, n) => (
                        <li key={s} className="flex items-center gap-2.5"><span className="font-display inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2072F8] text-[12px] font-extrabold text-white">{n + 1}</span>{s}</li>
                      ))}
                    </ol>
                    <p className="mt-3 text-[13px] text-[#4A5A78]">Labour-only quotes are never ranked against quotes that include material.</p>
                  </div>
                )}
                {buyerTab === "docs" && (
                  <div className={CARD}>
                    <p className={EYEBROW}>Three levels of access</p>
                    <ul className="mt-3 space-y-2.5">
                      {[["Invited suppliers", "Summary files any invited supplier can open."], ["Confidential", "Only suppliers you grant, after they accept the terms."], ["Restricted", "Only a grant for that specific file."]].map(([t, b]) => (
                        <li key={t} className="flex gap-3 rounded-xl border border-[#E3E9F4] p-3"><FolderLock size={18} className="mt-0.5 shrink-0 text-[#2072F8]" aria-hidden /><span><span className="block text-[14px] font-bold text-[#001038]">{t}</span><span className="block text-[13px] text-[#4A5A78]">{b}</span></span></li>
                      ))}
                    </ul>
                    <p className="mt-3 text-[13px] text-[#4A5A78]">Accepted: PDF, CSV and Excel. CAD formats aren&rsquo;t supported yet. No control can stop copying once someone has legitimately opened a file, so share restricted drawings only with suppliers you trust.</p>
                  </div>
                )}
              </div>
            </div>
            <div className="mt-8 text-center">{joinButton("buyer", "Join as a buyer")}</div>
          </div>
        </section>

        {/* 8. Quotation comparison */}
        <section id="compare" className={`${wrap} ${SECTION}`}>
          <Heading title="Don’t just compare prices. Compare the complete offer." lead="The lowest unit price isn’t always the lowest complete cost. GST, freight, MOQ, delivery time and validity all change what you actually pay." />
          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-start">
            <QuoteChallenge />
            <div className={CARD}>
              <p className="font-display text-[17px] font-bold text-[#001038]">Every quote, in the same structure</p>
              <Ticks items={QUOTE_FEATURES} className="mt-4" />
              <p className="mt-5 rounded-xl bg-[#F3F7FF] p-3.5 text-[13.5px] leading-relaxed text-[#4A5A78]">
                <span className="font-semibold text-[#001038]">&ldquo;Best overall fit&rdquo; appears only when one fully priced, fully compliant quote is both the cheapest and the fastest.</span> Otherwise ClearSource explains the trade-off. Nothing is awarded automatically.
              </p>
            </div>
          </div>
        </section>

        {/* 9. Suppliers */}
        <section id="suppliers" className={`bg-white ${SECTION}`}>
          <div className={wrap}>
            <Heading eyebrow="For suppliers and manufacturers" title="Your business deserves better opportunities and better visibility." lead="Manufacturers, wholesalers, distributors and service providers can show what they really do and respond to requirements that match what they supply." />
            <div className="mt-8">
            <SwipeRow label="Supplier features" grid="md:grid-cols-2 md:gap-4 lg:grid-cols-3" items={[
              ...SUPPLIER_BLOCKS.map((b, i) => {
                const Icon = SUPPLIER_ICONS[i];
                return (
                  <div key={b.title} className="flex flex-col rounded-2xl border border-[#E3E9F4] bg-white p-5 sm:p-6">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E2954] text-[#7FB0FF]"><Icon size={19} aria-hidden /></span>
                    <p className="mt-4 text-[16px] font-bold text-[#001038]">{b.title}</p>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#4A5A78]">{b.body}</p>
                    <Ticks items={b.points} className="mt-4" />
                  </div>
                );
              }),
              <div key="example" className="flex flex-col rounded-2xl bg-gradient-to-br from-[#0E2954] to-[#001038] p-5 text-white sm:p-6">
                <p className="text-[12px] font-bold uppercase tracking-wider text-[#7FB0FF]">A matched opportunity</p>
                <p className="font-display mt-2 text-[17px] font-bold">Leak-proof food containers with lids</p>
                <p className="mt-1 text-[13px] text-[#C7D5EE]">Food Packaging · 5,000 pieces · 500 ml · Hyderabad · quotes due in 3 days</p>
                <p className="mt-3 text-[12px] font-bold uppercase tracking-wider text-[#7FB0FF]">Why you matched</p>
                <Ticks items={["You supply food containers", "You deliver to Hyderabad", "Your lead time fits"]} className="mt-2 [&_li]:text-white" />
                <p className="mt-3 text-[13px] text-[#C7D5EE]">Buyer: <span className="font-semibold text-white">B-2041</span>, anonymous until you both agree.</p>
                <p className="mt-auto pt-4 text-[11.5px] text-[#8090AD]">Example for illustration.</p>
              </div>,
            ]} />
            </div>
            <div className="mt-8 text-center">{joinButton("supplier", "Join as a supplier")}</div>
          </div>
        </section>

        {/* 10. Vendors and traders */}
        <section id="vendors" className={`${wrap} ${SECTION}`}>
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-12">
            <div>
              <Heading center={false} eyebrow="For vendors and traders" title="Your products deserve more than a static business listing." lead="Traders, wholesalers and distributors of finished goods can show their full range, their terms and their offers, and receive enquiries without publishing a phone number." />
              <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {VENDOR_POINTS.map((t) => <li key={t} className="flex items-start gap-2.5 text-[14px] text-[#001038]"><Check size={17} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden />{t}</li>)}
              </ul>
              <p className="mt-5 text-[13px] text-[#4A5A78]">Vendors use a business (supplier) account, so the same account can also buy.</p>
              <div className="mt-6">{joinButton("vendor", "Join as a vendor")}</div>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-[#0E2954] to-[#001038] p-5 text-white min-[380px]:p-6 sm:p-8">
              <Store size={26} className="text-[#7FB0FF]" aria-hidden />
              <p className="font-display mt-4 text-[20px] font-bold">A packaging wholesaler, before and after</p>
              <p className="mt-3 text-[14.5px] leading-relaxed text-[#C7D5EE]">It carries cake boxes, paper cups, pouches and takeaway containers, but buyers only ever saw one generic listing.</p>
              <p className="mt-3 text-[14.5px] leading-relaxed text-white">On ClearSource it shows each product with specifications, MOQ, stock and indicative prices, posts a 30-day wholesale offer on paper cups, and shares updates with businesses that follow it. Buyers find the products, ask questions and enquire.</p>
              <p className="mt-4 text-[11.5px] text-[#8090AD]">An example scenario, not a real business.</p>
            </div>
          </div>
        </section>

        {/* 11. Discover */}
        <section id="discover" className={`bg-white ${SECTION}`}>
          <div className={`${wrap} grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12`}>
            <div>
              <Heading center={false} eyebrow="Discover" title="Discover businesses. Explore products. Find new opportunities." lead="A vertical, scrolling feed of business posts: products, services, factory videos, wholesale offers and updates. Open, scroll, find something useful, enquire." />
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  ["Six kinds of post", "Product, service, business update, manufacturing / factory, wholesale offer, and other."],
                  ["Photos and short videos", "With specifications, MOQ, stock, customisation and delivery coverage."],
                  ["Like, save and ask", "Save posts for later, ask a public question, and get the business’s answer."],
                  ["Enquire the usual way", "A quotation request for a linked product, or a business connection request."],
                  ["Three views", "All posts, your saved posts, and your own posts."],
                  ["Honest prices", "Shown as indicative, negotiable or “price on request”. Never a quotation."],
                ].map(([t, b]) => (
                  <div key={t} className="rounded-xl border border-[#E3E9F4] p-4"><p className="text-[14.5px] font-bold text-[#001038]">{t}</p><p className="mt-1 text-[13px] leading-relaxed text-[#4A5A78]">{b}</p></div>
                ))}
              </div>
              <p className="mt-4 text-[13px] text-[#4A5A78]">Contact details, links and QR codes are blocked in posts, and anyone can report a post for review.</p>
            </div>
            <div className="min-w-0"><DiscoverDemo /></div>
          </div>
        </section>

        {/* 12. Search, collections and Radar */}
        <section id="search" className={`${wrap} ${SECTION}`}>
          <Heading title="Find businesses based on what you actually need." lead="Search by product, service, capability, credential or location, in everyday words. Then keep track of the businesses worth coming back to." />
          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-start">
            <SearchDemo />
            <div className="grid gap-3 sm:grid-cols-2">
              {SEARCH_FEATURES.map((f, i) => {
                const Icon = SEARCH_ICONS[i];
                return (
                  <div key={f.title} className="rounded-2xl border border-[#E3E9F4] bg-white p-4 sm:p-5">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#2072F8]"><Icon size={17} aria-hidden /></span>
                    <p className="mt-3 text-[15px] font-bold text-[#001038]">{f.title}</p>
                    <p className="mt-1 text-[13px] leading-relaxed text-[#4A5A78]">{f.body}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 13. Privacy-first connections */}
        <section id="privacy" className={`relative overflow-hidden bg-[#001038] text-white ${SECTION}`}>
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_50%_at_0%_0%,rgba(32,114,248,0.3),transparent)]" />
          <div className={`${wrap} relative grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12`}>
            <div className="min-w-0">
              <p className="text-[12px] font-bold uppercase tracking-wider text-[#7FB0FF]">Privacy</p>
              <h2 className={`${H2_DARK} mt-2`}>Your contact details are yours. <span className="text-[#7FB0FF]">You decide when to share them.</span></h2>
              <div className="mt-6 space-y-4">
                {[
                  ["Before you connect", "Buyers appear as a B- code and suppliers as an S- code (or a public business name, if the supplier opts in). Phone numbers, e-mails and exact addresses stay hidden. Questions go through masked messages that block contact details."],
                  ["When you connect", "One side requests a connection and ticks exactly which details to share. The other side approves separately and ticks its own."],
                  ["After both approve", "Only the ticked details are shown, a private chat opens, and the consent is recorded. A connection from a business profile can be closed later, though anything already seen can’t be made unseen."],
                ].map(([t, b], n) => (
                  <div key={t} className="flex gap-3">
                    <span className="font-display inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2072F8] text-[14px] font-extrabold">{n + 1}</span>
                    <span><span className="block text-[15.5px] font-bold">{t}</span><span className="mt-0.5 block text-[14px] leading-relaxed text-[#C7D5EE]">{b}</span></span>
                  </div>
                ))}
              </div>
            </div>
            <div className="min-w-0"><IdentityDemo /></div>
          </div>
        </section>

        {/* 14. Confirmed trades and reputation */}
        <section id="reputation" className={`bg-white ${SECTION}`}>
          <div className={wrap}>
            <Heading title="Real trades. Genuine reviews. Better business decisions." lead="Anyone can leave a review on most sites. On ClearSource, only businesses that actually traded, and both confirmed it, can review each other." />
            <ol className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {REPUTATION_STEPS.map(([t, b], n) => (
                <li key={t} className="rounded-2xl border border-[#E3E9F4] p-4">
                  <span className="font-display inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#EEF4FF] text-[13px] font-extrabold text-[#2072F8]">{n + 1}</span>
                  <p className="mt-2 text-[14.5px] font-bold text-[#001038]">{t}</p>
                  <p className="mt-0.5 text-[13px] leading-relaxed text-[#4A5A78]">{b}</p>
                </li>
              ))}
              <li className="rounded-2xl bg-gradient-to-br from-[#0E2954] to-[#001038] p-4 text-white">
                <Handshake size={22} className="text-[#7FB0FF]" aria-hidden />
                <p className="mt-2 text-[14.5px] font-bold">Buyer reputation stays private</p>
                <p className="mt-0.5 text-[13px] leading-relaxed text-[#C7D5EE]">Suppliers see only an anonymous summary. It&rsquo;s never public or searchable.</p>
              </li>
            </ol>
            <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {REPUTATION_RULES.map(([n, t]) => (
                <div key={n} className="rounded-2xl bg-[#F3F7FF] p-4"><p className="font-display text-[18px] font-extrabold text-[#001038] sm:text-[20px]">{n}</p><p className="mt-0.5 text-[13px] text-[#4A5A78]">{t}</p></div>
              ))}
            </div>
          </div>
        </section>

        {/* 15. Real-life scenarios */}
        <section id="scenarios" className={`${wrap} ${SECTION}`}>
          <Heading title="See yourself here." lead="Everyday situations, and how each one works on ClearSource today. Example businesses, real workflows." />
          <div className="mt-8">
          <SwipeRow label="Example scenarios" grid="md:grid-cols-2 md:gap-4 lg:grid-cols-3" items={[
            ...SCENARIOS.map((s) => (
              <article key={s.who} className="flex flex-col rounded-2xl border border-[#E3E9F4] bg-white p-5 shadow-sm">
                <p className={EYEBROW}>{s.who}</p>
                <p className="font-display mt-2 text-[17px] font-bold leading-snug text-[#001038]">{s.problem}</p>
                <p className="mt-3 text-[13.5px] text-[#4A5A78]"><span className="font-semibold text-[#001038]">Needs: </span>{s.need}</p>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#4A5A78]"><span className="font-semibold text-[#001038]">How: </span>{s.how}</p>
                <p className="mt-3 flex items-start gap-2 rounded-xl bg-emerald-50 px-3 py-2 text-[13.5px] font-medium text-emerald-800"><Check size={16} className="mt-0.5 shrink-0" aria-hidden />{s.result}</p>
                <div className="mt-auto flex flex-wrap gap-1.5 pt-4">{s.tags.map((t) => <span key={t} className="rounded-md bg-[#EEF4FF] px-2 py-1 text-[11.5px] font-semibold text-[#0E2954]">{t}</span>)}</div>
              </article>
            )),
            <article key="yours" className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#0E2954] to-[#001038] p-5 text-white">
              <div>
                <MessageSquare size={24} className="text-[#7FB0FF]" aria-hidden />
                <p className="font-display mt-3 text-[18px] font-bold">Your business could be the next example</p>
                <p className="mt-2 text-[13.5px] text-[#C7D5EE]">We&rsquo;ll share stories from founding businesses here once they&rsquo;re real and they&rsquo;ve agreed.</p>
              </div>
              <button type="button" onClick={() => join()} className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#2072F8] px-5 text-[15px] font-bold text-white hover:bg-[#1A5FD6] active:scale-[0.98]">Get early access <ArrowRight size={16} aria-hidden /></button>
            </article>,
          ]} />
          </div>
        </section>

        {/* 16. Calculators */}
        <section className={`bg-white ${SECTION}`}>
          <div className={wrap}>
            <Heading title="How many conversations does it take to buy one item?" lead="Put your own numbers in. Both calculators estimate your current process. Neither is a promise." />
            <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
              <TimeCalculator />
              <SavingsCalculator />
            </div>
          </div>
        </section>

        {/* 17. Founding businesses and promises (honest: no invented reviews or numbers) */}
        <section className={`${wrap} ${SECTION} grid gap-8 lg:grid-cols-2 lg:gap-12`}>
          <div>
            <p className={EYEBROW}>Founding businesses</p>
            <h2 className={`${H2} mt-2`}>Be one of the first businesses helping shape a better way to source.</h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-[#4A5A78]">
              ClearSource is new, and the network is just starting. Early members try the product first and tell us what works. Buyers shape the buying workflows, suppliers shape profiles and opportunities, and vendors shape how businesses are discovered. Your feedback goes straight to the people building it.
            </p>
            <ol className="mt-6 space-y-4">
              {FOUNDING_STEPS.map(([t, b], i) => (
                <li key={t} className="flex gap-3">
                  <span className="font-display inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2072F8] text-[14px] font-extrabold text-white">{i + 1}</span>
                  <span><span className="block text-[15px] font-bold text-[#001038]">{t}</span><span className="block text-[13.5px] text-[#4A5A78]">{b}</span></span>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-[13px] text-[#4A5A78]">We&rsquo;re opening access in batches, so suppliers and buyers may not be available in every city or category yet.</p>
          </div>
          <div className="h-fit rounded-2xl bg-gradient-to-br from-[#0E2954] to-[#001038] p-5 text-white min-[380px]:p-6 sm:p-8">
            <p className="font-display text-[20px] font-bold">Our promises to you</p>
            <ul className="mt-5 space-y-4">
              {[["We never sell your data", "Your details are used only to set up and run your ClearSource account."], ...PROMISES].map(([t, b]) => (
                <li key={t} className="flex gap-3">
                  <ShieldCheck size={20} className="mt-0.5 shrink-0 text-emerald-400" aria-hidden />
                  <span><span className="block text-[15px] font-semibold">{t}</span><span className="block text-[13.5px] text-[#C7D5EE]">{b}</span></span>
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-white/10 pt-4 text-[13px] leading-relaxed text-[#C7D5EE]">
              <span className="font-semibold text-white">Clear about what we don&rsquo;t do.</span> We don&rsquo;t handle payments, escrow or delivery, and we don&rsquo;t guarantee supplier performance, the lowest price or that a trade completes. We help you find, compare and check partners.
            </p>
          </div>
        </section>

        {/* 18. Final push: FAQ and form */}
        <section id="faq" className="relative scroll-mt-[calc(4.5rem+env(safe-area-inset-top))] overflow-hidden bg-[#001038] py-12 text-white sm:py-20">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_50%_at_100%_100%,rgba(32,114,248,0.35),transparent)]" />
          <div className={`${wrap} relative grid gap-10 lg:grid-cols-[minmax(0,1fr)_440px] lg:gap-12`}>
            <div className="min-w-0">
              <h2 className={H2_DARK}>Every business deserves a clearer way to <span className="text-[#7FB0FF]">source and grow.</span></h2>
              <p className="mt-3 max-w-xl text-[16px] text-[#C7D5EE]">Whether you buy for your business, supply products or services, or sell wholesale, join the ClearSource early-access network. It&rsquo;s free, and we&rsquo;ll help you get set up.</p>
              <p className="mt-8 text-[12px] font-bold uppercase tracking-wider text-[#7FB0FF]">Questions, answered</p>
              <div className="mt-3 flex flex-wrap gap-1.5" role="tablist" aria-label="Question topics">
                {FAQ_GROUPS.map((g) => (
                  <button key={g.key} type="button" role="tab" aria-selected={faqGroup === g.key} onClick={() => setFaqGroup(g.key)}
                    className={`min-h-11 rounded-lg px-3 text-[13.5px] font-semibold transition active:scale-[0.97] ${faqGroup === g.key ? "bg-white text-[#001038]" : "bg-white/10 text-[#C7D5EE] hover:bg-white/15"}`}>
                    {g.label} <span className="tabular opacity-60">{g.items.length}</span>
                  </button>
                ))}
              </div>
              <div className="mt-4 divide-y divide-white/10 border-y border-white/10" role="tabpanel">
                {faq.items.map((f) => (
                  <details key={f.q} className="group">
                    <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-[15px] font-semibold [&::-webkit-details-marker]:hidden">
                      {f.q}<ChevronDown size={18} className="shrink-0 text-[#7FB0FF] transition group-open:rotate-180" aria-hidden />
                    </summary>
                    <p className="pb-4 text-[14px] leading-relaxed text-[#C7D5EE]">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
            <div ref={finalForm} className="h-fit rounded-2xl bg-white p-4 text-[#001038] shadow-2xl min-[380px]:p-5 sm:p-6 lg:sticky lg:top-24">
              {stage === "form" && <p className="font-display mb-4 text-[20px] font-bold text-[#001038]">Get free early access</p>}
              <LeadForm idPrefix="final" persona={persona} setPersona={setPersona} stage={stage} setStage={setStage} />
            </div>
          </div>
        </section>
      </main>

      {/* 19. Footer: standalone, no links into the app. Extra bottom space on phones for the sticky button and home indicator. */}
      <footer className="border-t border-[#E3E9F4] bg-white pb-[calc(6rem+env(safe-area-inset-bottom))] pt-8 text-[13px] text-[#4A5A78] lg:pb-[calc(2rem+env(safe-area-inset-bottom))]">
        <div className={`${wrap} flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between`}>
          <div className="space-y-2">
            <BrandLogo className="h-6 w-auto" />
            <p className="text-[12px]">© {year} ClearSource · Made in India</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 sm:gap-y-3">
            <a href="/early-access/privacy" className="inline-flex min-h-11 items-center font-medium text-[#0E2954] hover:underline sm:min-h-0">Privacy notice</a>
            {contactEmail && <a href={`mailto:${contactEmail}`} className="inline-flex min-h-11 items-center font-medium text-[#0E2954] hover:underline sm:min-h-0">{contactEmail}</a>}
            <span className="inline-flex items-center gap-1"><Lock size={12} aria-hidden /> Data protected under India&rsquo;s DPDP Act, 2023</span>
          </div>
        </div>
      </footer>

      {/* Mobile sticky button, clear of the home indicator / gesture bar. */}
      {stage === "form" && (
        <div inert={!(formsHidden && !typing && !menuOpen)} className={`fixed inset-x-0 bottom-0 z-40 border-t border-[#E3E9F4] bg-white/95 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] pt-3 backdrop-blur transition-transform duration-300 lg:hidden ${formsHidden && !typing && !menuOpen ? "translate-y-0" : "translate-y-full"}`}>
          <button type="button" onClick={() => join()} className={cta}>Get free early access <ArrowRight size={18} aria-hidden /></button>
        </div>
      )}
    </>
  );
}
