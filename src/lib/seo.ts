import type { Metadata } from "next";
import { absoluteUrl, site, socialLinks } from "@/config/site";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  /** Use the title as-is, without the " | 2Stack Technologies" suffix */
  absoluteTitle?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  /** Set when the route has its own opengraph-image file */
  ownOgImage?: boolean;
};

export function pageMetadata({ title, description, path, absoluteTitle, type = "website", publishedTime, ownOgImage }: PageMeta): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.shortName}`;
  const images = ownOgImage ? undefined : [{ url: "/brand/og-image.jpg", width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: absoluteUrl(path),
      siteName: site.name,
      title: fullTitle,
      description,
      locale: site.locale,
      ...(images ? { images } : {}),
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(images ? { images: images.map((i) => i.url) } : {}),
    },
  };
}

const orgId = `${site.url}/#organization`;

export const organizationSchema = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": orgId,
      name: site.name,
      legalName: site.legalName,
      alternateName: ["Two Stack Technologies", "2Stack"],
      url: site.url,
      logo: absoluteUrl("/brand/logo-mark.png"),
      image: absoluteUrl("/brand/og-image.jpg"),
      description: site.description,
      slogan: site.tagline,
      email: site.email,
      ...(site.phone ? { telephone: site.phone } : {}),
      address: {
        "@type": "PostalAddress",
        addressCountry: site.address.country,
        ...(site.address.locality ? { addressLocality: site.address.locality } : {}),
        ...(site.address.region ? { addressRegion: site.address.region } : {}),
      },
      areaServed: "Worldwide",
      priceRange: "₹₹",
      foundingDate: site.foundingYear,
      contactPoint: [
        { "@type": "ContactPoint", contactType: "sales", email: site.salesEmail, availableLanguage: ["English", "Hindi"] },
        { "@type": "ContactPoint", contactType: "customer support", email: site.email, availableLanguage: ["English", "Hindi"] },
      ],
      ...(socialLinks.length ? { sameAs: socialLinks.map((s) => s.href) } : {}),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      publisher: { "@id": orgId },
      inLanguage: "en-IN",
    },
  ],
});

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: absoluteUrl(it.path),
  })),
});

export const faqSchema = (faqs: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const serviceSchema = (s: { title: string; description: string; path: string; keyword: string }) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: s.title,
  serviceType: s.keyword,
  description: s.description,
  url: absoluteUrl(s.path),
  provider: { "@id": orgId },
  areaServed: "Worldwide",
});

export const articleSchema = (a: { title: string; description: string; path: string; date: string }) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: a.title,
  description: a.description,
  datePublished: a.date,
  dateModified: a.date,
  mainEntityOfPage: absoluteUrl(a.path),
  image: absoluteUrl("/brand/og-image.jpg"),
  author: { "@type": "Organization", name: site.name, url: site.url },
  publisher: { "@id": orgId },
});
