import { JsonLd } from "./JsonLd";
import { PageHero } from "./ui";
import { breadcrumbSchema } from "@/lib/seo";

export function LegalPage({ title, path, updated, sections }: { title: string; path: string; updated: string; sections: { h: string; p: string }[] }) {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: title, path }])} />
      <PageHero eyebrow="Legal" title={title} intro={`Last updated: ${updated}`} crumbs={[{ name: title, path }]} />
      <section className="pb-24">
        <div className="container-x prose-2s max-w-3xl">
          {sections.map((s) => (
            <section key={s.h}>
              <h2>{s.h}</h2>
              <p>{s.p}</p>
            </section>
          ))}
          <p className="mt-10 rounded-xl border border-orange-500/40 bg-orange-500/10 p-4 text-sm">
            This page is a general template. Have it reviewed by a qualified legal adviser before relying on it.
          </p>
        </div>
      </section>
    </>
  );
}
