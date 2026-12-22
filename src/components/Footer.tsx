import Link from "next/link";
import { Logo } from "./Logo";
import { Icon } from "./Icon";
import { services } from "@/data/services";
import { emailDirectory, site, socialLinks } from "@/config/site";

const company = [
  { label: "All services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

const heading = "text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-white";
const link = "text-[0.92rem] text-blue-100/70 transition-colors hover:text-white";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="cv-auto relative overflow-hidden bg-ink text-blue-100/70">
      <div aria-hidden className="aurora aurora-dark opacity-60" />
      <div className="container-x relative">
        {/* Brand and navigation */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-14 lg:grid-cols-12 lg:gap-8">
          <div className="col-span-2 lg:col-span-3">
            <Logo dark />
            <p className="mt-5 max-w-xs text-[0.92rem] leading-relaxed">
              Software, AI and digital marketing, engineered in India for businesses everywhere.
            </p>
            <Link href="/contact" className="btn-light mt-6 !px-5 !py-2.5 !text-[0.92rem]">
              Start a project <Icon name="arrow" className="h-4 w-4" />
            </Link>
            {socialLinks.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-4">
                {socialLinks.map((s) => (
                  <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" className={link}>{s.label}</a></li>
                ))}
              </ul>
            )}
          </div>

          <nav aria-label="Services" className="lg:col-span-3">
            <h2 className={heading}>Services</h2>
            <ul className="mt-4 space-y-2.5">
              {services.map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}`} className={link}>{s.title}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company" className="lg:col-span-2">
            <h2 className={heading}>Company</h2>
            <ul className="mt-4 space-y-2.5">
              {company.map((c) => (
                <li key={c.href}><Link href={c.href} className={link}>{c.label}</Link></li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 lg:col-span-4">
            <h2 className={heading}>Contact</h2>
            <ul className="mt-4 space-y-3.5">
              {emailDirectory.map((e) => (
                <li key={e.address}>
                  <a href={`mailto:${e.address}`} className="group flex items-center gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/[0.06] text-blue-300 ring-1 ring-white/10 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                      <Icon name={e.icon} className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.7rem] font-semibold uppercase tracking-wider text-blue-100/50">{e.label}</span>
                      <span className="block text-[0.85rem] text-blue-100/85 [overflow-wrap:anywhere] group-hover:text-white sm:text-[0.9rem]">{e.address}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-[0.84rem] text-blue-100/50 md:flex-row md:items-center md:justify-between">
          <p>© {year} {site.legalName}. All rights reserved.</p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <li><Link href="/privacy" className="hover:text-white">Privacy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms</Link></li>
            <li className="inline-flex items-center gap-1.5"><Icon name="clock" className="h-3.5 w-3.5" />{site.timezone}</li>
            {site.phone && <li><a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-white">{site.phone}</a></li>}
          </ul>
          <p className="text-orange-500/90">{site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
