import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { ServiceCard } from "@/components/blocks";
import { Breadcrumbs, CtaPanel, Eyebrow, HeroBackdrop } from "@/components/ui";
import { articles, getArticle } from "@/data/insights";
import { getService } from "@/data/services";
import { articleSchema, breadcrumbSchema, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => articles.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: Props) {
  const a = getArticle((await params).slug);
  if (!a) return {};
  return pageMetadata({ title: a.title, description: a.description, path: `/insights/${a.slug}`, type: "article", publishedTime: a.date });
}

export default async function ArticlePage({ params }: Props) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const path = `/insights/${a.slug}`;
  const svc = getService(a.service);
  const more = articles.filter((x) => x.slug !== a.slug).slice(0, 2);

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Insights", path: "/insights" }, { name: a.title, path }])} />
      <JsonLd data={articleSchema({ title: a.title, description: a.description, path, date: a.date })} />
      <article>
        <header className="relative overflow-hidden pb-14 pt-10 md:pt-14">
          <HeroBackdrop />
          <div className="container-x relative max-w-4xl">
            <Breadcrumbs items={[{ name: "Insights", path: "/insights" }, { name: a.category, path }]} />
            <Eyebrow className="mt-10">{a.category}</Eyebrow>
            <h1 className="mt-5 text-[clamp(2.1rem,4.4vw,3.5rem)] font-bold leading-[1.1] tracking-tight">{a.title}</h1>
            <p className="text-lead mt-6">{a.description}</p>
            <p className="mt-6 text-sm text-slate-500">
              <time dateTime={a.date}>{new Date(a.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</time> · {a.readMins} min read · 2Stack Technologies
            </p>
          </div>
        </header>
        <div className="container-x max-w-3xl pb-20">
          <div className="prose-2s">
            {a.sections.map((sec) => (
              <section key={sec.h}>
                <h2>{sec.h}</h2>
                {sec.p.map((p, i) => <p key={i}>{p}</p>)}
                {sec.list && <ul>{sec.list.map((li) => <li key={li}>{li}</li>)}</ul>}
              </section>
            ))}
          </div>
          {svc && (
            <aside className="mt-14">
              <p className="eyebrow mb-4 text-orange-600">Need help with this?</p>
              <ServiceCard s={svc} />
            </aside>
          )}
        </div>
      </article>
      {more.length > 0 && (
        <section className="bg-white py-20">
          <div className="container-x">
            <h2 className="text-h2">Keep reading</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {more.map((m) => (
                <Link key={m.slug} href={`/insights/${m.slug}`} className="card card-hover group p-7">
                  <span className="text-sm font-semibold text-blue-600">{m.category}</span>
                  <h3 className="text-h3 mt-3">{m.title}</h3>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600">Read <Icon name="arrow" className="h-4 w-4" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      <CtaPanel />
    </>
  );
}
