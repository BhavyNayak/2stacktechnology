import Link from "next/link";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { CtaPanel, PageHero } from "@/components/ui";
import { articles } from "@/data/insights";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Insights: AI, Software & Digital Marketing Guides",
  description:
    "Practical guides from 2Stack Technologies on AI agents, custom ERP, SaaS, website performance, SEO and digital marketing for growing businesses.",
  path: "/insights",
});

const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default function InsightsPage() {
  const sorted = [...articles].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Insights", path: "/insights" }])} />
      <PageHero
        eyebrow="Insights"
        title={<>Ideas you can <span className="text-gradient">put to work</span>.</>}
        intro="Straightforward guides on AI, software and growth, written by the people who build and market it."
        crumbs={[{ name: "Insights", path: "/insights" }]}
      />
      <section className="pb-24">
        <div className="container-x grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {sorted.map((a) => (
            <Link key={a.slug} href={`/insights/${a.slug}`} data-reveal className="card card-hover group flex flex-col p-7">
              <div className="flex items-center justify-between text-sm">
                <span className="rounded-full bg-blue-100 px-3 py-1 font-semibold text-blue-600">{a.category}</span>
                <span className="text-slate-500">{a.readMins} min read</span>
              </div>
              <h2 className="text-h3 mt-6">{a.title}</h2>
              <p className="mt-3 flex-1 text-[0.95rem]">{a.description}</p>
              <div className="mt-6 flex items-center justify-between text-sm">
                <time dateTime={a.date} className="text-slate-500">{fmt(a.date)}</time>
                <span className="inline-flex items-center gap-1.5 font-semibold text-blue-600">Read <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <CtaPanel />
    </>
  );
}
