import Link from "next/link";
import { Logo } from "./Logo";
import { Icon } from "./Icon";
import { services } from "@/data/services";
import { site, socialLinks } from "@/config/site";

const company = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="cv-auto relative overflow-hidden bg-ink text-blue-100/75">
      <div aria-hidden className="aurora aurora-dark opacity-70" />
      <div aria-hidden className="dot-grid-light absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black)]" />
      <div className="container-x relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1.2fr_0.8fr_0.8fr] lg:py-20">
        <div className="max-w-sm">
          <Logo dark />
          <p className="mt-6 text-[0.95rem] leading-relaxed">
            Software, AI and digital marketing, engineered in India for businesses everywhere.
          </p>
          <p className="eyebrow mt-6 text-orange-500">{site.secondaryTagline}</p>
          <ul className="mt-6 space-y-2.5 text-[0.95rem]">
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 hover:text-white"><Icon name="mail" className="h-4 w-4" />{site.email}</a>
            </li>
            <li>
              <a href={`mailto:${site.salesEmail}`} className="inline-flex items-center gap-2 hover:text-white"><Icon name="briefcase" className="h-4 w-4" />{site.salesEmail}</a>
            </li>
            {site.phone && (
              <li>
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 hover:text-white"><Icon name="phone" className="h-4 w-4" />{site.phone}</a>
              </li>
            )}
            <li className="inline-flex items-center gap-2"><Icon name="clock" className="h-4 w-4" />{site.timezone}</li>
          </ul>
        </div>

        <nav aria-label="Services">
          <h2 className="eyebrow !text-white/90">Services</h2>
          <ul className="mt-5 space-y-2.5 text-[0.95rem]">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-white">{s.title}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <h2 className="eyebrow !text-white/90">Company</h2>
          <ul className="mt-5 space-y-2.5 text-[0.95rem]">
            {company.map((c) => (
              <li key={c.href}><Link href={c.href} className="hover:text-white">{c.label}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="eyebrow !text-white/90">Start here</h2>
          <p className="mt-5 text-[0.95rem]">Tell us what you want to build or grow. We reply within one working day.</p>
          <Link href="/contact" className="btn-light mt-5 !px-5 !py-2.5">Start a project</Link>
          {socialLinks.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-3 text-[0.9rem]">
              {socialLinks.map((s) => (
                <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-white">{s.label}</a></li>
              ))}
            </ul>
          )}
        </div>
      </div>
      {/* Big outlined wordmark: one line, sized to the viewport so it always fits */}
      <div aria-hidden className="container-x relative select-none pb-8">
        <p className="text-outline-light whitespace-nowrap text-center font-display text-[clamp(2.5rem,13vw,10.5rem)] font-bold leading-none tracking-tight">TWO STACK</p>
      </div>
      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col items-start justify-between gap-2 py-6 text-[0.85rem] text-blue-100/55 sm:flex-row sm:items-center">
          <p>© {year} {site.legalName}. All rights reserved.</p>
          <p>{site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
