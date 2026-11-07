"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowRight, BadgeCheck, Building2, Check, ChevronDown, ChevronRight, ClipboardList, FolderLock, Inbox, Lock, Menu, ShieldCheck,
  Sparkles, Store, Target, X,
} from "lucide-react";
import {
  BUYER_USES, DIRECTORY, FAQ_GROUPS, FOUNDING_STEPS, HERO_POINTS, PAINS, PERSONA, PERSONAS, PROMISES, SUPPLIER_BLOCKS, type Persona,
} from "@/lib/early-access/content";
import { cta, LeadForm, type LeadStage } from "./lead-form";
import { QuoteChallenge } from "./demo";
import { HowItWorks, IdentityDemo, SwipeRow } from "./interactive";

// Palette taken from the logo:
//   #001038 wordmark navy: authority and trust (headings, dark sections)
//   #0E2954 mark navy: stability (secondary surfaces, selected states)
//   #2072F8 mark blue: clarity and action (the one call-to-action colour)
//   emerald: only for "verified" and success, so green always means "safe"
const SUPPLIER_ICONS = [Inbox, Building2, BadgeCheck];
const BUYER_ICONS = [Sparkles, ClipboardList, Store, Target, FolderLock];
// Side padding never smaller than the iPhone landscape safe areas (notch / Dynamic Island).
const wrap = "mx-auto w-full max-w-6xl pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:pl-[max(1.5rem,env(safe-area-inset-left))] sm:pr-[max(1.5rem,env(safe-area-inset-right))]";
const H2 = "font-display text-[26px] font-extrabold leading-tight tracking-tight text-[#001038] [text-wrap:balance] min-[380px]:text-[28px] sm:text-[36px]";
const H2_DARK = "font-display text-[26px] font-extrabold leading-tight tracking-tight [text-wrap:balance] min-[380px]:text-[28px] sm:text-[38px]";
const LEAD = "mx-auto mt-2 max-w-2xl text-[15.5px] leading-relaxed text-[#4A5A78]";
const EYEBROW = "text-[12px] font-bold uppercase tracking-wider text-[#2072F8]";
const CARD = "rounded-2xl border border-[#E3E9F4] bg-white p-5 shadow-sm sm:p-6";
const SECTION = "scroll-mt-[calc(4.5rem+env(safe-area-inset-top))] py-12 sm:py-20";
const outline = "inline-flex min-h-12 items-center justify-center gap-1.5 rounded-xl border-2 border-[#0E2954] px-5 text-[15px] font-bold text-[#0E2954] transition hover:bg-[#0E2954] hover:text-white active:scale-[0.98]";

const NAV = [["#how", "How it works"], ["#buyers", "Buyers"], ["#suppliers", "Suppliers"], ["#privacy", "Privacy"], ["#faq", "FAQ"]] as const;

export function BrandLogo({ className = "h-7 w-auto sm:h-8" }: { className?: string }) {
  return <Image src="/brand/clearsource-logo.webp" alt="ClearSource" width={892} height={160} priority className={className} />;
}

