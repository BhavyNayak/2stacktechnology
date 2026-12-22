# Build Prompt: 2Stack Technologies Website

> Paste this whole file into your AI builder or hand it to your developer. Replace every value in `[[double brackets]]` before launch.

---

## ROLE

You are a senior UI/UX design engineer with 15+ years of experience shipping high-converting marketing sites for software companies. You design and build at the same time. You care about type, spacing, motion, accessibility, Core Web Vitals and technical SEO, and you never ship a page that looks like a template.

## MISSION

Design and build the complete production website for **Two Stack Technologies** (short name **2Stack Technologies**), a software, AI and digital marketing company.

Base the information architecture, section order, content depth and engineering quality on **kalkidynamics.com**, our sister company's site. 2Stack must still have its own brand: its own logo, colors, type, copy and voice. **Do not copy KalkiDynamics text word for word.** Rewrite every line in 2Stack's voice.

---

## 1. BRAND SYSTEM (from the logo files in this folder)

### Brand assets
| File | Use |
|---|---|
| `2stack-technologies-3.jpeg` | Primary logo: 3D "2S" mark with the wordmark, on a light background |
| `2stack-technologies-2.jpeg` | Logo variant with the tagline "Innovate • Build • Grow" |
| `2stack-technologies_1.jpeg` | Wide hero/banner artwork with the tagline "Stack • Innovate • Transform". Use it as the Open Graph image source |

Create the following from these files:
- `public/brand/logo-mark.png`: the "2S" mark only, with a transparent background, at 512px and 1024px.
- `public/brand/logo-full.png`: the mark plus "TWO STACK TECHNOLOGIES", transparent.
- `public/brand/og-image.jpg`: 1200×630, cropped from the banner.
- Favicons: `favicon.ico`, `icon.png` (512), `apple-icon.png` (180), all made from the mark.
- A flat, single-color SVG version of the mark for the navbar and footer. The 3D render does not read well at small sizes.

### Taglines
- Primary: **Stack · Innovate · Transform** (hero eyebrow, OG image)
- Secondary: **Innovate · Build · Grow** (footer, closing CTA)

### Color palette (sampled from the logo)
| Token | Hex | Role |
|---|---|---|
| `--navy-950` | `#0A1640` | Wordmark navy. Headings and dark sections |
| `--navy-900` | `#0F1F5C` | Dark surfaces, footer |
| `--blue-600` | `#1E4FD8` | **Primary brand blue** (the "S"). Primary buttons, links |
| `--blue-500` | `#2F6BFF` | Hover state, glows |
| `--cyan-400` | `#38BDF8` | Highlights, the edge of gradients |
| `--violet-600` | `#6D3BEF` | Banner violet. Gradient partner only, never body text |
| `--orange-500` | `#F59E0B` | **Accent** (the orbit ring, the "A" triangle, the cube). Small doses only: one accent per screen |
| `--silver-300` | `#C7CCDA` | The metallic "2". Borders, dividers |
| `--slate-600` | `#475569` | Body text on light backgrounds |
| `--slate-50` | `#F6F7FB` | Page background (a light, cool off-white like the logo backdrop) |
| `--white` | `#FFFFFF` | Cards |

**Signature gradient:** `linear-gradient(135deg, #6D3BEF 0%, #1E4FD8 50%, #38BDF8 100%)`. Use it for the hero background waves, the gradient text on one word of the H1, and the closing CTA panel.

**Accent rule:** orange marks things only (an underline, the orbit-ring decoration, the active step dot). It is never a background fill or a large area.

**Theme:** light by default, to match the logo. Alternate with **dark navy (`#0A1640`) sections** for "What we build" and the closing CTA to create rhythm. All text must meet WCAG AA contrast (4.5:1 for body, 3:1 for large text).

### Typography
The wordmark is a wide geometric sans, with "TECHNOLOGIES" set in widely tracked caps.

