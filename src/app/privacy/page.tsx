import { LegalPage } from "@/components/LegalPage";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Privacy Policy", description: "How 2Stack Technologies collects, uses and protects your personal information.", path: "/privacy" });

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy"
      updated="22 December 2026"
      sections={[
        { h: "Who we are", p: `${site.legalName} ("2Stack", "we") operates ${site.url}. This policy explains how we handle personal information when you use our website or contact us.` },
        { h: "What we collect", p: "When you use our contact form we collect your name, email address and, if you choose to give them, your phone number, company, budget range and project details. We also collect anonymous usage data, such as the pages you visit and your device type, through privacy-friendly analytics." },
        { h: "How we use it", p: "We use your details only to reply to your enquiry, prepare proposals and deliver the services you request. We do not sell your personal information." },
        { h: "Cookies and analytics", p: "We use Vercel Analytics and, if it is enabled, Google Analytics 4 to understand how visitors use the site. You can block cookies in your browser settings." },
        { h: "Sharing", p: "We share data only with service providers that help us run the website and deliver email, and only as far as they need it to do so, or when the law requires it." },
        { h: "Retention and security", p: "We keep enquiry data only as long as we need it for the purposes above and protect it with reasonable technical and organisational measures." },
        { h: "Your rights", p: `You can ask to see, correct or delete your personal information at any time by emailing ${site.email}.` },
        { h: "Contact", p: `Questions about this policy? Email ${site.email}.` },
      ]}
    />
  );
}