function PersonaTabs({ persona, setPersona }: { persona: Persona; setPersona: (p: Persona) => void }) {
  return (
    <div className="grid w-full grid-cols-3 gap-1 rounded-xl bg-[#E3ECFB] p-1 sm:inline-grid sm:w-auto" role="tablist" aria-label="Choose your business type">
      {PERSONAS.map((k) => (
        <button key={k} type="button" role="tab" aria-selected={persona === k} onClick={() => setPersona(k)}
          className={`min-h-11 rounded-lg px-2 text-[14px] font-semibold transition sm:px-5 ${persona === k ? "bg-[#0E2954] text-white shadow" : "text-[#0E2954] hover:bg-white"}`}>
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
  const [faqGroup, setFaqGroup] = useState(FAQ_GROUPS[0].key);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const menuPanel = useRef<HTMLDivElement>(null);
  const heroForm = useRef<HTMLDivElement>(null);
  const finalForm = useRef<HTMLDivElement>(null);
  const pain = PAINS[persona];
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
        {/* 2. Hero: what ClearSource is and why it's different, with the form beside it */}
        <section className="relative overflow-hidden bg-[#001038] text-white">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_90%_5%,rgba(32,114,248,0.45),transparent),radial-gradient(45%_55%_at_0%_100%,rgba(14,41,84,0.9),transparent)]" />
          <div aria-hidden className="pointer-events-none absolute -right-24 top-10 hidden h-[420px] w-[420px] rotate-12 rounded-[64px] border border-white/5 bg-gradient-to-br from-[#2072F8]/20 to-transparent lg:block" />
          <div className={`${wrap} relative grid gap-8 pb-10 pt-8 sm:py-14 lg:grid-cols-[minmax(0,1fr)_440px] lg:gap-12 lg:py-20`}>
            <div className="min-w-0 lg:self-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7FB0FF]/30 bg-[#2072F8]/20 px-3 py-1 text-[12.5px] font-semibold text-[#CFE0FF]">
                <Sparkles size={13} aria-hidden /> Early access is open · Free
              </span>
              <h1 className="font-display mt-5 text-[30px] font-extrabold leading-[1.1] tracking-tight [text-wrap:balance] min-[380px]:text-[34px] sm:text-[46px] lg:text-[52px] [@media(max-height:500px)_and_(orientation:landscape)]:text-[36px]">
                One requirement. Relevant suppliers. <span className="bg-gradient-to-r from-[#7FB0FF] to-[#2072F8] bg-clip-text text-transparent">Quotes you can actually compare.</span>
              </h1>
              <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-[#C7D5EE] sm:text-[18px]">
                Tell ClearSource what you need, in your own words. Suitable businesses send quotes in one clear format, and you choose who to talk to.
              </p>
              <ul className="mt-6 space-y-3">
                {HERO_POINTS.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-[15px] text-white">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500"><Check size={13} strokeWidth={3} aria-hidden /></span>{b}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row">
                <button type="button" onClick={() => join()} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#2072F8] px-5 text-[16px] font-bold text-white shadow-[0_8px_20px_-6px_rgba(32,114,248,0.55)] hover:bg-[#1A5FD6] lg:hidden">Get early access <ArrowRight size={18} aria-hidden /></button>
                <a href="#how" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 text-[16px] font-bold text-white ring-1 ring-white/25 hover:bg-white/10">See how it works</a>
              </div>
            </div>
            <div ref={heroForm} id="join" className="h-fit scroll-mt-[calc(4.5rem+env(safe-area-inset-top))] rounded-2xl bg-white p-4 text-[#001038] shadow-[0_24px_60px_-20px_rgba(0,16,56,0.6)] ring-1 ring-black/5 min-[380px]:p-5 sm:p-6">
              {stage === "form" && (
                <div className="mb-4">
                  <p className="font-display text-[20px] font-bold text-[#001038]">Join ClearSource early access</p>
                  <p className="text-[13.5px] text-[#4A5A78]">Under a minute. No fees.</p>
                </div>
              )}
              <LeadForm idPrefix="hero" persona={persona} setPersona={setPersona} stage={stage} setStage={setStage} />
            </div>
          </div>
        </section>

        {/* 3. The problem, per persona */}
        <section className={`${wrap} ${SECTION}`}>
          <Heading title="Sourcing still runs on calls and chasing." lead="Buyers repeat themselves to supplier after supplier. Suppliers chase enquiries that say only “send price”." />
          <div className="mt-5 text-center"><PersonaTabs persona={persona} setPersona={setPersona} /></div>
          <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-6">
            <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#0E2954] to-[#001038] p-5 text-white sm:p-7">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-wider text-[#7FB0FF]">{pain.label}</p>
                <p className="font-display mt-3 text-[22px] font-extrabold leading-snug sm:text-[26px]">&ldquo;{pain.quote}&rdquo;</p>
              </div>
              <p className="mt-6 text-[14px] text-[#C7D5EE]">{pain.aside}</p>
            </div>
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {pain.items.map((t) => (
                <li key={t} className="flex items-start gap-2.5 rounded-xl border border-[#E3E9F4] bg-white px-3.5 py-3 text-[14px] text-[#4A5A78]"><X size={17} className="mt-0.5 shrink-0 text-red-500" aria-hidden />{t}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4. How it works */}
        <section id="how" className={`bg-white ${SECTION}`}>
          <div className={wrap}>
            <Heading eyebrow="How it works" title="From requirement to quotation. From quotation to connection." lead="Five steps. You decide when to connect and what to share." />
            <HowItWorks />
          </div>
        </section>

        {/* 5. Why it's different */}
        <section className={`${wrap} ${SECTION}`}>
          <Heading title="Not another business directory." lead="Most platforms stop at a list of names and phone numbers. ClearSource is built around what comes after." />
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
        </section>

        {/* 6. Buyers: complete-cost comparison, plus what can be posted */}
        <section id="buyers" className={`bg-white ${SECTION}`}>
          <div className={wrap}>
            <Heading eyebrow="For buyers" title="Compare the complete offer, not just the price." lead="The lowest unit price isn’t always the lowest total. Every quote shows GST, freight, delivery time and validity in the same format." />
            <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-start">
              <QuoteChallenge />
              <div className={CARD}>
                <p className="font-display text-[17px] font-bold text-[#001038]">What you can post</p>
                <ul className="mt-4 space-y-3.5">
                  {BUYER_USES.map(([t, b], i) => {
                    const Icon = BUYER_ICONS[i];
                    return (
                      <li key={t} className="flex gap-3">
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#2072F8]"><Icon size={17} aria-hidden /></span>
                        <span><span className="block text-[14.5px] font-bold text-[#001038]">{t}</span><span className="block text-[13.5px] text-[#4A5A78]">{b}</span></span>
                      </li>
                    );
                  })}
                </ul>
                <p className="mt-5 rounded-xl bg-[#F3F7FF] p-3.5 text-[13.5px] text-[#4A5A78]"><span className="font-semibold text-[#001038]">Nothing is awarded automatically.</span> You choose the supplier.</p>
              </div>
            </div>
            <div className="mt-8 text-center">{joinButton("buyer", "Join as a buyer")}</div>
          </div>
        </section>

        {/* 7. Suppliers, manufacturers, vendors and traders (one business account) */}
        <section id="suppliers" className={`${wrap} ${SECTION}`}>
          <Heading eyebrow="For suppliers, vendors and traders" title="Clear requirements from buyers who need what you offer." lead="Show what your business really does, receive matched requirements and quote in a format buyers can compare." />
          <div className="mt-8">
            <SwipeRow label="Supplier features" grid="md:grid-cols-2 md:gap-4 lg:grid-cols-4" items={[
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
                <p className="mt-1 text-[13px] text-[#C7D5EE]">5,000 pieces · 500 ml · Hyderabad · quotes due in 3 days</p>
                <p className="mt-3 text-[12px] font-bold uppercase tracking-wider text-[#7FB0FF]">Why you matched</p>
                <Ticks items={["You supply food containers", "You deliver to Hyderabad", "Your lead time fits"]} className="mt-2 [&_li]:text-white" />
                <p className="mt-3 text-[13px] text-[#C7D5EE]">Buyer: <span className="font-semibold text-white">B-2041</span>, anonymous until you both agree.</p>
                <p className="mt-auto pt-4 text-[11.5px] text-[#8090AD]">Example for illustration.</p>
              </div>,
            ]} />
          </div>
          <div className="mt-8 flex flex-col justify-center gap-3 min-[420px]:flex-row">{joinButton("supplier", "Join as a supplier")}{joinButton("vendor", "Join as a vendor")}</div>
        </section>

        {/* 8. Privacy-first connections */}
        <section id="privacy" className={`relative overflow-hidden bg-[#001038] text-white ${SECTION}`}>
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_50%_at_0%_0%,rgba(32,114,248,0.3),transparent)]" />
          <div className={`${wrap} relative grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12`}>
            <div className="min-w-0">
              <p className="text-[12px] font-bold uppercase tracking-wider text-[#7FB0FF]">Privacy</p>
              <h2 className={`${H2_DARK} mt-2`}>Your contact details are yours. <span className="text-[#7FB0FF]">You decide when to share them.</span></h2>
              <div className="mt-6 space-y-4">
                {[
                  ["Before you connect", "Buyers appear as a B- code, suppliers as an S- code. Phone numbers, e-mails and addresses stay hidden."],
                  ["When you connect", "Each side ticks exactly which details to share, and approves separately."],
                  ["After both approve", "Only the ticked details are shown, a private chat opens, and the consent is recorded."],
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

        {/* 9. Why join now, and our promises (honest: no invented reviews or numbers) */}
        <section className={`${wrap} ${SECTION} grid gap-8 lg:grid-cols-2 lg:gap-12`}>
          <div>
            <p className={EYEBROW}>Founding businesses</p>
            <h2 className={`${H2} mt-2`}>Be one of the first businesses on ClearSource.</h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-[#4A5A78]">
              The network is just starting. Early members get free access, try ClearSource first, and tell the people building ClearSource what to improve.
            </p>
            <ol className="mt-6 space-y-4">
              {FOUNDING_STEPS.map(([t, b], i) => (
                <li key={t} className="flex gap-3">
                  <span className="font-display inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2072F8] text-[14px] font-extrabold text-white">{i + 1}</span>
                  <span><span className="block text-[15px] font-bold text-[#001038]">{t}</span><span className="block text-[13.5px] text-[#4A5A78]">{b}</span></span>
                </li>
              ))}
            </ol>
            <div className="mt-6">{joinButton(persona, "Get free early access")}</div>
          </div>
          <div className="h-fit rounded-2xl bg-gradient-to-br from-[#0E2954] to-[#001038] p-5 text-white min-[380px]:p-6 sm:p-8">
            <p className="font-display text-[20px] font-bold">Our promises to you</p>
            <ul className="mt-5 space-y-4">
              {PROMISES.map(([t, b]) => (
                <li key={t} className="flex gap-3">
                  <ShieldCheck size={20} className="mt-0.5 shrink-0 text-emerald-400" aria-hidden />
                  <span><span className="block text-[15px] font-semibold">{t}</span><span className="block text-[13.5px] text-[#C7D5EE]">{b}</span></span>
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-white/10 pt-4 text-[13px] leading-relaxed text-[#C7D5EE]">
              <span className="font-semibold text-white">What we don&rsquo;t do:</span> handle payments or delivery, or guarantee supplier performance or prices.
            </p>
          </div>
        </section>

        {/* 10. Final push: FAQ and form */}
        <section id="faq" className="relative scroll-mt-[calc(4.5rem+env(safe-area-inset-top))] overflow-hidden bg-[#001038] py-12 text-white sm:py-20">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_50%_at_100%_100%,rgba(32,114,248,0.35),transparent)]" />
          <div className={`${wrap} relative grid gap-10 lg:grid-cols-[minmax(0,1fr)_440px] lg:gap-12`}>
            <div className="min-w-0">
              <h2 className={H2_DARK}>Every business deserves a clearer way to <span className="text-[#7FB0FF]">source and grow.</span></h2>
              <p className="mt-3 max-w-xl text-[16px] text-[#C7D5EE]">Free during early access. We&rsquo;ll help you get set up.</p>
              <p className="mt-8 text-[12px] font-bold uppercase tracking-wider text-[#7FB0FF]">Questions, answered</p>
              <div className="mt-3 flex flex-wrap gap-1.5" role="tablist" aria-label="Question topics">
                {FAQ_GROUPS.map((g) => (
                  <button key={g.key} type="button" role="tab" aria-selected={faqGroup === g.key} onClick={() => setFaqGroup(g.key)}
                    className={`min-h-11 rounded-lg px-3 text-[13.5px] font-semibold transition active:scale-[0.97] ${faqGroup === g.key ? "bg-white text-[#001038]" : "bg-white/10 text-[#C7D5EE] hover:bg-white/15"}`}>
                    {g.label}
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

      {/* 11. Footer: standalone, no links into the app. Extra bottom space on phones for the sticky button and home indicator. */}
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
