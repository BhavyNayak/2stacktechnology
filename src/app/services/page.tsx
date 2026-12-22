import Link from "next/link";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { ServiceCard } from "@/components/blocks";
import { CtaPanel, PageHero, SectionHeading } from "@/components/ui";
import { services } from "@/data/services";
import { tiers } from "@/data/content";
import { absoluteUrl } from "@/config/site";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services: AI, ERP, SaaS, Apps, Web & Digital Marketing",
  description:
    "9 services from one team: AI agents, ERP & CRM, SaaS, websites, mobile apps, computer vision, automation, cloud & DevOps, and digital marketing & SEO.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Services", path: "/services" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.title, url: absoluteUrl(`/services/${s.slug}`) })),
        }}
      />
      <PageHero
        eyebrow="Services"
        title={<>Nine services. <span className="text-gradient">One team.</span></>}
        intro="From the first line of code to the first thousand customers. Pick one service or combine several. Either way, you work with a single team that owns the result."
        crumbs={[{ name: "Services", path: "/services" }]}
      />
      <section className="pb-24" aria-labelledby="all-services">
        <h2 id="all-services" className="sr-only">All 9 services</h2>
        <div className="container-x grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => <ServiceCard key={s.slug} s={s} />)}
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="Engagement models" title="Clear scope. Fixed milestones." center />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {tiers.map((t) => (
              <div key={t.name} data-reveal className={`flex flex-col rounded-xl p-7 ${t.featured ? "bg-navy-950 text-blue-100/80" : "card"}`}>
                <h2 className={`font-display text-2xl font-bold ${t.featured ? "!text-white" : ""}`}>{t.name}</h2>
                <p className="mt-2 text-[0.95rem]">{t.for}</p>
                <ul className="mt-6 flex-1 space-y-3 text-[0.93rem]">
                  {t.points.map((p) => (
                    <li key={p} className="flex gap-2.5"><Icon name="check" className={`mt-0.5 h-4 w-4 shrink-0 ${t.featured ? "text-cyan-400" : "text-blue-600"}`} strokeWidth={2.4} />{p}</li>
                  ))}
                </ul>
                <Link href="/contact" className={`${t.featured ? "btn-light" : "btn-ghost"} mt-8 w-full`}>Get a quote</Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaPanel />
    </>
  );
}
