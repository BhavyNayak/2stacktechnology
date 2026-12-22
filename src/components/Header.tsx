"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import { Icon } from "./Icon";
import { nav, site } from "@/config/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const sheetRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // Mobile sheet: lock scroll, trap focus, close on Escape
  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    const sheet = sheetRef.current;
    const focusables = () => Array.from(sheet?.querySelectorAll<HTMLElement>("a, button") ?? []);
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === "Tab") {
        const els = focusables();
        const first = els[0], last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      {/* Utility bar */}
      <div className="hidden bg-navy-950 text-[0.8rem] text-blue-100/80 md:block">
        <div className="container-x flex h-9 items-center justify-between">
          <p className="eyebrow !text-[0.66rem] text-blue-100/60">{site.tagline}</p>
          <div className="flex items-center gap-6">
            <a href={`mailto:${site.email}`} className="flex items-center gap-1.5 hover:text-white">
              <Icon name="mail" className="h-3.5 w-3.5" /> {site.email}
            </a>
            {site.phone && (
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex items-center gap-1.5 hover:text-white">
                <Icon name="phone" className="h-3.5 w-3.5" /> {site.phone}
              </a>
            )}
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50">
        <span aria-hidden className="scroll-progress absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-violet-600 via-blue-600 to-orange-500" />
        <div
          className={`transition-[background-color,box-shadow,border-color] duration-500 ${
            scrolled ? "border-b border-silver-300/50 bg-white/85 shadow-[0_10px_30px_-20px_rgba(10,22,64,0.4)] backdrop-blur-md" : "border-b border-transparent"
          }`}
        >
        <div className="container-x flex h-[4.5rem] items-center justify-between">
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`group relative rounded-full px-4 py-2 text-[0.95rem] font-medium transition-colors ${
                  isActive(item.href) ? "text-blue-600" : "text-navy-950 hover:text-blue-600"
                }`}
              >
                {item.label}
                <span className={`absolute inset-x-4 -bottom-0.5 h-0.5 origin-left rounded-full bg-orange-500 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${isActive(item.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/contact" className="btn-primary magnetic hidden !px-5 !py-2.5 sm:inline-flex">
              Start a project <Icon name="arrow" className="btn-arrow h-4 w-4" />
            </Link>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid h-11 w-11 place-items-center rounded-full border border-silver-300 bg-white text-navy-950 lg:hidden"
            >
              <Icon name={open ? "close" : "menu"} />
            </button>
          </div>
        </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        hidden={!open}
        className="fixed inset-0 z-[60] flex flex-col overflow-hidden bg-navy-950 px-6 pb-10 pt-5 text-white lg:hidden"
      >
        <div aria-hidden className="aurora aurora-dark" />
        <div className="relative flex items-center justify-between">
          <Logo dark />
          <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="grid h-11 w-11 place-items-center rounded-full border border-white/20">
            <Icon name="close" />
          </button>
        </div>
        <nav aria-label="Mobile" className="relative mt-12 flex flex-col">
          {[{ label: "Home", href: "/" }, ...nav, { label: "Contact", href: "/contact" }].map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              style={{ "--delay": `${60 * i + 60}ms` } as React.CSSProperties}
              className="fade-up flex items-center justify-between border-b border-white/10 py-4 font-display text-3xl font-semibold"
            >
              {item.label}
              <Icon name="arrow" className="h-5 w-5 text-orange-500" />
            </Link>
          ))}
        </nav>
        <div className="relative mt-auto space-y-4">
          <Link href="/contact" className="btn-light w-full">Start a project</Link>
          <a href={`mailto:${site.email}`} className="block text-center text-blue-100/80">{site.email}</a>
        </div>
      </div>
    </>
  );
}