- **Display/headings:** `Sora` (600–700), via `next/font/google`. Its geometric, slightly wide forms echo the wordmark.
- **Body/UI:** `Inter` (400/500), via `next/font/google`.
- **Eyebrows/labels:** Inter 500, uppercase, `letter-spacing: 0.24em`, 12–13px. This mirrors "T E C H N O L O G I E S".
- **Code chips:** `JetBrains Mono` 500, 13px.

Fluid type scale (use `clamp()`):
| Style | Size | Line height | Weight |
|---|---|---|---|
| H1 | `clamp(2.5rem, 5.5vw, 4.75rem)` | 1.05 | 700, tracking -0.02em |
| H2 | `clamp(2rem, 3.6vw, 3.25rem)` | 1.1 | 650 |
| H3 | `clamp(1.25rem, 1.6vw, 1.5rem)` | 1.3 | 600 |
| Body L | 1.125rem | 1.65 | 400 |
| Body | 1rem | 1.65 | 400 |
| Small | 0.875rem | 1.5 | 400 |

Limit body text to 68ch.

### Shape, depth and motion
- Radius: 12px for cards, 999px for pill buttons and chips, 20px for large panels.
- Cards: white, with a 1px `--silver-300`/60% border and a soft blue shadow `0 10px 30px -12px rgba(30,79,216,.18)`. On hover, lift by 4px, tint the border blue and show a faint gradient glow.
- A recurring motif of **stacked layers**: the three stacked slabs under the "2S". Use it as section dividers, list bullets and the "How we work" step connector.
- A recurring motif of the **orbit ring**: a thin orange elliptical arc behind the hero mark and the closing CTA.
- Motion: GSAP + ScrollTrigger for scroll reveals (fade and 16px rise, stagger 0.06s), Lenis for smooth scroll, and Motion for micro-interactions. Respect `prefers-reduced-motion` and turn all non-essential motion off when it is set. No layout shift from animations.

---

## 2. TECH STACK (match KalkiDynamics)

- **Next.js 15 (App Router) + React + TypeScript**, with static generation for every page
- **Tailwind CSS v4**, with the palette and type tokens above as theme variables
- **GSAP + ScrollTrigger**, **Lenis**, **Motion** (Framer Motion)
- `next/image` for every image (AVIF/WebP, explicit sizes, priority on the hero image only)
- `next/font` for self-hosted fonts (no layout shift)
- Contact form: a server action or route handler that sends mail through Resend (or SMTP), with zod validation and a honeypot field
- **Vercel** hosting, and Vercel Analytics + Speed Insights, plus GA4 and Google Search Console
- ESLint and Prettier. Lighthouse CI in GitHub Actions

---

## 3. SITE MAP

```
/                          Home
/services                  All 9 services + engagement tiers
/services/[slug]           9 service detail pages
/work                      Case studies with filters
/work/[slug]               Case study detail
/about                     Company, values, team
/insights                  Blog (SEO engine)
/insights/[slug]           Article
/contact                   Form + booking
/privacy, /terms
```

Navbar: Services · Work · About · Insights · **[Start a project]** (primary pill button).
Utility bar above the navbar: email + phone.

---

## 4. THE 9 SERVICES

Services 01–08 mirror KalkiDynamics. **Service 09 is new for 2Stack: Digital Marketing.** Write original descriptions. The tech chips are suggestions.

| # | Service | Slug | One-line promise (write your own) | Tech chips |
|---|---|---|---|---|
| 01 | AI agents & integration | `ai-integration` | Agents that read, decide and act inside your tools | Python, FastAPI, LangChain, OpenAI, Claude, Gemini |
| 02 | ERP & CRM systems | `erp-crm` | ERP/CRM shaped around how your business actually runs | Django, FastAPI, PostgreSQL, React, Celery, Redis |
| 03 | Custom software & SaaS | `custom-software` | Web apps, SaaS, dashboards and APIs built to scale | Next.js, TypeScript, Django REST, PostgreSQL |
| 04 | Websites & portfolios | `websites` | Fast, animated, SEO-ready websites | Next.js, React, GSAP, Lenis, Motion |
| 05 | Mobile apps | `mobile-apps` | Offline-first Android and iOS apps | React Native, TypeScript, SQLite, Firebase |
| 06 | Data, ML & computer vision | `data-vision` | Forecasting, analytics, real-time detection | Pandas, scikit-learn, YOLOv8, OpenCV, MediaPipe |
| 07 | Document & workflow automation | `automation` | Reports, decks and invoices generated automatically | python-pptx, ReportLab, WeasyPrint, Celery |
| 08 | Cloud & DevOps | `cloud-devops` | Infrastructure and CI/CD for zero-downtime releases | AWS, Docker, GitHub Actions, Nginx, Vercel |
| **09** | **Digital marketing & SEO** | `digital-marketing` | **Get found, get clicks, get customers: SEO, paid ads, social and content, measured end to end** | Google Search Console, GA4, Google Ads, Meta Ads, Ahrefs/Semrush, Looker Studio |

