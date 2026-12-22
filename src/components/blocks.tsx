import Image from "next/image";
import Link from "next/link";
import { Icon } from "./Icon";
import type { Service } from "@/data/services";

export function HeroVisual() {
  const tiles: { icon: Parameters<typeof Icon>[0]["name"]; pos: string; delay: string }[] = [
    { icon: "cloud", pos: "left-[4%] top-[8%]", delay: "0s" },
    { icon: "saas", pos: "right-[2%] top-[4%]", delay: "1.2s" },
    { icon: "agent", pos: "right-[-2%] top-[46%]", delay: "2.1s" },
    { icon: "erp", pos: "left-[-2%] top-[52%]", delay: "0.6s" },
    { icon: "megaphone", pos: "left-[22%] bottom-[2%]", delay: "1.6s" },
  ];
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
      <div aria-hidden className="absolute inset-[12%] rounded-full bg-blue-500/25 blur-3xl" />
      <svg aria-hidden className="orbit absolute inset-0 h-full w-full" viewBox="0 0 400 400">
        <ellipse cx="200" cy="200" rx="185" ry="78" fill="none" stroke="url(#orb)" strokeWidth="2.2" transform="rotate(-16 200 200)" />
        <defs>
          <linearGradient id="orb" x1="0" x2="1">
            <stop offset="0" stopColor="#F59E0B" stopOpacity="0" />
            <stop offset="0.5" stopColor="#F59E0B" />
            <stop offset="1" stopColor="#F59E0B" stopOpacity="0.1" />
          </linearGradient>
        </defs>
      </svg>
      <Image
        src="/brand/logo-mark.png"
        alt="2Stack Technologies 2S logo mark"
        width={512}
        height={512}
        priority
        sizes="(min-width: 1024px) 30rem, 80vw"
        className="animate-float relative z-10 mx-auto h-full w-[86%] object-contain drop-shadow-[0_30px_40px_rgba(30,79,216,0.35)]"
      />
      {tiles.map((t) => (
        <span
          key={t.icon}
          aria-hidden
          style={{ animationDelay: t.delay }}
          className={`animate-float absolute z-20 grid h-14 w-14 place-items-center rounded-2xl border border-white/70 bg-white/60 text-blue-600 shadow-[0_12px_30px_-10px_rgba(30,79,216,0.45)] backdrop-blur-md sm:h-16 sm:w-16 ${t.pos}`}
        >
          <Icon name={t.icon} className="h-7 w-7" />
        </span>
      ))}
    </div>
  );
}

