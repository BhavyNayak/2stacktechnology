import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/contact-schema";
import { getService } from "@/data/services";
import { site } from "@/config/site";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Please check the form.", fields: parsed.error.flatten().fieldErrors }, { status: 422 });
  }
  const d = parsed.data;
  // Bots fill the hidden field. Pretend success so they don't retry.
  if (d.website) return NextResponse.json({ ok: true });

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.warn("[contact] RESEND_API_KEY not set; submission not delivered:", { ...d, message: d.message.slice(0, 80) });
    return NextResponse.json(
      { ok: false, error: `Our form is being set up. Please email us at ${site.email} and we'll reply within one working day.` },
      { status: 503 },
    );
  }

  const serviceName = d.service === "other" ? "Something else" : getService(d.service)?.title ?? d.service;
  const rows: [string, string | undefined][] = [
    ["Service", serviceName], ["Name", d.name], ["Email", d.email], ["Phone", d.phone], ["Company", d.company], ["Budget", d.budget],
  ];

  try {
    const resend = new Resend(key);
    const { error } = await resend.emails.send({
      from: `${site.name} Website <${process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev"}>`,
      to: [process.env.CONTACT_TO_EMAIL || site.email],
      replyTo: d.email,
      subject: `New enquiry: ${serviceName} from ${d.name}`,
      html: `<h2>New website enquiry</h2><table cellpadding="6">${rows
        .filter(([, v]) => v)
        .map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v!)}</td></tr>`)
        .join("")}</table><p><b>Message</b></p><p style="white-space:pre-wrap">${esc(d.message)}</p>`,
    });
    if (error) throw new Error(error.message);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[contact] send failed", e);
    return NextResponse.json({ ok: false, error: `Something went wrong. Please email ${site.email} directly.` }, { status: 502 });
  }
}
