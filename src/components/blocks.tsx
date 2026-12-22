import Image from "next/image";
import { asset } from "@/config/site";
import Link from "next/link";
import { Icon } from "./Icon";
import type { Service } from "@/data/services";

/* ─────────────────────────── Hero visual ─────────────────────────── */
export function HeroVisual() {
  const chips = [
    { icon: "agent" as const, title: "AI agent", text: "Invoice posted to ledger", pos: "left-0 top-[14%] 2xl:left-[-4%]", delay: "0s" },
    { icon: "cloud" as const, title: "Deploy", text: "Production is live", pos: "right-0 top-[34%] 2xl:right-[-6%]", delay: "1.4s" },
    { icon: "search" as const, title: "SEO", text: "Sitemap indexed", pos: "left-[6%] bottom-[10%]", delay: "0.8s" },
  ];
  return (
    <div data-tilt-zone className="relative mx-auto aspect-square w-full max-w-[33rem]">
      <div data-tilt className="relative h-full w-full">
        <div className="absolute inset-[8%] rounded-full bg-[radial-gradient(closest-side,rgba(47,107,255,0.28),rgba(109,59,239,0.1)_60%,transparent)]" />
        <svg aria-hidden className="orbit absolute inset-0 h-full w-full" viewBox="0 0 400 400">
          <defs>
            <linearGradient id="orb" x1="0" x2="1">
              <stop offset="0" stopColor="#F59E0B" stopOpacity="0" />
              <stop offset="0.5" stopColor="#F59E0B" />
              <stop offset="1" stopColor="#F59E0B" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <ellipse cx="200" cy="200" rx="188" ry="80" fill="none" stroke="url(#orb)" strokeWidth="2" transform="rotate(-16 200 200)" />
          <ellipse cx="200" cy="200" rx="150" ry="150" fill="none" stroke="#1E4FD8" strokeOpacity="0.12" strokeDasharray="2 8" />
        </svg>
        <div aria-hidden className="absolute bottom-[6%] left-1/2 h-[10%] w-[55%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(30,79,216,0.35),transparent)]" />
        <div className="depth-1 absolute inset-0">
          <Image
            src={asset("/brand/logo-mark.webp")}
            alt="2Stack Technologies 2S logo mark"
            width={720}
            height={720}
            priority
            fetchPriority="high"
            sizes="(min-width: 1024px) 30rem, 85vw"
            className="animate-float relative z-10 mx-auto h-full w-[84%] object-contain"
          />
        </div>
        <div className="depth-2 absolute inset-0 z-20">
          {chips.map((c) => (
            <div
              key={c.title}
              aria-hidden
              style={{ animationDelay: c.delay }}
              className={`animate-float absolute hidden items-center gap-3 rounded-2xl border border-white bg-white/95 py-2.5 pl-2.5 pr-4 shadow-[0_16px_36px_-14px_rgba(30,79,216,0.5)] sm:flex ${c.pos}`}
            >
              <span className="bg-brand grid h-9 w-9 place-items-center rounded-xl text-white"><Icon name={c.icon} className="h-4.5 w-4.5" /></span>
              <span className="leading-tight">
                <span className="flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-wider text-slate-500">
                  {c.title} <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </span>
                <span className="text-[0.82rem] font-semibold text-navy-950">{c.text}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────── Service cards ─────────────────────────── */
export function ServiceCard({ s, dark = false, className = "", children }: { s: Service; dark?: boolean; className?: string; children?: React.ReactNode }) {
  return (
    <Link
      href={`/services/${s.slug}`}
      data-reveal
      className={`spotlight group flex h-full min-w-0 flex-col rounded-2xl border p-6 sm:p-7 transition-[transform,border-color,background-color] duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1 ${
        dark ? "border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.05]" : "card"
      } ${className}`}
    >
      <div className="flex items-start justify-between">
        <span className={`grid h-12 w-12 place-items-center rounded-xl transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${dark ? "bg-gradient-to-br from-blue-600/30 to-violet-600/20 text-cyan-400 ring-1 ring-white/10" : "bg-blue-50 text-blue-600 ring-1 ring-blue-100"}`}>
          <Icon name={s.icon} className="h-6 w-6" />
        </span>
        <span className="flex items-center gap-2">
          {s.isNew && <span className="rounded-full bg-orange-500 px-2.5 py-0.5 text-[0.68rem] font-bold uppercase tracking-wider text-navy-950">New</span>}
          <span className={`font-mono text-sm ${dark ? "text-blue-100/40" : "text-slate-500"}`}>{s.num}</span>
        </span>
      </div>
      {children}
      <h3 className={`text-h3 mt-6 ${dark ? "!text-white" : ""}`}>{s.title}</h3>
      <p className={`mt-2.5 flex-1 text-[0.95rem] ${dark ? "text-blue-100/65" : ""}`}>{s.short}</p>
      <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
        {s.tech.slice(0, 4).map((t) => <li key={t} className={dark ? "chip-dark" : "chip"}>{t}</li>)}
      </ul>
      <span className={`mt-6 inline-flex items-center gap-2 text-[0.9rem] font-semibold ${dark ? "text-cyan-400" : "text-blue-600"}`}>
        Learn more <Icon name="arrow" className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1.5" />
      </span>
    </Link>
  );
}

/** Bento layout for the 9 services: two featured tiles, then a dense grid */
export function ServicesBento({ services }: { services: Service[] }) {
  const ai = services.find((s) => s.slug === "ai-integration")!;
  const mk = services.find((s) => s.slug === "digital-marketing")!;
  const rest = services.filter((s) => s !== ai && s !== mk);
  return (
    <div className="grid gap-4 lg:grid-cols-12 [&>*]:min-w-0">
      <ServiceCard s={ai} dark className="lg:col-span-7">
        <MiniAgent />
      </ServiceCard>
      <ServiceCard s={mk} dark className="lg:col-span-5">
        <MiniFunnel />
      </ServiceCard>
      <div className="grid gap-4 sm:grid-cols-2 lg:col-span-12 lg:grid-cols-4 [&>*]:min-w-0">
        {rest.slice(0, 4).map((s) => <ServiceCard key={s.slug} s={s} dark />)}
      </div>
      <div className="grid gap-4 sm:grid-cols-3 lg:col-span-12 [&>*]:min-w-0">
        {rest.slice(4).map((s) => <ServiceCard key={s.slug} s={s} dark />)}
      </div>
    </div>
  );
}

function MiniAgent() {
  return (
    <div aria-hidden className="mt-6 flex items-center gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.03] p-2.5 text-[0.68rem] text-blue-100/80 sm:gap-2 sm:p-3 sm:text-[0.72rem]">
      {["PDF", "Agent", "Ledger", "CRM", "Email"].map((t, i, a) => (
        // The last step drops out on very narrow phones so the row never forces the card wider.
        <span key={t} className={`flex min-w-0 flex-1 items-center gap-2 ${i === a.length - 1 ? "max-[380px]:hidden" : ""}`}>
          <span className={`min-w-0 flex-1 whitespace-nowrap rounded-lg px-1.5 py-1.5 text-center font-semibold sm:px-2 ${t === "Agent" ? "bg-brand text-white" : "bg-white/[0.06]"}`}>{t}</span>
          {i < a.length - 1 && (
            <span className="relative hidden h-px w-6 shrink-0 bg-white/15 sm:block"><span className="packet !h-1.5 !w-1.5 !-mt-[3px] bg-orange-500" style={{ animationDelay: `${i * 0.5}s` }} /></span>
          )}
        </span>
      ))}
    </div>
  );
}

function MiniFunnel() {
  return (
    <div aria-hidden className="mt-6 space-y-1.5">
      {[100, 82, 64, 46].map((w, i) => (
        <span key={w} className="block h-2.5 rounded-full" style={{ width: `${w}%`, background: `linear-gradient(90deg, rgba(109,59,239,${0.9 - i * 0.15}), rgba(56,189,248,${0.9 - i * 0.12}))` }} />
      ))}
    </div>
  );
}

/* ─────────────────────────── Marquees ─────────────────────────── */
export function Marquee({ items }: { items: string[] }) {
  const half = Math.ceil(items.length / 2);
  const rows = [items.slice(0, half), items.slice(half)];
  return (
    <div className="marquee space-y-3 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]" aria-label="Technologies we use">
      {rows.map((row, r) => (
        <div key={r} className={`marquee-track flex w-max gap-3 ${r ? "reverse" : ""}`}>
          {[...row, ...row].map((t, i) => (
            <span key={i} aria-hidden={i >= row.length} className="chip !gap-2 !px-4 !py-2 !text-[0.82rem]">
              <span className={`h-1.5 w-1.5 rounded-full ${i % 3 === 0 ? "bg-violet-600" : i % 3 === 1 ? "bg-blue-600" : "bg-orange-500"}`} />{t}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

/** Huge outlined kinetic type */
export function KineticMarquee({ words, dark = false }: { words: string[]; dark?: boolean }) {
  const row = words.flatMap((w) => [w, "✦"]);
  return (
    <div aria-hidden className="overflow-hidden py-6 select-none">
      <div className="marquee-track slow flex w-max items-center gap-10 whitespace-nowrap font-display text-[clamp(3rem,9vw,7.5rem)] font-bold leading-none tracking-tight">
        {[...row, ...row].map((w, i) =>
          w === "✦" ? (
            <svg key={i} viewBox="0 0 24 24" className="h-[0.38em] w-[0.38em] shrink-0 fill-orange-500"><path d="M12 0c.6 6.6 5.4 11.4 12 12-6.6.6-11.4 5.4-12 12-.6-6.6-5.4-11.4-12-12C6.6 11.4 11.4 6.6 12 0Z" /></svg>
          ) : (
            <span key={i} className={i % 4 === 0 ? (dark ? "text-gradient-light" : "text-gradient") : dark ? "text-outline-light" : "text-outline"}>{w}</span>
          ),
        )}
      </div>
    </div>
  );
}

/* ─────────────────────────── Process ─────────────────────────── */
/** Sticky-scroll process: the heading stays put while steps light up */
export function StickyProcess({ steps, heading }: { steps: { title: string; text: string }[]; heading: React.ReactNode }) {
  return (
    <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
      <div className="lg:sticky lg:top-28 lg:self-start">{heading}</div>
      <ol data-steps className="relative space-y-5">
        <span aria-hidden className="absolute bottom-6 left-[1.45rem] top-6 w-px bg-silver-300/70" />
        <span aria-hidden className="steps-line absolute bottom-6 left-[1.45rem] top-6 w-[2px] -translate-x-[0.5px] bg-gradient-to-b from-violet-600 via-blue-600 to-orange-500" />
        {steps.map((s, i) => (
          <li key={s.title} data-step className="relative flex gap-6">
            <span className="step-dot relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-silver-300 bg-white font-display text-lg font-bold text-slate-500">{i + 1}</span>
            <div className="step-card card flex-1 p-6">
              <h3 className="text-h3">{s.title}</h3>
              <p className="mt-2 text-[0.97rem]">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Compact horizontal steps (used on service pages) */
export function ProcessSteps({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
      {steps.map((s, i) => (
        <li key={s.title} data-reveal className="card spotlight relative p-6">
          <span className="font-display text-5xl font-bold text-blue-600/10">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="text-h3 -mt-4">{s.title}</h3>
          <p className="mt-2 text-[0.93rem]">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

/* ─────────────────────────── Feature diagrams ─────────────────────────── */
export function AgentFlow() {
  const outs = ["Ledger entry", "CRM updated", "Email sent"];
  const Line = ({ delay = "0s" }: { delay?: string }) => (
    <span aria-hidden className="relative block h-10 w-px bg-blue-500/25 sm:h-px sm:w-12">
      <span className="packet !left-1/2 !top-0 !-ml-1 !mt-0 bg-orange-500 sm:!left-0 sm:!top-1/2 sm:!-mt-1 sm:!ml-0" style={{ animationDelay: delay }} />
    </span>
  );
  return (
    <figure className="card relative overflow-hidden p-6 sm:p-8">
      <div className="dot-grid absolute inset-0 opacity-60" />
      <div className="relative flex flex-col items-center sm:flex-row sm:justify-between">
        <div className="w-36 rounded-xl border border-silver-300/70 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2 text-sm font-semibold text-navy-950"><Icon name="docs" className="h-4 w-4 text-blue-600" /> Invoice.pdf</div>
          <div className="mt-3 space-y-1.5"><span className="block h-1.5 rounded bg-silver-200" /><span className="block h-1.5 w-3/4 rounded bg-silver-200" /></div>
        </div>
        <Line />
        <div className="relative shrink-0">
          <span aria-hidden className="absolute -inset-3 rounded-[1.6rem] border border-dashed border-blue-500/40 spin-slow [animation-duration:14s]" />
          <div className="bg-brand grid h-28 w-28 place-items-center rounded-2xl text-white shadow-[0_18px_40px_-12px_rgba(30,79,216,0.6)]">
            <div className="text-center">
              <Icon name="agent" className="mx-auto h-8 w-8" />
              <p className="mt-1 text-xs font-semibold">AI agent</p>
            </div>
          </div>
        </div>
        <Line delay="1.2s" />
        <ul className="w-40 space-y-2">
          {outs.map((o, i) => (
            <li key={o} className="tick flex items-center gap-2 whitespace-nowrap rounded-lg border border-silver-300/70 bg-white px-3 py-2 text-[0.82rem] font-medium text-navy-950 shadow-sm" style={{ "--i": i } as React.CSSProperties}>
              <span className="grid h-4 w-4 place-items-center rounded-full bg-blue-600 text-white"><Icon name="check" className="h-2.5 w-2.5" strokeWidth={3.5} /></span> {o}
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="relative mt-8 flex items-center justify-center gap-2 text-sm text-slate-500">
        <Icon name="shield" className="h-4 w-4 text-orange-600" /> Every step is logged. Risky actions wait for a person to approve them.
      </figcaption>
    </figure>
  );
}

export function MarketingFunnel() {
  const stages = [
    { label: "Search & social", note: "Impressions", w: "100%" },
    { label: "Click", note: "CTR", w: "90%" },
    { label: "Visit", note: "Engaged sessions", w: "80%" },
    { label: "Lead", note: "Form · call · WhatsApp", w: "70%" },
    { label: "Customer", note: "Tracked in GA4 & CRM", w: "60%" },
  ];
  return (
    <figure className="card relative overflow-hidden p-6 sm:p-8">
      <div className="dot-grid absolute inset-0 opacity-60" />
      <ol className="relative space-y-2.5">
        {stages.map((s, i) => (
          <li key={s.label} data-reveal="grow" className="mx-auto" style={{ width: s.w }}>
            <div
              className="flex items-center justify-between rounded-xl px-4 py-3 text-white shadow-[0_10px_24px_-14px_rgba(30,79,216,0.8)]"
              style={{ background: `linear-gradient(90deg, rgba(109,59,239,${0.95 - i * 0.1}), rgba(30,79,216,${1 - i * 0.06}), rgba(56,189,248,${0.9 - i * 0.1}))` }}
            >
              <span className="text-sm font-semibold">{s.label}</span>
              <span className="hidden whitespace-nowrap pl-3 text-xs text-white/80 sm:inline">{s.note}</span>
            </div>
          </li>
        ))}
      </ol>
      <figcaption className="relative mt-7 text-center text-sm text-slate-500">
        Every stage is measured, so you see where each rupee goes and what it brings back.
      </figcaption>
    </figure>
  );
}
