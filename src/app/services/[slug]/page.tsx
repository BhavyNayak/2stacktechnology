import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { ProcessSteps, ServiceCard } from "@/components/blocks";
import { CtaPanel, Faq, PageHero, SectionHeading } from "@/components/ui";
import { getService, services } from "@/data/services";
import { articles } from "@/data/insights";
import { breadcrumbSchema, faqSchema, pageMetadata, serviceSchema } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) return {};
  return pageMetadata({ title: s.seo.title, description: s.seo.description, path: `/services/${s.slug}`, ownOgImage: true });
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const path = `/services/${s.slug}`;
  const related = s.related.map(getService).filter(Boolean) as NonNullable<ReturnType<typeof getService>>[];
  const article = articles.find((a) => a.service === s.slug);

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Services", path: "/services" }, { name: s.title, path }])} />
      <JsonLd data={serviceSchema({ title: s.title, description: s.seo.description, path, keyword: s.seo.keyword })} />
      <JsonLd data={faqSchema(s.faqs)} />

      <PageHero
        eyebrow={`Service ${s.num}${s.isNew ? " · New" : ""}`}
        title={<>{s.title}<span className="text-gradient mt-3 block pb-1 text-[0.55em] leading-tight">{s.hero}</span></>}
        intro={s.intro}
        crumbs={[{ name: "Services", path: "/services" }, { name: s.title, path }]}
      >
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href={`/contact?service=${s.slug}`} className="btn-primary">Discuss your project <Icon name="arrow" className="h-4 w-4" /></Link>
          <a href="#deliverables" className="btn-ghost">What you get</a>
        </div>
        <ul className="mt-10 flex flex-wrap gap-2" aria-label="Technologies">
          {s.tech.map((t) => <li key={t} className="chip">{t}</li>)}
        </ul>
      </PageHero>

      {/* Problems */}
      <section className="section-y bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading eyebrow="Sound familiar?" title="The problems we solve." />
          <ul className="grid gap-4 sm:grid-cols-2">
            {s.problems.map((p) => (
              <li key={p} data-reveal className="card flex gap-3 p-6">
                <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-orange-500" />
                <span className="font-medium text-navy-950">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Deliverables (dark) */}
      <section id="deliverables" className="section-y relative overflow-hidden bg-navy-950">
        <div aria-hidden className="absolute -right-40 -top-20 h-[32rem] w-[32rem] rounded-full bg-blue-600/20 blur-3xl" />
        <div className="container-x relative">
          <SectionHeading dark eyebrow="What you get" title={`What you get with ${s.title}`} />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {s.deliverables.map((d, i) => (
              <li key={d.title} data-reveal className="rounded-xl border border-white/10 bg-white/[0.04] p-7">
                <span className="font-mono text-sm text-cyan-400">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-h3 mt-4 !text-white">{d.title}</h3>
                <p className="mt-2 text-blue-100/70">{d.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section className="section-y">
        <div className="container-x">
          <SectionHeading eyebrow="Process" title="How the project runs" />
          <div className="mt-16"><ProcessSteps steps={s.process} /></div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-y bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="FAQ" title={`${s.title}: common questions`} />
            {article && (
              <Link href={`/insights/${article.slug}`} data-reveal className="card card-hover mt-10 block p-6">
                <span className="eyebrow text-orange-600">Related reading</span>
                <span className="mt-3 block font-display text-lg font-semibold text-navy-950">{article.title}</span>
                <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-blue-600">Read the article <Icon name="arrow" className="h-4 w-4" /></span>
              </Link>
            )}
          </div>
          <Faq items={s.faqs} />
        </div>
      </section>

      {/* Related */}
      <section className="section-y">
        <div className="container-x">
          <SectionHeading eyebrow="Works well with" title="Related services" />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {related.map((r) => <ServiceCard key={r.slug} s={r} />)}
          </div>
        </div>
      </section>

      <CtaPanel title="Ready to start? Let's scope it together." />
    </>
  );
}