**Service 09 detail page** must cover:
- Technical and on-page SEO audits, keyword strategy, local SEO and a Google Business Profile
- Performance marketing: Google Ads and Meta (Facebook/Instagram) Ads, with landing-page CRO
- Social media management and content calendars
- Content marketing and blog production
- Email marketing and automation
- Analytics: GA4, conversion tracking, Looker Studio dashboards, monthly reports
- A tie-in line explaining that 2Stack builds the website *and* markets it, so no hand-off between agencies

**Each service detail page** has the same template: a hero (H1 with the service name and outcome), problems we solve, what we deliver (6 bullets), the tech chips, the process (5 steps), a related case study, a service-specific FAQ (4–5 questions), and a CTA.

---

## 5. HOMEPAGE (section by section)

1. **Utility bar + sticky navbar.** It turns translucent with a backdrop blur after 24px of scroll.
2. **Hero.** Light background with the gradient waves from the banner artwork. Eyebrow: "STACK · INNOVATE · TRANSFORM". H1 (write your own; for example): "Software, AI and marketing, **stacked** to grow your business." Put one gradient word in it. A 2-line subtext naming the services. CTAs: **Start a project** (primary) and **See our work** (ghost). On the right: the 2S mark floating with a slow orbit-ring animation and the icon tiles (cloud, code, gear, database, chart) from the banner as floating glass cards.
3. **Tech marquee.** Two rows scrolling in opposite directions. Pause on hover.
4. **Who we are.** A two-line statement plus 4 stat tiles. **Use only true numbers. Leave `[[stat]]` placeholders where none are known yet. Do not invent figures.**
5. **What we build** (dark navy section). H2: "Nine ways we move your business forward." A 3×3 grid of numbered cards (01–09), each with an icon, title, one line, tech chips and an arrow link. Card 09 gets a small orange "New" chip.
6. **Feature block: AI integration.** An animated flow diagram (input → agent → outputs).
7. **Feature block: Digital marketing (new).** An animated funnel (Search → Click → Visit → Lead → Customer) with the metric labels animating in.
8. **Selected work.** Six cards with category filter chips. **The projects are `[[placeholders]]` until real 2Stack case studies are supplied.**
9. **How we work.** Discover → Design → Build → Launch → Grow, connected by the stacked-layer motif. The line draws in on scroll.
10. **Industries we serve.** An 8-tile grid.
11. **Engagement tiers.** Launch / Build / Partner / **Grow** (a marketing retainer, new).
12. **FAQ.** An accessible accordion (`<details>` or an ARIA disclosure) with 5–6 questions, including "Do you also handle digital marketing?".
13. **Closing CTA** (gradient panel with an orbit ring). H2 plus two buttons: Start a project and Book a 30-minute call.
14. **Footer.** Brand block with the tagline "Innovate · Build · Grow". Columns: **all 9 services** (KalkiDynamics lists only 6 of its 8, so do not repeat that gap), Company, Follow, Contact. Copyright line.

---

## 6. CONTACT AND PLACEHOLDERS

Use these placeholder details until real ones are provided. Keep them in **one config file** (`src/config/site.ts`) so they can be changed in one place:

