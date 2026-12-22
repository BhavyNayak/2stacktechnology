import { LegalPage } from "@/components/LegalPage";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Terms of Use", description: "The terms that apply when you use the 2Stack Technologies website.", path: "/terms" });

export default function Terms() {
  return (
    <LegalPage
      title="Terms of Use"
      path="/terms"
      updated="22 December 2026"
      sections={[
        { h: "Using this website", p: `By using ${site.url} you agree to these terms. If you do not agree, please do not use the site.` },
        { h: "Content", p: "The content on this site is for general information only. It is not professional advice and may change without notice." },
        { h: "Intellectual property", p: `The 2Stack Technologies name, logo, design and content belong to ${site.legalName} unless stated otherwise. You may not reuse them without written permission.` },
        { h: "Project engagements", p: "Any client project is governed by a separate written agreement or statement of work, which takes precedence over these terms." },
        { h: "Third-party links", p: "We are not responsible for the content or practices of external websites linked from this site." },
        { h: "Limitation of liability", p: "To the extent permitted by law, we are not liable for any loss arising from use of this website." },
        { h: "Governing law", p: "These terms are governed by the laws of India." },
        { h: "Contact", p: `Questions? Email ${site.email}.` },
      ]}
    />
  );
}
