# 2Stack Technologies website

Marketing site for **Two Stack Technologies** (https://2stacktechnologies.com).
It is built with Next.js 15 (App Router), TypeScript, Tailwind CSS v4, GSAP + ScrollTrigger, Lenis and Motion, and is deployed on Vercel.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (every page is statically generated)
npm start
```

To rebuild the logo cutouts, favicons and OG image from the source JPEGs in the project root, run `npm run brand`.

## Where things live

| What | File |
|---|---|
| Company name, email, phone, address, socials and booking link | `src/config/site.ts` |
| The 9 services (copy, SEO titles, FAQs, tech) | `src/data/services.ts` |
| Home content: stats, process, industries, tiers, FAQ, example engagements | `src/data/content.ts` |
| Blog articles | `src/data/insights.ts` |
| Colors, fonts, type scale, buttons, cards | `src/app/globals.css` |
| SEO helpers and JSON-LD | `src/lib/seo.ts` |
| Contact form API | `src/app/api/contact/route.ts` |

## Environment variables

Copy `.env.example` to `.env.local` locally, or set these in Vercel → Settings → Environment Variables:

- `RESEND_API_KEY`: needed for the contact form to send email. Without it, the form tells visitors to email you directly.
- `CONTACT_TO_EMAIL`: the inbox that receives enquiries.
- `CONTACT_FROM_EMAIL`: a sender address on a domain verified in Resend.
- `NEXT_PUBLIC_GA_ID`: Google Analytics 4 measurement ID (optional).

## Replace before launch

Search the code for `PLACEHOLDER`.

- [ ] Real mailboxes for `hello@` and `sales@2stacktechnologies.com`
- [ ] Phone/WhatsApp number, city and state (hidden while empty)
- [ ] Social profile URLs (hidden while empty)
- [ ] A Calendly or Cal.com link (the "Book a call" button is hidden while empty)
- [ ] Real case studies on `/work`. The cards there are currently example engagements, clearly labelled as such.
- [ ] Have the Privacy and Terms pages reviewed by a legal adviser

## SEO already in place

- One canonical host (`https://2stacktechnologies.com`). `www` 301-redirects to it in `next.config.ts`, and the canonical tags, sitemap and OG URLs all use the same host.
- `sitemap.xml`, `robots.txt` and the web manifest are generated from the data files, so new services and articles are included automatically.
- A unique title (≤ 60 characters plus the brand suffix) and description for every page. Exactly one H1 per page.
- JSON-LD: Organization + ProfessionalService, WebSite, Service (×9), FAQPage, BreadcrumbList, Article, ItemList and ContactPage.
- Open Graph and Twitter cards. Each service page gets its own generated OG image.
- Self-hosted fonts, `next/image` (AVIF/WebP), static pages, and animations that respect `prefers-reduced-motion`.

## After deploying

1. Add both `2stacktechnologies.com` and `www.2stacktechnologies.com` in Vercel → Domains.
2. Verify the domain in Google Search Console and submit `https://2stacktechnologies.com/sitemap.xml`.
3. Create a Google Business Profile once the address is final.
