// Single source of truth for company, contact and SEO details.
// Values marked PLACEHOLDER must be replaced before launch.

export const site = {
  name: "2Stack Technologies",
  legalName: "Two Stack Technologies",
  shortName: "2Stack",
  url: "https://2stacktechnologies.com",
  tagline: "Stack · Innovate · Transform",
  secondaryTagline: "Innovate · Build · Grow",
  description:
    "2Stack Technologies builds AI agents, custom ERP and CRM, SaaS, mobile apps and fast websites, then grows them with SEO and digital marketing. One team, from idea to growth.",
  email: "info@2stacktechnologies.com", // Main inbox (Zoho Mail). Contact form submissions arrive here.
  salesEmail: "sales@2stacktechnologies.com",
  // Free Web3Forms access key (web3forms.com). Public by design; when set, the static site's form uses it instead of FormSubmit.
  web3formsKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "41cccdd9-6a7c-4f8b-aef7-d88fe49efa73", // delivers to twostacktechnologies@outlook.com
  phone: "", // PLACEHOLDER e.g. "+91 00000 00000". Hidden when empty.
  whatsapp: "", // PLACEHOLDER digits only, e.g. "910000000000". Hidden when empty.
  address: {
    locality: "", // PLACEHOLDER city
    region: "", // PLACEHOLDER state
    country: "IN",
    countryName: "India",
  },
  timezone: "IST (GMT+5:30)",
  booking: "", // PLACEHOLDER Calendly or Cal.com link. The "Book a call" button is hidden when empty.
  social: {
    linkedin: "", // PLACEHOLDER
    instagram: "", // PLACEHOLDER
    github: "", // PLACEHOLDER
    x: "", // PLACEHOLDER
  },
  foundingYear: "2026", // PLACEHOLDER: confirm
  locale: "en_IN",
};

/** Team inboxes, shown on the contact page and in the footer. All are Zoho Mail addresses. */
export const emailDirectory = [
  { label: "General enquiries", address: "info@2stacktechnologies.com", note: "Questions about us or our services", schema: "customer service", icon: "mail" },
  { label: "New projects & quotes", address: "sales@2stacktechnologies.com", note: "Scopes, pricing and proposals", schema: "sales", icon: "briefcase" },
  { label: "Client support", address: "support@2stacktechnologies.com", note: "Help with a live project or product", schema: "technical support", icon: "heart" },
  { label: "IT & infrastructure", address: "it@2stacktechnologies.com", note: "Hosting, access, domains and email setup", schema: "IT support", icon: "layers" },
  { label: "Security", address: "security@2stacktechnologies.com", note: "Report a vulnerability or security concern", schema: "security", icon: "shield" },
] as const;

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
] as const;

export const socialLinks = (
  [
    ["LinkedIn", site.social.linkedin],
    ["Instagram", site.social.instagram],
    ["GitHub", site.social.github],
    ["X", site.social.x],
  ] as const
)
  .filter(([, href]) => href)
  .map(([label, href]) => ({ label, href }));

export const absoluteUrl = (path = "/") => new URL(path, site.url).toString();

/**
 * Static hosting (GitHub Pages) serves the site under a sub-path such as /2stacktechnology.
 * next/link adds it automatically; plain asset URLs (next/image strings, manifest) use asset().
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const isStaticExport = process.env.NEXT_PUBLIC_STATIC_EXPORT === "1";
export const asset = (path: string) => `${basePath}${path}`;
