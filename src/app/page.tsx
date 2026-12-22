import Link from "next/link";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { AgentFlow, HeroVisual, Marquee, MarketingFunnel, ProcessSteps, ServiceCard } from "@/components/blocks";
import { CtaPanel, Eyebrow, Faq, HeroBackdrop, SectionHeading } from "@/components/ui";
import { services } from "@/data/services";
import { homeFaqs, industries, processSteps, showcase, stats, techStack, tiers } from "@/data/content";
import { site } from "@/config/site";
import { faqSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "2Stack Technologies | AI, Software & Digital Marketing Agency",
  absoluteTitle: true,
  description:
    "2Stack Technologies builds AI agents, custom ERP & CRM, SaaS, mobile apps and fast websites, then grows them with SEO and digital marketing.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(homeFaqs)} />

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <HeroBackdrop />
        <div className="container-x relative grid items-center gap-12 pb-20 pt-10 md:pt-16 lg:grid-cols-[1.15fr_1fr] lg:pb-28">
          <div>
            <Eyebrow>Stack · Innovate · Transform</Eyebrow>
            <h1 className="text-h1 mt-6">
              Software, AI and marketing,{" "}
              <span className="text-gradient">stacked</span> to grow your business.
            </h1>
            <p className="text-lead mt-7 max-w-xl">
              2Stack Technologies builds AI agents, custom ERP and CRM systems, SaaS products, mobile apps and fast websites,
              then helps customers find them through SEO and digital marketing. One team, from idea to launch to growth.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">Start a project <Icon name="arrow" className="h-4 w-4" /></Link>
              <Link href="/services" className="btn-ghost">Explore services</Link>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[0.9rem] text-slate-500">
              {["Fixed-price milestones", "You own the code", "Reply within 1 working day"].map((t) => (
                <li key={t} className="flex items-center gap-2"><Icon name="check" className="h-4 w-4 text-orange-500" strokeWidth={2.4} />{t}</li>
              ))}
            </ul>
          </div>
          <HeroVisual />
        </div>
      </section>

      {/* ── Tech marquee ─────────────────────────────────── */}
      <section aria-label="Technology stack" className="border-y border-silver-300/50 bg-white/60 py-8">
        <Marquee items={techStack} />
      </section>

      {/* ── Who we are ───────────────────────────────────── */}
      <section className="section-y">
        <div className="container-x grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <SectionHeading
            eyebrow="Who we are"
            title={<>We turn business problems into <span className="text-gradient">fast, reliable</span> software, and then bring it customers.</>}
            intro="Most companies hire one agency to build and another to market. We do both, so your product, website and growth plan come from one team that shares the same goals."
          />
          <dl className="grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <div key={s.label} data-reveal className="card p-6">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="font-display text-4xl font-bold text-navy-950">{s.value}</span>
                  <span className="mt-2 block text-[0.9rem] leading-snug">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── What we build (dark) ─────────────────────────── */}
      <section className="section-y relative overflow-hidden bg-navy-950" id="services">
        <div aria-hidden className="absolute -right-40 top-0 h-[36rem] w-[36rem] rounded-full bg-blue-600/20 blur-3xl" />
        <div aria-hidden className="absolute -left-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-violet-600/20 blur-3xl" />
        <div className="container-x relative">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              dark
              eyebrow="What we build"
              title="Nine ways we move your business forward."
              intro="Strategy, design, code, AI, cloud and marketing under one roof, so nothing gets lost between agencies."
            />
            <Link href="/services" className="btn-outline-light shrink-0">All services <Icon name="arrow" className="h-4 w-4" /></Link>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => <ServiceCard key={s.slug} s={s} dark />)}
          </div>
        </div>
      </section>

      {/* ── Feature: AI ──────────────────────────────────── */}
      <section className="section-y">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="AI integration"
              title="AI that does the work, not just the talking."
              intro="Our agents read documents, make decisions and act inside your ledger, ERP, CRM and inbox. Every step is logged, and risky ones go to a person for approval."
            />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {["Autonomous task agents", "RAG knowledge assistants", "Chat with your data", "Document automation", "Computer vision", "Guardrails & evaluation"].map((t) => (
                <li key={t} data-reveal className="flex items-center gap-3 font-medium text-navy-950">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-blue-100 text-blue-600"><Icon name="check" className="h-4 w-4" strokeWidth={2.4} /></span>{t}
                </li>
              ))}
            </ul>
            <Link href="/services/ai-integration" className="btn-primary mt-10">AI services <Icon name="arrow" className="h-4 w-4" /></Link>
          </div>
          <div data-reveal><AgentFlow /></div>
        </div>
      </section>

      {/* ── Feature: Digital marketing (new) ─────────────── */}
      <section className="section-y relative overflow-hidden bg-white">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div data-reveal className="order-2 lg:order-1"><MarketingFunnel /></div>
          <div className="order-1 lg:order-2">
            <SectionHeading
              eyebrow="New · Digital marketing"
              title={<>We build it. Then we help people <span className="text-gradient">find it</span>.</>}
              intro="SEO, Google and Meta ads, social media and content, run by the same team that builds your site. Fixes ship in days, landing pages are designed to convert, and every lead is tracked."
            />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {["SEO & local SEO", "Google & Meta Ads", "Social media", "Content marketing", "Email automation", "GA4 dashboards"].map((t) => (
                <li key={t} data-reveal className="flex items-center gap-3 font-medium text-navy-950">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-orange-500/15 text-orange-600"><Icon name="check" className="h-4 w-4" strokeWidth={2.4} /></span>{t}
                </li>
              ))}
            </ul>
            <Link href="/services/digital-marketing" className="btn-primary mt-10">Marketing services <Icon name="arrow" className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      {/* ── What we deliver (example engagements) ────────── */}
      <section className="section-y">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="What we deliver"
              title="Typical engagements, end to end."
              intro="A look at the kind of work we take on in each area. Detailed client case studies are on the way."
            />
            <Link href="/work" className="btn-ghost shrink-0">See our work <Icon name="arrow" className="h-4 w-4" /></Link>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {showcase.map((p) => (
              <Link key={p.title} href={`/services/${p.service}`} data-reveal className="card card-hover group overflow-hidden">
                <div className="bg-brand relative h-36 overflow-hidden">
                  <div aria-hidden className="absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.18)_1px,transparent_1px)] [background-size:18px_18px]" />
                  <div aria-hidden className="absolute bottom-4 left-6 flex flex-col gap-1.5 transition-transform duration-500 group-hover:-translate-y-1">
                    <span className="h-2 w-20 rounded bg-white/90" />
                    <span className="h-2 w-28 rounded bg-white/60" />
                    <span className="h-2 w-14 rounded bg-orange-500" />
                  </div>
                  <span className="absolute right-4 top-4 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur">{p.cat}</span>
                </div>
                <div className="p-6">
                  <h3 className="text-h3">{p.title}</h3>
                  <p className="mt-2 text-[0.95rem]">{p.text}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── How we work ──────────────────────────────────── */}
      <section className="section-y bg-white">
        <div className="container-x">
          <SectionHeading
            eyebrow="How we work"
            title="Clear steps. Weekly progress. No surprises."
            intro="Fixed-price milestones, a staging link from week one, and your code in your own repository the whole time."
          />
          <div className="mt-16"><ProcessSteps steps={processSteps} /></div>
        </div>
      </section>

      {/* ── Industries ───────────────────────────────────── */}
      <section className="section-y">
        <div className="container-x">
          <SectionHeading eyebrow="Industries" title="Built for the businesses that run India and beyond." center />
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((ind, i) => (
              <li key={ind.title} data-reveal className="card card-hover p-6">
                <span className="font-mono text-xs text-orange-600">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-h3 mt-3 !text-[1.1rem]">{ind.title}</h3>
                <p className="mt-2 text-[0.92rem]">{ind.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Engagement tiers ─────────────────────────────── */}
      <section className="section-y bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="Ways to work with us" title="Pick the model that fits your stage." center />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {tiers.map((t) => (
              <div
                key={t.name}
                data-reveal
                className={`relative flex flex-col rounded-xl p-7 ${t.featured ? "bg-navy-950 text-blue-100/80 shadow-[0_30px_60px_-24px_rgba(10,22,64,0.6)]" : "card"}`}
              >
                {t.isNew && <span className="absolute right-5 top-5 rounded-full bg-orange-500 px-2.5 py-0.5 text-[0.7rem] font-bold uppercase tracking-wider text-navy-950">New</span>}
                <h3 className={`font-display text-2xl font-bold ${t.featured ? "!text-white" : ""}`}>{t.name}</h3>
                <p className="mt-2 text-[0.95rem]">{t.for}</p>
                <ul className="mt-6 flex-1 space-y-3 text-[0.93rem]">
                  {t.points.map((p) => (
                    <li key={p} className="flex gap-2.5">
                      <Icon name="check" className={`mt-0.5 h-4 w-4 shrink-0 ${t.featured ? "text-cyan-400" : "text-blue-600"}`} strokeWidth={2.4} />{p}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className={`${t.featured ? "btn-light" : "btn-ghost"} mt-8 w-full`}>Get a quote</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────── */}
      <section className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Questions"
            title="Good to know."
            intro={<>Can&apos;t find your answer? Email <a className="font-semibold text-blue-600 underline-offset-4 hover:underline" href={`mailto:${site.email}`}>{site.email}</a>.</>}
          />
          <Faq items={homeFaqs} />
        </div>
      </section>

      <CtaPanel />
    </>
  );
}
