"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Icon, type IconKey } from "./Icon";
import { services } from "@/data/services";
import { budgets, contactSchema } from "@/lib/contact-schema";
import { isStaticExport, site } from "@/config/site";

type Errors = Partial<Record<string, string[]>>;

const field = "mt-2 w-full rounded-xl border border-silver-300 bg-white px-4 py-3 text-navy-950 placeholder:text-slate-500/70 transition focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/15 aria-[invalid=true]:border-red-500";
const label = "text-[0.9rem] font-semibold text-navy-950";
// Selectable pill built on a native radio: keyboard, screen readers and form data all work as usual.
const chip =
  "group inline-flex cursor-pointer select-none items-center gap-2 rounded-full border border-silver-300 bg-white px-4 py-2.5 text-[0.9rem] font-medium text-navy-950 transition-all duration-200 hover:-translate-y-px hover:border-blue-400 hover:shadow-[0_6px_16px_-8px_rgba(37,99,235,0.45)] has-[:checked]:border-transparent has-[:checked]:bg-blue-600 has-[:checked]:text-white has-[:checked]:shadow-[0_8px_20px_-8px_rgba(37,99,235,0.7)] has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-blue-500/25";

export function ContactForm() {
  const params = useSearchParams();
  const preset = params.get("service");
  const initialService = services.some((s) => s.slug === preset) ? preset! : services[0].slug;
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState("");
  const [mailto, setMailto] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      setErrors(parsed.error.flatten().fieldErrors);
      const first = Object.keys(parsed.error.flatten().fieldErrors)[0];
      (e.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    setErrors({});
    const d = parsed.data as Record<string, string | undefined>;
    const service = services.find((s) => s.slug === d.service)?.title ?? "Something else";
    const subject = `New enquiry: ${service} from ${d.name}`;
    const fields: Record<string, string> = {
      Name: d.name ?? "", Email: d.email ?? "", Phone: d.phone || "-", Company: d.company || "-",
      Budget: d.budget || "-", Service: service, Message: d.message ?? "", Page: window.location.href,
    };
    // Prepared email the visitor can send themselves if the form service is down.
    setMailto(`mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      Object.entries(fields).filter(([k]) => k !== "Page").map(([k, v]) => `${k}: ${v}`).join("\n"),
    )}`);
    if (isStaticExport) {
      // Static hosting has no server: a form relay emails the message to the info@ inbox.
      // FormData (multipart) is a "simple" CORS request, so the browser skips the slow preflight.
      setStatus("sending");
      const body = new FormData();
      let url: string;
      if (site.web3formsKey) {
        url = "https://api.web3forms.com/submit";
        body.append("access_key", site.web3formsKey);
        body.append("subject", subject);
        body.append("from_name", "2Stack website");
        body.append("replyto", fields.Email);
        body.append("botcheck", d.website ?? "");
      } else {
        url = `https://formsubmit.co/ajax/${site.email}`;
        body.append("_subject", subject);
        body.append("_template", "table");
        body.append("_captcha", "false");
        body.append("_honey", d.website ?? "");
        body.append("_replyto", fields.Email);
      }
      Object.entries(fields).forEach(([k, v]) => body.append(k, v));
      try {
        const res = await fetch(url, { method: "POST", body, headers: { Accept: "application/json" }, signal: AbortSignal.timeout(15000) });
        const json = await res.json().catch(() => ({}));
        if (res.ok && String(json.success) === "true") return setStatus("sent");
        throw new Error(json.message);
      } catch {
        setStatus("error");
        setMessage("Our form couldn't send just now. Use the button below to send the same message from your email app, or write to us directly.");
      }
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data) });
      const json = await res.json();
      if (res.ok && json.ok) {
        setStatus("sent");
      } else {
        setStatus("error");
        setMessage(json.error ?? "Something went wrong.");
        if (json.fields) setErrors(json.fields);
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="card flex flex-col items-center p-10 text-center">
        <span className="bg-brand grid h-16 w-16 place-items-center rounded-full text-white"><Icon name="check" className="h-8 w-8" strokeWidth={2.4} /></span>
        <h2 className="text-h3 mt-6">Thanks! Your message is on its way.</h2>
        <p className="mt-3 max-w-sm">
          We&apos;ll reply within one working day with next steps and honest advice on scope, timeline and cost.
        </p>
      </div>
    );
  }

  const err = (n: string) => errors[n]?.[0];
  const errProps = (n: string) => ({ "aria-invalid": err(n) ? true : undefined, "aria-describedby": err(n) ? `${n}-error` : undefined });
  const ErrMsg = ({ n }: { n: string }) => (err(n) ? <p id={`${n}-error`} className="mt-1.5 text-sm text-red-600">{err(n)}</p> : null);

  return (
    <form onSubmit={onSubmit} noValidate className="card grid gap-5 p-6 sm:grid-cols-2 sm:p-9">
      <fieldset className="sm:col-span-2">
        <legend className={label}>What can we help with?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {[...services.map((s) => ({ value: s.slug, title: s.title, icon: s.icon as IconKey })), { value: "other", title: "Something else", icon: "spark" as IconKey }].map((o) => (
            <label key={o.value} className={chip}>
              <input type="radio" name="service" value={o.value} defaultChecked={o.value === initialService} className="sr-only" />
              <Icon name={o.icon} className="h-4 w-4 shrink-0 text-blue-600 transition-colors group-has-[:checked]:text-white" />
              {o.title}
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor="name" className={label}>Your name <span className="text-orange-600">*</span></label>
        <input id="name" name="name" autoComplete="name" required className={field} {...errProps("name")} />
        <ErrMsg n="name" />
      </div>
      <div>
        <label htmlFor="email" className={label}>Email <span className="text-orange-600">*</span></label>
        <input id="email" name="email" type="email" autoComplete="email" required className={field} {...errProps("email")} />
        <ErrMsg n="email" />
      </div>
      <div>
        <label htmlFor="phone" className={label}>Phone or WhatsApp</label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" className={field} {...errProps("phone")} />
        <ErrMsg n="phone" />
      </div>
      <div>
        <label htmlFor="company" className={label}>Company</label>
        <input id="company" name="company" autoComplete="organization" className={field} />
      </div>
      <fieldset className="sm:col-span-2">
        <legend className={label}>Budget <span className="font-normal text-slate-500">(optional)</span></legend>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
          {budgets.map((b) => (
            <label key={b} className={`${chip} justify-center`}>
              <input type="radio" name="budget" value={b} className="sr-only" />
              {b}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="sm:col-span-2">
        <label htmlFor="message" className={label}>Tell us about the project <span className="text-orange-600">*</span></label>
        <textarea id="message" name="message" rows={5} required placeholder="What do you want to build, automate or grow? Any deadlines?" className={field} {...errProps("message")} />
        <ErrMsg n="message" />
      </div>
      {/* Honeypot */}
      <div aria-hidden className="absolute left-[-9999px]">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {status === "error" && (
        <div role="alert" className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
          <p>{message}</p>
          {mailto && (
            <a href={mailto} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700">
              <Icon name="mail" className="h-4 w-4" /> Email us instead
            </a>
          )}
        </div>
      )}
      <div className="flex flex-col items-start justify-between gap-4 sm:col-span-2 sm:flex-row sm:items-center">
        <p className="text-sm text-slate-500">We reply within one working day. No spam, ever.</p>
        <button type="submit" disabled={status === "sending"} className="btn-primary disabled:opacity-60">
          {status === "sending" ? "Sending…" : <>Send message <Icon name="arrow" className="h-4 w-4" /></>}
        </button>
      </div>
    </form>
  );
}
