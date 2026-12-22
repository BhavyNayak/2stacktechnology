import Link from "next/link";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { ProjectArt } from "@/components/ProjectArt";
import { CtaPanel, PageHero, SectionHeading } from "@/components/ui";
import { showcase } from "@/data/content";
import { getService } from "@/data/services";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Work: AI, ERP, SaaS, Web & Marketing Projects",
  description:
    "The AI agents, ERP and CRM systems, SaaS products, apps, websites and marketing campaigns 2Stack Technologies delivers, from scope to results.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Work", path: "/work" }])} />
      <PageHero
        eyebrow="Work"
        title={<>Built to ship. <span className="text-gradient">Measured by results.</span></>}
        intro="Detailed client case studies will be published here soon. Until then, these are the kinds of engagements we deliver in each area, and what each one includes."
        crumbs={[{ name: "Work", path: "/work" }]}
      />
      <section className="pb-24">
        <div className="container-x grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {showcase.map((p) => {
            const svc = getService(p.service);
            return (
              <article key={p.title} data-reveal className="card card-hover group flex flex-col overflow-hidden">
                <div className="relative">
                  <ProjectArt kind={p.art} />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">{p.cat}</span>
                    <p className="eyebrow text-orange-600">Example engagement</p>
                  </div>
                  <h2 className="text-h3 mt-3">{p.title}</h2>
                  <p className="mt-2 flex-1 text-[0.95rem]">{p.text}</p>
                  {svc && (
                    <Link href={`/services/${svc.slug}`} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600">
                      {svc.title} <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <section className="section-y bg-white">
        <div className="container-x">
          <SectionHeading
            center
            eyebrow="Your project here"
            title="Want to be our next case study?"
            intro="We take on a small number of projects at a time, so each one gets senior attention from discovery to launch and beyond."
          />
        </div>
      </section>
      <CtaPanel />
    </>
  );
}
