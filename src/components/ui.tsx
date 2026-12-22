import Link from "next/link";
import { Icon } from "./Icon";
import { site } from "@/config/site";

export function Eyebrow({ children, dark = false, className = "" }: { children: React.ReactNode; dark?: boolean; className?: string }) {
  return (
    <p className={`eyebrow flex items-center gap-3 ${dark ? "text-cyan-400" : "text-blue-600"} ${className}`}>
      <StackGlyph />
      {children}
    </p>
  );
}

/** The three stacked slabs from the logo, used as a small motif */
export function StackGlyph({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`inline-flex flex-col gap-[2px] ${className}`}>
      <span className="h-[3px] w-4 rounded-sm bg-blue-500" />
      <span className="h-[3px] w-4 rounded-sm bg-blue-600" />
      <span className="h-[3px] w-4 rounded-sm bg-orange-500" />
    </span>
  );
}

export function SectionHeading({
  eyebrow, title, intro, dark = false, center = false, as: Tag = "h2", className = "",
}: { eyebrow: string; title: React.ReactNode; intro?: React.ReactNode; dark?: boolean; center?: boolean; as?: "h1" | "h2"; className?: string }) {
  return (
    <div className={`${center ? "mx-auto text-center [&>p.eyebrow]:justify-center" : ""} max-w-3xl ${className}`}>
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <Tag data-reveal className={`${Tag === "h1" ? "text-h1" : "text-h2"} mt-5 ${dark ? "!text-white" : ""}`}>{title}</Tag>
      {intro && <p data-reveal className={`text-lead mt-5 ${dark ? "text-blue-100/75" : ""}`}>{intro}</p>}
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return (
    <nav aria-label="Breadcrumb" className="text-[0.85rem]">
      <ol className="flex flex-wrap items-center gap-2 text-slate-500">
        {all.map((it, i) => (
          <li key={it.path} className="flex items-center gap-2">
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

/** Hero band used by inner pages */
export function PageHero({
  eyebrow, title, intro, crumbs, children,
}: { eyebrow: string; title: React.ReactNode; intro?: React.ReactNode; crumbs: { name: string; path: string }[]; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden pb-16 pt-10 md:pb-24 md:pt-14">
      <HeroBackdrop />
      <div className="container-x relative">
        <Breadcrumbs items={crumbs} />
        <div className="mt-10 max-w-4xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="text-h1 mt-5">{title}</h1>
          {intro && <p className="text-lead mt-6 max-w-2xl">{intro}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}

export function HeroBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-0 overflow-hidden">
      <div className="absolute -left-40 -top-48 h-[34rem] w-[34rem] rounded-full bg-violet-600/15 blur-3xl" />
      <div className="absolute -right-32 top-10 h-[30rem] w-[30rem] rounded-full bg-cyan-400/15 blur-3xl" />
      <svg className="absolute bottom-0 left-0 w-full text-blue-600/10" viewBox="0 0 1440 160" preserveAspectRatio="none">
        <path fill="currentColor" d="M0 96c240-64 480-64 720-16s480 64 720-16v96H0Z" />
      </svg>
      <div className="absolute inset-0 [background-image:radial-gradient(rgba(30,79,216,0.09)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
    </div>
  );
}

export function CtaPanel({ title = "Got a project? Let's stack it up.", text }: { title?: string; text?: string }) {
  return (
    <section className="section-y">
      <div className="container-x">
        <div data-reveal className="bg-brand relative overflow-hidden rounded-[1.5rem] px-6 py-16 text-center text-white sm:px-12 md:py-20">
          <svg aria-hidden className="orbit pointer-events-none absolute left-1/2 top-1/2 h-[46rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 opacity-60" viewBox="0 0 400 400">
            <ellipse cx="200" cy="200" rx="190" ry="70" fill="none" stroke="#F59E0B" strokeWidth="1.2" strokeDasharray="2 6" transform="rotate(-18 200 200)" />
          </svg>
          <div aria-hidden className="absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:24px_24px]" />
          <div className="relative mx-auto max-w-2xl">
            <p className="eyebrow text-white/80">{site.secondaryTagline}</p>
            <h2 className="text-h2 mt-5 !text-white">{title}</h2>
            <p className="text-lead mt-5 text-white/85">
              {text ?? "Tell us what you want to build, automate or grow. You'll hear back within one working day with honest advice on scope, timeline and cost."}
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link href="/contact" className="btn-light">Start a project <Icon name="arrow" className="h-4 w-4" /></Link>
              {site.booking ? (
                <a href={site.booking} target="_blank" rel="noopener noreferrer" className="btn-outline-light"><Icon name="calendar" className="h-4 w-4" /> Book a 30-min call</a>
              ) : (
                <a href={`mailto:${site.email}`} className="btn-outline-light"><Icon name="mail" className="h-4 w-4" /> {site.email}</a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Faq({ items, dark = false }: { items: { q: string; a: string }[]; dark?: boolean }) {
  return (
    <div className="divide-y divide-silver-300/70 border-y border-silver-300/70">
      {items.map((f) => (
        <details key={f.q} data-reveal className="group py-1">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
            <h3 className={`text-h3 !text-[1.1rem] ${dark ? "!text-white" : ""}`}>{f.q}</h3>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-silver-300 bg-white text-blue-600 transition-transform duration-300 group-open:rotate-45 group-open:border-orange-500 group-open:text-orange-500">
              <Icon name="plus" className="h-4 w-4" />
            </span>
          </summary>
          <p className="max-w-3xl pb-6 pr-12">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