export function ServiceCard({ s, dark = false }: { s: Service; dark?: boolean }) {
  return (
    <Link
      href={`/services/${s.slug}`}
      data-reveal
      className={`group relative flex h-full flex-col overflow-hidden rounded-xl border p-7 transition duration-500 hover:-translate-y-1 ${
        dark
          ? "border-white/10 bg-white/[0.04] hover:border-blue-500/60 hover:bg-white/[0.07]"
          : "card card-hover"
      }`}
    >
      <span aria-hidden className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-500/0 blur-2xl transition duration-500 group-hover:bg-blue-500/25" />
      <div className="flex items-start justify-between">
        <span className={`grid h-12 w-12 place-items-center rounded-xl ${dark ? "bg-blue-600/20 text-cyan-400" : "bg-blue-100 text-blue-600"}`}>
          <Icon name={s.icon} className="h-6 w-6" />
        </span>
        <span className="flex items-center gap-2">
          {s.isNew && <span className="rounded-full bg-orange-500 px-2.5 py-0.5 text-[0.7rem] font-bold uppercase tracking-wider text-navy-950">New</span>}
          <span className={`font-mono text-sm ${dark ? "text-blue-100/50" : "text-slate-500"}`}>{s.num}</span>
        </span>
      </div>
      <h3 className={`text-h3 mt-6 ${dark ? "!text-white" : ""}`}>{s.title}</h3>
      <p className={`mt-3 flex-1 text-[0.97rem] ${dark ? "text-blue-100/70" : ""}`}>{s.short}</p>
      <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
        {s.tech.slice(0, 4).map((t) => (
          <li key={t} className={dark ? "chip-dark" : "chip"}>{t}</li>
        ))}
      </ul>
      <span className={`mt-6 inline-flex items-center gap-2 text-[0.92rem] font-semibold ${dark ? "text-cyan-400" : "text-blue-600"}`}>
        Learn more <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

export function Marquee({ items }: { items: string[] }) {
  const half = Math.ceil(items.length / 2);
  const rows = [items.slice(0, half), items.slice(half)];
  return (
    <div className="marquee space-y-3 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]" aria-label="Technologies we use">
      {rows.map((row, r) => (
        <div key={r} className={`marquee-track flex w-max gap-3 ${r ? "reverse" : ""}`}>
          {[...row, ...row].map((t, i) => (
            <span key={i} aria-hidden={i >= row.length} className="chip !px-4 !py-2 !text-[0.85rem]">{t}</span>
          ))}
        </div>
      ))}
    </div>
  );
}

export function ProcessSteps({ steps, dark = false }: { steps: { title: string; text: string }[]; dark?: boolean }) {
  return (
    <div className="relative">
      <div aria-hidden className="absolute left-0 right-0 top-6 hidden h-px bg-silver-300/60 lg:block" />
      <div aria-hidden data-draw className="absolute left-0 right-0 top-6 hidden h-[2px] bg-gradient-to-r from-violet-600 via-blue-600 to-orange-500 lg:block" />
      <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
        {steps.map((s, i) => (
          <li key={s.title} data-reveal className="relative">
            <span className={`relative z-10 grid h-12 w-12 place-items-center rounded-full border-2 font-display text-lg font-bold ${
              dark ? "border-blue-500 bg-navy-950 text-white" : "border-blue-600 bg-white text-blue-600"
            }`}>
              {i + 1}
            </span>
            <h3 className={`text-h3 mt-5 ${dark ? "!text-white" : ""}`}>{s.title}</h3>
            <p className={`mt-2 text-[0.95rem] ${dark ? "text-blue-100/70" : ""}`}>{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Animated diagram: input → agent → outputs */
export function AgentFlow() {
  const outs = ["Ledger", "CRM / ERP", "Email"];
  const Arrow = () => (
    <span aria-hidden className="flex items-center justify-center text-blue-500">
      <svg viewBox="0 0 48 12" className="h-3 w-12 rotate-90 sm:rotate-0">
        <path className="flow-line" d="M0 6 H40" stroke="currentColor" strokeWidth="2" fill="none" />
        <path d="M38 1 L46 6 L38 11" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
  return (
    <figure className="card relative overflow-hidden p-6 sm:p-8">
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <div className="w-full max-w-[9rem] rounded-xl border border-silver-300/70 bg-slate-50 p-4 text-center">
          <Icon name="docs" className="mx-auto h-7 w-7 text-blue-600" />
          <p className="mt-2 text-sm font-semibold text-navy-950">Invoice PDF</p>
        </div>
        <Arrow />
        <div className="relative shrink-0">
          <div className="bg-brand grid h-28 w-28 place-items-center rounded-2xl text-white shadow-[0_18px_40px_-12px_rgba(30,79,216,0.6)]">
            <div className="text-center">
              <Icon name="agent" className="mx-auto h-8 w-8" />
              <p className="mt-1 text-xs font-semibold">AI agent</p>
              <p className="text-[0.65rem] text-white/75">reads · decides · acts</p>
            </div>
          </div>
          <span aria-hidden className="pulse-dot absolute -right-1 -top-1 h-3 w-3 rounded-full bg-orange-500" />
        </div>
        <Arrow />
        <ul className="w-full max-w-[10rem] space-y-2">
          {outs.map((o) => (
            <li key={o} className="flex items-center gap-2 whitespace-nowrap rounded-lg border border-silver-300/70 bg-white px-3 py-2 text-sm font-medium text-navy-950">
              <Icon name="check" className="h-4 w-4 text-blue-600" /> {o}
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="mt-7 text-center text-sm text-slate-500">
        Read → decide → act → confirm. Risky steps wait for a person to approve them.
      </figcaption>
    </figure>
  );
}

/** Animated funnel for digital marketing */
export function MarketingFunnel() {
  const stages = [
    { label: "Search & social", note: "Impressions", w: "100%" },
    { label: "Click", note: "CTR", w: "90%" },
    { label: "Visit", note: "Engaged sessions", w: "80%" },
    { label: "Lead", note: "Form · call · WhatsApp", w: "70%" },
    { label: "Customer", note: "Tracked in GA4 & CRM", w: "60%" },
  ];
  return (
    <figure className="card p-6 sm:p-8">
      <ol className="space-y-2.5">
        {stages.map((s, i) => (
          <li key={s.label} data-reveal className="mx-auto" style={{ width: s.w }}>
            <div
              className="flex items-center justify-between rounded-lg px-4 py-3 text-white"
              style={{ background: `linear-gradient(90deg, rgba(109,59,239,${0.95 - i * 0.12}), rgba(30,79,216,${1 - i * 0.08}))` }}
            >
              <span className="text-sm font-semibold">{s.label}</span>
              <span className="hidden whitespace-nowrap pl-3 text-xs text-white/75 sm:inline">{s.note}</span>
            </div>
          </li>
        ))}
      </ol>
      <figcaption className="mt-6 text-center text-sm text-slate-500">
        Every stage is measured, so you can see where each rupee goes and what it brings back.
      </figcaption>
    </figure>
  );
}
