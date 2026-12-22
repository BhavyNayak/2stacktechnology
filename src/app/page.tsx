import Link from "next/link";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { ProjectArt } from "@/components/ProjectArt";
import { AgentFlow, HeroVisual, KineticMarquee, Marquee, MarketingFunnel, ServicesBento, StickyProcess } from "@/components/blocks";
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

const lines = [["Software,", "AI"], ["&", "marketing,"], ["stacked", "for"], ["@rotator"]];
const rotating = ["growth.", "scale.", "speed.", "results."];

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(homeFaqs)} />

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <HeroBackdrop live />
        <div className="container-x relative grid items-center gap-10 pb-20 pt-10 md:pt-14 lg:grid-cols-[1.15fr_1fr] lg:pb-24">
          <div>
            <div className="fade-up"><Eyebrow>Stack · Innovate · Transform</Eyebrow></div>
            {/* Fixed lines: the headline is always 4 lines in any font, so a late font swap can't shift the layout */}
            <h1 className="text-display mt-7" aria-label="Software, AI and marketing, stacked for growth.">
              <span aria-hidden>
                {lines.map((line, li) => (
                  <span key={li} className="block whitespace-nowrap">
                    {line.map((w, wi) => {
                      const i = lines.slice(0, li).flat().length + wi;
                      return (
                        <span key={wi} className="word-rise mr-[0.22em] last:mr-0">
                          <span style={{ "--i": i } as React.CSSProperties} className={w === "stacked" ? "text-gradient" : ""}>
                            {w === "@rotator" ? (
                              <span className="rotator">
                                {rotating.map((r, ri) => (
                                  <span key={r} style={{ "--i": ri } as React.CSSProperties} className={ri % 2 ? "text-orange-500" : "text-blue-600"}>{r}</span>
                                ))}
                              </span>
                            ) : w}
                          </span>
                        </span>
                      );
                    })}
                  </span>
                ))}
              </span>
            </h1>
            <p className="text-lead rise-in mt-7 max-w-xl" style={{ "--delay": "300ms" } as React.CSSProperties}>
              We build AI agents, ERP and CRM systems, SaaS products, mobile apps and fast websites, then bring you customers
              with SEO and digital marketing. One team, from idea to launch to growth.
            </p>
            <div className="fade-up mt-9 flex flex-wrap gap-3" style={{ "--delay": "550ms" } as React.CSSProperties}>
              <Link href="/contact" className="btn-primary magnetic">Start a project <Icon name="arrow" className="btn-arrow h-4 w-4" /></Link>
              <Link href="/services" className="btn-ghost magnetic">Explore services</Link>
            </div>
            <ul className="fade-up mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[0.9rem] text-slate-500" style={{ "--delay": "650ms" } as React.CSSProperties}>
              {["Fixed-price milestones", "You own the code", "Reply within 1 working day"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-orange-500/15 text-orange-600"><Icon name="check" className="h-3 w-3" strokeWidth={3} /></span>{t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rise-in" style={{ "--delay": "150ms" } as React.CSSProperties}>
            <HeroVisual />
          </div>
        </div>
      </section>

      {/* ── Tech marquee ─────────────────────────────────── */}
      <section aria-label="Technology stack" className="border-y border-silver-300/50 bg-white/70 py-7">
        <p className="eyebrow mb-5 text-center text-slate-500">The stack we ship with</p>
        <Marquee items={techStack} />
      </section>

      {/* ── Who we are ───────────────────────────────────── */}
      <section className="section-y cv-auto">
        <div className="container-x grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <SectionHeading
            eyebrow="Who we are"
            title={<>Two stacks. <span className="text-gradient">One team.</span></>}
            intro="Every growing business runs on a technology stack and a growth stack. Most hire one agency for each. We build and market under one roof, so your product, website and growth plan share the same goals and the same people."
          />
          <dl className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <div key={s.label} data-reveal className={`spotlight card p-6 ${i === 0 ? "bg-navy-950 !border-navy-950" : ""}`}>
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span
                    {...("count" in s ? { "data-count": s.count, "data-suffix": "suffix" in s ? s.suffix : "" } : {})}
                    className={`font-display text-[2.6rem] font-bold leading-none ${i === 0 ? "text-gradient-light" : "text-navy-950"}`}
                  >
                    {s.value}
                  </span>
                  <span className={`mt-3 block text-[0.9rem] leading-snug ${i === 0 ? "text-blue-100/70" : ""}`}>{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── What we build (dark bento) ───────────────────── */}
      <section className="cv-auto relative overflow-hidden bg-ink pb-10 pt-[clamp(4.5rem,9vw,8rem)]" id="services">
        <HeroBackdrop dark />
        <div className="container-x relative">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              dark
              eyebrow="What we build"
              title={<>Nine ways we move your <span className="text-gradient-light">business forward.</span></>}
              intro="Strategy, design, code, AI, cloud and marketing under one roof, so nothing gets lost between agencies."
            />
            <Link href="/services" className="btn-outline-light magnetic shrink-0">All services <Icon name="arrow" className="h-4 w-4" /></Link>
          </div>
          <div className="mt-14"><ServicesBento services={services} /></div>
        </div>
        <div className="relative mt-16"><KineticMarquee dark words={["AI Agents", "ERP & CRM", "SaaS", "Websites", "Mobile Apps", "Cloud", "Digital Marketing"]} /></div>
      </section>

      {/* ── Feature: AI ──────────────────────────────────── */}
      <section className="section-y cv-auto">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="AI integration"
              title={<>AI that does the work, <span className="text-gradient">not just the talking.</span></>}
              intro="Our agents read documents, make decisions and act inside your ledger, ERP, CRM and inbox. Every step is logged, and risky ones go to a person for approval."
            />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {["Autonomous task agents", "RAG knowledge assistants", "Chat with your data", "Document automation", "Computer vision", "Guardrails & evaluation"].map((t) => (
                <li key={t} data-reveal className="flex items-center gap-3 font-medium text-navy-950">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-blue-50 text-blue-600 ring-1 ring-blue-100"><Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.6} /></span>{t}
                </li>
              ))}
            </ul>
            <Link href="/services/ai-integration" className="btn-primary magnetic mt-10">AI services <Icon name="arrow" className="btn-arrow h-4 w-4" /></Link>
          </div>
          <div data-reveal="scale"><AgentFlow /></div>
        </div>
      </section>

      {/* ── Feature: Digital marketing (new) ─────────────── */}
      <section className="section-y cv-auto relative overflow-hidden bg-white">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div data-reveal="scale" className="order-2 lg:order-1"><MarketingFunnel /></div>
          <div className="order-1 lg:order-2">
            <SectionHeading
              eyebrow="New · Digital marketing"
              title={<>We build it. Then we help people <span className="text-gradient">find it.</span></>}
              intro="SEO, Google and Meta ads, social media and content, run by the same team that builds your site. Fixes ship in days, landing pages are designed to convert, and every lead is tracked."
            />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {["SEO & local SEO", "Google & Meta Ads", "Social media", "Content marketing", "Email automation", "GA4 dashboards"].map((t) => (
                <li key={t} data-reveal className="flex items-center gap-3 font-medium text-navy-950">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-orange-500/12 text-orange-600 ring-1 ring-orange-500/20"><Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.6} /></span>{t}
                </li>
              ))}
            </ul>
            <Link href="/services/digital-marketing" className="btn-primary magnetic mt-10">Marketing services <Icon name="arrow" className="btn-arrow h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      {/* ── What we deliver (illustrated engagements) ────── */}
      <section className="section-y cv-auto">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="What we deliver"
              title={<>Typical engagements, <span className="text-gradient">end to end.</span></>}
              intro="The kind of work we take on in each area. Detailed client case studies are on the way."
            />
            <Link href="/work" className="btn-ghost magnetic shrink-0">See our work <Icon name="arrow" className="h-4 w-4" /></Link>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {showcase.map((p) => (
              <Link key={p.title} href={`/services/${p.service}`} data-reveal className="card card-hover group flex flex-col overflow-hidden">
                <div className="relative">
                  <ProjectArt kind={p.art} />
                  <span className="absolute left-4 top-4 rounded-full border border-white/80 bg-white/80 px-3 py-1 text-xs font-semibold text-navy-950">{p.cat}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-h3">{p.title}</h3>
                  <p className="mt-2 flex-1 text-[0.95rem]">{p.text}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-600">
                    View service <Icon name="arrow" className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── How we work (sticky scroll) ──────────────────── */}
      <section className="section-y bg-white">
        <div className="container-x">
          <StickyProcess
            steps={processSteps}
            heading={
              <>
                <SectionHeading
                  eyebrow="How we work"
                  title={<>Clear steps. Weekly progress. <span className="text-gradient">No surprises.</span></>}
                  intro="Fixed-price milestones, a staging link from week one, and your code in your own repository the whole time."
                />
                <Link href="/contact" className="btn-primary magnetic mt-9">Book a discovery call <Icon name="arrow" className="btn-arrow h-4 w-4" /></Link>
              </>
            }
          />
        </div>
      </section>

      {/* ── Industries ───────────────────────────────────── */}
      <section className="section-y cv-auto">
        <div className="container-x">
          <SectionHeading eyebrow="Industries" title={<>Built for the businesses that <span className="text-gradient">run India and beyond.</span></>} center />
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((ind) => (
              <li key={ind.title} data-reveal className="spotlight card card-hover group p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-600 ring-1 ring-blue-100 transition-colors duration-500 group-hover:bg-blue-600 group-hover:text-white">
                  <Icon name={ind.icon} className="h-5 w-5" />
                </span>
                <h3 className="text-h3 mt-5 !text-[1.08rem]">{ind.title}</h3>
                <p className="mt-2 text-[0.92rem]">{ind.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Engagement tiers ─────────────────────────────── */}
      <section className="section-y cv-auto bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="Ways to work with us" title={<>Pick the model that <span className="text-gradient">fits your stage.</span></>} center />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {tiers.map((t) => (
              <div
                key={t.name}
                data-reveal
                className={`relative flex flex-col rounded-2xl p-7 ${t.featured ? "border-spin bg-ink text-blue-100/80 shadow-[0_30px_60px_-24px_rgba(10,22,64,0.6)]" : "card spotlight"}`}
              >
                {t.featured && <span className="absolute right-5 top-5 rounded-full bg-white/10 px-2.5 py-0.5 text-[0.68rem] font-bold uppercase tracking-wider text-cyan-400">Popular</span>}
                {t.isNew && <span className="absolute right-5 top-5 rounded-full bg-orange-500 px-2.5 py-0.5 text-[0.68rem] font-bold uppercase tracking-wider text-navy-950">New</span>}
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
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Questions"
              title="Good to know."
              intro={<>Can&apos;t find your answer? Email <a className="font-semibold text-blue-600 underline-offset-4 hover:underline" href={`mailto:${site.email}`}>{site.email}</a>.</>}
            />
          </div>
          <Faq items={homeFaqs} />
        </div>
      </section>

      <CtaPanel />
    </>
  );
}
