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
              <div className="flex items-center gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-100 text-blue-600"><Icon name="mail" /></span>
                <h2 className="font-semibold text-navy-950">Email the right team</h2>
              </div>
              <ul className="mt-5 divide-y divide-silver-200">
                {emailDirectory.map((e) => (
                  <li key={e.address} className="py-3 first:pt-0 last:pb-0">
                    <a href={`mailto:${e.address}`} className="group block">
                      <span className="block text-[0.8rem] font-semibold uppercase tracking-wider text-slate-500">{e.label}</span>
                      <span className="block break-all font-semibold text-blue-700 group-hover:underline">{e.address}</span>
                      <span className="block text-[0.9rem]">{e.note}</span>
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
