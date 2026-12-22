import { Suspense } from "react";
import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/ui";
import { emailDirectory, site } from "@/config/site";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact: Start a Project or Book a Free Call",
  description:
    "Tell 2Stack Technologies what you want to build, automate or grow. Get a reply within one working day with honest advice on scope, timeline and cost.",
  path: "/contact",
});

export default function ContactPage() {
  const location = [site.address.locality, site.address.region, site.address.countryName].filter(Boolean).join(", ");
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Contact", path: "/contact" }])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ContactPage", name: "Contact 2Stack Technologies", url: `${site.url}/contact` }} />
      <PageHero
        eyebrow="Contact"
        title={<>Let&apos;s <span className="text-gradient">talk</span>.</>}
        intro="Tell us what you want to build, automate or grow. You'll hear back within one working day."
        crumbs={[{ name: "Contact", path: "/contact" }]}
      />
      <section className="pb-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <aside className="space-y-4">
            <div className="card p-6">
              <h2 className="font-semibold text-navy-950">Email the right team</h2>
              <p className="mt-1 text-[0.9rem]">Every inbox is read by a real person on working days.</p>
              <ul className="mt-5 space-y-1">
                {emailDirectory.map((e) => (
                  <li key={e.address}>
                    <a href={`mailto:${e.address}`} className="group -mx-3 flex items-start gap-3.5 rounded-xl px-3 py-2.5 transition-colors hover:bg-blue-50">
                      <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-blue-100 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white"><Icon name={e.icon} className="h-[1.1rem] w-[1.1rem]" /></span>
                      <span className="min-w-0">
                        <span className="block text-[0.78rem] font-semibold uppercase tracking-wider text-slate-500">{e.label}</span>
                        <span className="block break-all font-semibold text-blue-700">{e.address}</span>
                        <span className="block text-[0.88rem] leading-snug">{e.note}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            {site.phone && (
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="card card-hover flex items-start gap-4 p-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-100 text-blue-600"><Icon name="phone" /></span>
                <span><span className="block font-semibold text-navy-950">Phone & WhatsApp</span>{site.phone}</span>
              </a>
            )}
            <div className="card flex items-start gap-4 p-6">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-100 text-blue-600"><Icon name="pin" /></span>
              <span><span className="block font-semibold text-navy-950">Studio</span>{location} · {site.timezone}</span>
            </div>
            {site.booking && (
              <a href={site.booking} target="_blank" rel="noopener noreferrer" className="btn-primary w-full"><Icon name="calendar" className="h-4 w-4" /> Book a 30-min call</a>
            )}
            <div className="bg-brand rounded-xl p-6 text-white">
              <p className="eyebrow text-white/75">What happens next</p>
              <ol className="mt-4 space-y-3 text-[0.95rem]">
                {["We read your brief and reply within one working day", "A free 30-minute discovery call", "A written scope with a fixed price per milestone"].map((t, i) => (
                  <li key={t} className="flex gap-3"><span className="font-mono text-orange-500">{i + 1}.</span>{t}</li>
                ))}
              </ol>
            </div>
          </aside>
          <Suspense fallback={<div className="card h-[36rem]" />}>
            <ContactForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
