import Link from "next/link";
import { Icon } from "./Icon";
import { site } from "@/config/site";

export function Eyebrow({ children, dark = false, className = "" }: { children: React.ReactNode; dark?: boolean; className?: string }) {
  return (
    <p className={`eyebrow inline-flex items-center gap-2.5 rounded-full border px-3 py-1.5 ${dark ? "border-white/10 bg-white/[0.04] text-cyan-400" : "border-blue-500/15 bg-white/70 text-blue-600"} ${className}`}>
      <StackGlyph />
      {children}
    </p>
  );
}

/** The three stacked slabs from the logo, used as a small motif */
export function StackGlyph({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`inline-flex flex-col gap-[2px] ${className}`}>
      <span className="h-[2.5px] w-3.5 rounded-sm bg-blue-500" />
      <span className="h-[2.5px] w-3.5 rounded-sm bg-violet-600" />
      <span className="h-[2.5px] w-3.5 rounded-sm bg-orange-500" />
    </span>
  );
}

export function SectionHeading({
  eyebrow, title, intro, dark = false, center = false, className = "",
}: { eyebrow: string; title: React.ReactNode; intro?: React.ReactNode; dark?: boolean; center?: boolean; className?: string }) {
  return (
    <div className={`${center ? "mx-auto flex flex-col items-center text-center" : ""} max-w-3xl ${className}`}>
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <h2 data-reveal className={`text-h2 mt-6 ${dark ? "!text-white" : ""}`}>{title}</h2>
      {intro && <p data-reveal className={`text-lead mt-5 ${dark ? "text-blue-100/70" : ""}`}>{intro}</p>}
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return (
    <nav aria-label="Breadcrumb" className="text-[0.85rem]">
      <ol className="flex flex-wrap items-center gap-2 text-slate-500">
        {all.map((it, i) => (
          <li key={it.path + i} className="flex items-center gap-2">
            {i < all.length - 1 ? (
              <>
                <Link href={it.path} className="hover:text-blue-600">{it.name}</Link>
                <span aria-hidden className="text-silver-300">/</span>
              </>
            ) : (
              <span aria-current="page" className="text-navy-950">{it.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function HeroBackdrop({ dark = false, live = false }: { dark?: boolean; live?: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className={`aurora ${dark ? "aurora-dark" : ""} ${live ? "aurora-live" : ""}`} />
      <div className={`${dark ? "dot-grid-light" : "dot-grid"} absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]`} />
      <div className={`absolute inset-x-0 bottom-0 h-px ${dark ? "bg-white/10" : "bg-gradient-to-r from-transparent via-blue-500/30 to-transparent"}`} />
    </div>
  );
}

/** Hero band used by inner pages */
export function PageHero({
  eyebrow, title, intro, crumbs, children,
}: { eyebrow: string; title: React.ReactNode; intro?: React.ReactNode; crumbs: { name: string; path: string }[]; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden pb-16 pt-10 md:pb-24 md:pt-14">
      <HeroBackdrop />
      <div className="container-x relative">
        <div className="fade-up"><Breadcrumbs items={crumbs} /></div>
        <div className="mt-10 max-w-4xl">
          <div className="fade-up" style={{ "--delay": "60ms" } as React.CSSProperties}><Eyebrow>{eyebrow}</Eyebrow></div>
          <h1 className="text-h1 rise-in mt-6" style={{ "--delay": "80ms" } as React.CSSProperties}>{title}</h1>
          {intro && <p className="text-lead rise-in mt-6 max-w-2xl" style={{ "--delay": "160ms" } as React.CSSProperties}>{intro}</p>}
          {children && <div className="fade-up" style={{ "--delay": "280ms" } as React.CSSProperties}>{children}</div>}
        </div>
      </div>
    </section>
  );
}

export function CtaPanel({ title = "Got a project? Let's stack it up.", text }: { title?: string; text?: string }) {
  return (
    <section className="section-y cv-auto">
      <div className="container-x">
        <div data-reveal="scale" className="relative overflow-hidden rounded-[2rem] bg-navy-950 px-6 py-16 text-center text-white sm:px-12 md:py-24">
          <HeroBackdrop dark />
          <svg aria-hidden className="orbit pointer-events-none absolute left-1/2 top-1/2 hidden h-[52rem] w-[52rem] -translate-x-1/2 -translate-y-1/2 opacity-70 [mask-image:radial-gradient(closest-side,transparent_50%,black_74%)] md:block" viewBox="0 0 400 400">
            <ellipse cx="200" cy="200" rx="190" ry="68" fill="none" stroke="#F59E0B" strokeWidth="1" strokeDasharray="2 6" transform="rotate(-18 200 200)" />
            <ellipse cx="200" cy="200" rx="150" ry="150" fill="none" stroke="#38BDF8" strokeOpacity="0.25" strokeDasharray="1 7" />
          </svg>
          <div className="relative mx-auto max-w-2xl">
            <Eyebrow dark>{site.secondaryTagline}</Eyebrow>
            <h2 className="text-h2 mt-6 !text-white">{title}</h2>
            <p className="text-lead mt-5 text-blue-100/75">
              {text ?? "Tell us what you want to build, automate or grow. You'll hear back within one working day with honest advice on scope, timeline and cost."}
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link href="/contact" className="btn-light magnetic">Start a project <Icon name="arrow" className="h-4 w-4" /></Link>
              {site.booking ? (
                <a href={site.booking} target="_blank" rel="noopener noreferrer" className="btn-outline-light magnetic"><Icon name="calendar" className="h-4 w-4" /> Book a 30-min call</a>
              ) : (
                <a href={`mailto:${site.email}`} className="btn-outline-light magnetic max-w-full">
                  <Icon name="mail" className="h-4 w-4 shrink-0" /> <span className="sm:hidden">Email us<span className="sr-only"> at {site.email}</span></span><span className="hidden sm:inline">{site.email}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="space-y-3">
      {items.map((f) => (
        <details key={f.q} data-reveal className="group card overflow-hidden px-6 open:border-blue-500/40 open:shadow-[var(--shadow-card-hover)]">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
            <h3 className="text-h3 !text-[1.05rem]">{f.q}</h3>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-blue-50 text-blue-600 transition-[transform,background-color,color] duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-open:rotate-[135deg] group-open:bg-orange-500 group-open:text-white">
              <Icon name="plus" className="h-4 w-4" />
            </span>
          </summary>
          <p className="max-w-3xl pb-6 pr-12">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