```ts
export const site = {
  name: "2Stack Technologies",
  legalName: "Two Stack Technologies",
  url: "https://[[www.2stacktechnologies.com]]",
  email: "hello@2stacktechnologies.com",      // placeholder
  salesEmail: "sales@2stacktechnologies.com", // placeholder
  phone: "[[+91 00000 00000]]",
  city: "[[City]]", region: "[[State]]", country: "IN",
  social: { linkedin: "[[url]]", instagram: "[[url]]", github: "[[url]]", x: "[[url]]" },
  booking: "[[calendly url]]",
};
```

Contact form fields: service (a select listing all 9), name\*, email\*, phone/WhatsApp, company, budget (Under ₹50k / ₹50k–₹2L / ₹2L–₹10L / ₹10L+ / Not sure), message\*, and a hidden honeypot. Show inline validation, a success state and an error state.

---

## 7. SEO (build it in from the start)

**Technical**
- One canonical host. Choose `https://www.` or the bare domain and 301-redirect the other. **The sitemap, canonical tags and Open Graph URLs must all use the same host.** KalkiDynamics' sitemap uses `www` while the live site serves without it. Do not repeat that.
- `app/sitemap.ts` (every static page plus every service, work and insight slug, with real `lastModified` dates) and `app/robots.ts`, which points to the sitemap.
- A `metadataBase` and `alternates.canonical` on every page.
- Static generation, no client-only content for anything crawlable, and semantic HTML5 landmarks.
- Core Web Vitals targets: **LCP < 2.0s, CLS < 0.05, INP < 200ms**. Lighthouse ≥ 95 for Performance, Accessibility, Best Practices and SEO.
- A custom 404 page. Descriptive `alt` text on every image. Exactly one H1 per page and no skipped heading levels.

**On-page**
- Title pattern: `{Primary keyword}: {Benefit} | 2Stack Technologies` (50–60 characters).
- A unique meta description per page (140–160 characters) with a call to action.
- Homepage title, for example: `2Stack Technologies | AI, Software & Digital Marketing Company in India`
- Keywords per service page, in the H1, the first 100 words, one H2 and the alt text. Examples: "AI integration company", "custom ERP development", "SaaS development company", "website development company", "React Native app development", "digital marketing agency", "SEO services", plus local variants with `[[City]]`.
- Internal links: each service page links to 2 related services, 1 case study and the contact page.

**Structured data (JSON-LD)**
- `Organization` + `WebSite` (sitewide: logo, sameAs links, contactPoint)
- `ProfessionalService`/`LocalBusiness` (address, areaServed, priceRange)
- `Service` on each of the 9 service pages
- `FAQPage` wherever there is an FAQ
- `BreadcrumbList` on all inner pages
- `Article` on insight posts

**Social**
- Open Graph and Twitter card tags on every page, with the default image made from the banner. Use `opengraph-image.tsx` for dynamic per-page OG images (the page title on the brand gradient).

**Content engine (Insights)**
- Launch with 3 articles, including one on digital marketing (for example: "SEO for new businesses: what to do in the first 90 days").

---

## 8. ACCESSIBILITY AND QUALITY

- WCAG 2.2 AA: a skip-to-content link, visible focus rings (2px `--blue-500` with an offset), keyboard-operable menus and accordions, and an `aria-label` on icon-only buttons.
- A mobile-first responsive layout, tested at 360, 768, 1024, 1440 and 1920px. The mobile menu is a full-screen sheet with a focus trap.
- No lorem ipsum in the final build. Every unknown value is a visible `[[placeholder]]`.
- Never state invented statistics, clients, testimonials or awards.

---

## 9. DELIVERABLES

1. The complete Next.js project in this folder.
2. `src/config/site.ts` as the single source for contact details and SEO details.
3. Processed brand assets in `public/brand/`.
4. A `README.md` covering setup, environment variables (`RESEND_API_KEY`, `NEXT_PUBLIC_GA_ID`), deployment to Vercel and the list of placeholders to replace.
5. A passing `npm run build` and a Lighthouse report.

**Build order:** design tokens → layout shell (navbar and footer) → homepage → services and the 9 detail pages → contact → work, about and insights → SEO layer → motion polish → QA.
