import { Icon } from "./Icon";

export type ArtKind = "invoice" | "erp" | "saas" | "seo" | "mobile" | "web";

/**
 * Lightweight illustrations for each kind of engagement: HTML + inline SVG, no image files.
 * Animations run when the parent card is revealed (.is-in) or hovered (.group:hover).
 */
export function ProjectArt({ kind }: { kind: ArtKind }) {
  return (
    <div aria-hidden className="@container relative h-52 overflow-hidden bg-[linear-gradient(135deg,#eef1ff_0%,#e6eeff_45%,#e3f6ff_100%)]">
      <div className="dot-grid absolute inset-0 opacity-70" />
      <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full bg-[radial-gradient(closest-side,rgba(109,59,239,0.22),transparent)]" />
      <div className="absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-[radial-gradient(closest-side,rgba(56,189,248,0.25),transparent)]" />
      <div className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.03]">{scenes[kind]}</div>
    </div>
  );
}

const panel = "rounded-xl border border-white/80 bg-white/90 shadow-[0_12px_30px_-12px_rgba(30,79,216,0.35)]";

const scenes: Record<ArtKind, React.ReactNode> = {
  invoice: (
    // The row is 424px wide: each step keeps it at least 12px inside the card (scale <= (width - 24) / 424).
    <div className="absolute inset-0 flex scale-[0.56] items-center justify-center gap-3 whitespace-nowrap @[18rem]:scale-[0.62] @[20.5rem]:scale-[0.7] @[23rem]:scale-[0.8] @[25.75rem]:scale-[0.9] @[28.5rem]:scale-100 [&>*]:shrink-0">
      <div className={`${panel} w-28 p-3`}>
        <div className="flex items-center gap-1.5 text-[10px] font-semibold text-navy-950"><Icon name="docs" className="h-3.5 w-3.5 text-blue-600" /> INV-2041</div>
        <div className="mt-2 space-y-1.5">
          <div className="h-1.5 w-full rounded bg-silver-200" />
          <div className="h-1.5 w-4/5 rounded bg-silver-200" />
          <div className="h-1.5 w-3/5 rounded bg-silver-200" />
        </div>
        <div className="mt-3 flex justify-between text-[10px]"><span className="text-slate-600">Total</span><span className="font-semibold text-navy-950">₹48,200</span></div>
      </div>
      <div className="relative h-px w-10 bg-blue-500/30"><span className="packet bg-orange-500" /></div>
      <div className="bg-brand grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-white shadow-[0_14px_30px_-10px_rgba(30,79,216,0.7)]"><Icon name="agent" className="h-6 w-6" /></div>
      <div className="relative h-px w-10 bg-blue-500/30"><span className="packet bg-blue-500" style={{ animationDelay: "1.2s" }} /></div>
      <div className={`${panel} w-32 p-3`}>
        <p className="text-[10px] font-semibold text-navy-950">Ledger</p>
        {["Purchase", "GST input", "Payable"].map((r, i) => (
          <div key={r} className="tick mt-1.5 flex items-center justify-between text-[10px]" style={{ "--i": i } as React.CSSProperties}>
            <span className="text-slate-600">{r}</span>
            <Icon name="check" className="h-3 w-3 text-blue-600" strokeWidth={3} />
          </div>
        ))}
      </div>
    </div>
  ),

  erp: (
    <div className="absolute inset-x-6 bottom-0 top-6">
      <div className={`${panel} h-full rounded-b-none p-4`}>
        <div className="flex items-center gap-2">
          {["Stock", "Sales", "Billing"].map((t, i) => (
            <span key={t} className={`rounded-full px-2 py-0.5 text-[9px] font-semibold ${i === 1 ? "bg-blue-600 text-white" : "bg-blue-50 text-blue-600"}`}>{t}</span>
          ))}
          <span className="ml-auto flex items-center gap-1 text-[9px] text-slate-500"><span className="pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-500" /> Live</span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[["Branches", "4"], ["Orders", "1,284"], ["Low stock", "7"]].map(([k, v], i) => (
            <div key={k} className="rounded-lg bg-slate-50 p-2">
              <p className="text-[8px] text-slate-500">{k}</p>
              <p className={`text-xs font-bold ${i === 2 ? "text-orange-600" : "text-navy-950"}`}>{v}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 flex h-16 items-end gap-1.5">
          {[38, 52, 44, 66, 58, 74, 62, 86, 70, 92].map((h, i) => (
            <span key={i} className="bar flex-1 rounded-t bg-gradient-to-t from-blue-600 to-cyan-400" style={{ height: `${h}%`, "--i": i } as React.CSSProperties} />
          ))}
        </div>
      </div>
    </div>
  ),

  saas: (
    <div className="absolute inset-x-6 bottom-0 top-6">
      <div className={`${panel} flex h-full overflow-hidden rounded-b-none`}>
        <div className="w-14 space-y-2 bg-navy-950 p-2.5">
          <span className="bg-brand block h-5 w-5 rounded-md" />
          {[0, 1, 2, 3].map((i) => <span key={i} className={`block h-1.5 rounded ${i === 1 ? "bg-cyan-400" : "bg-white/20"}`} />)}
        </div>
        <div className="flex-1 p-3">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-semibold text-navy-950">Workspace</p>
            <div className="flex -space-x-1.5">
              {["#6D3BEF", "#1E4FD8", "#38BDF8", "#F59E0B"].map((c) => <span key={c} className="h-4 w-4 rounded-full border-2 border-white" style={{ background: c }} />)}
            </div>
          </div>
          <div className="mt-2.5 grid grid-cols-3 gap-1.5">
            {["Free", "Pro", "Team"].map((p, i) => (
              <div key={p} className={`rounded-lg border p-1.5 text-center ${i === 1 ? "border-blue-500 bg-blue-50" : "border-silver-200"}`}>
                <p className="text-[8px] text-slate-500">{p}</p>
                <span className={`mx-auto mt-1 block h-1.5 w-8 rounded ${i === 1 ? "bg-blue-600" : "bg-silver-200"}`} />
              </div>
            ))}
          </div>
          <svg viewBox="0 0 200 50" className="mt-2.5 h-12 w-full">
            <path className="draw" style={{ "--len": 260 } as React.CSSProperties} d="M0 42 C30 38 40 30 60 32 S95 18 115 20 150 8 200 6" fill="none" stroke="#1E4FD8" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M0 42 C30 38 40 30 60 32 S95 18 115 20 150 8 200 6 V50 H0Z" fill="url(#saasfill)" opacity="0.25" />
            <defs><linearGradient id="saasfill" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#2F6BFF" /><stop offset="1" stopColor="#2F6BFF" stopOpacity="0" /></linearGradient></defs>
          </svg>
        </div>
      </div>
    </div>
  ),

  seo: (
    <div className="absolute inset-0 px-6 pt-6">
      <div className={`${panel} flex items-center gap-2 rounded-full px-4 py-2`}>
        <Icon name="search" className="h-3.5 w-3.5 text-blue-600" />
        <span className="text-[10px] text-slate-600">best digital marketing agency near me</span>
      </div>
      <div className={`${panel} mt-3 p-3`}>
        <div className="flex items-center justify-between text-[9px]">
          <span className="font-semibold text-navy-950">Organic clicks</span>
          <span className="rounded-full bg-orange-500/15 px-2 py-0.5 font-semibold text-orange-700">GA4 + Search Console</span>
        </div>
        <svg viewBox="0 0 240 70" className="mt-2 h-16 w-full">
          {[18, 36, 54].map((y) => <line key={y} x1="0" x2="240" y1={y} y2={y} stroke="#DDE1EA" strokeDasharray="3 4" />)}
          <path className="draw" style={{ "--len": 300 } as React.CSSProperties} d="M0 62 L30 58 L60 60 L90 48 L120 44 L150 30 L180 26 L210 14 L232 8" fill="none" stroke="url(#seoline)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          {/* fill-box origin: an SVG shape otherwise scales from the drawing's corner and jumps sideways */}
          <circle cx="232" cy="8" r="4" fill="#F59E0B" className="pulse-dot [transform-box:fill-box] [transform-origin:center]" />
          <defs><linearGradient id="seoline" x1="0" x2="1"><stop stopColor="#6D3BEF" /><stop offset="1" stopColor="#1E4FD8" /></linearGradient></defs>
        </svg>
      </div>
    </div>
  ),

  mobile: (
    <div className="absolute inset-0 flex items-end justify-center gap-5">
      <div className="relative h-44 w-24 rounded-t-[1.4rem] border-[5px] border-b-0 border-navy-950 bg-white shadow-[0_20px_40px_-12px_rgba(10,22,64,0.5)]">
        <span className="absolute left-1/2 top-1 h-1.5 w-8 -translate-x-1/2 rounded-full bg-navy-950" />
        <div className="space-y-1.5 p-2 pt-5">
          <div className="flex items-center justify-between">
            <span className="text-[8px] font-bold text-navy-950">Orders</span>
            <span className="rounded-full bg-orange-500/15 px-1.5 text-[7px] font-bold text-orange-700">Offline</span>
          </div>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="tick flex items-center gap-1.5 rounded-md bg-slate-50 p-1" style={{ "--i": i } as React.CSSProperties}>
              <span className="h-3.5 w-3.5 rounded bg-blue-100" />
              <span className="h-1 flex-1 rounded bg-silver-200" />
            </div>
          ))}
        </div>
      </div>
      <div className="mb-10 flex flex-col items-center gap-2">
        <span className={`${panel} grid h-11 w-11 place-items-center rounded-full text-blue-600`}>
          <svg viewBox="0 0 24 24" className="spin-slow h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M20 12a8 8 0 0 1-13.7 5.7M4 12a8 8 0 0 1 13.7-5.7M18 3v4h-4M6 21v-4h4" /></svg>
        </span>
        <span className="text-[9px] font-semibold text-navy-950">Syncs to ERP</span>
      </div>
    </div>
  ),

  web: (
    <div className="absolute inset-x-6 bottom-0 top-6">
      <div className={`${panel} h-full overflow-hidden rounded-b-none`}>
        <div className="flex items-center gap-1.5 border-b border-silver-200 px-3 py-2">
          {["#F87171", "#FBBF24", "#34D399"].map((c) => <span key={c} className="h-2 w-2 rounded-full" style={{ background: c }} />)}
          <span className="ml-2 h-3 flex-1 rounded-full bg-slate-50 text-[7px] leading-3 text-slate-500 pl-2">yourbrand.com</span>
        </div>
        <div className="relative h-full overflow-hidden">
          <div className="scroll-y space-y-2 p-3">
            <div className="bg-brand rounded-lg p-3">
              <span className="block h-2 w-24 rounded bg-white/90" />
              <span className="mt-1.5 block h-1.5 w-16 rounded bg-white/60" />
              <span className="mt-2 block h-3 w-12 rounded-full bg-orange-500" />
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {[0, 1, 2].map((i) => <span key={i} className="h-10 rounded-md bg-blue-50" />)}
            </div>
            <span className="block h-1.5 w-3/4 rounded bg-silver-200" />
            <span className="block h-1.5 w-1/2 rounded bg-silver-200" />
            <div className="grid grid-cols-2 gap-1.5">
              {[0, 1].map((i) => <span key={i} className="h-12 rounded-md bg-gradient-to-br from-violet-600/20 to-cyan-400/20" />)}
            </div>
          </div>
          <span className="absolute right-3 top-2 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[8px] font-bold text-emerald-700">LCP 1.4s</span>
        </div>
      </div>
    </div>
  ),
};
