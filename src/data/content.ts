export const techStack = [
  "Python", "FastAPI", "Django", "React", "Next.js", "TypeScript", "PostgreSQL", "Redis",
  "LangChain", "OpenAI", "Claude", "Gemini", "YOLOv8", "OpenCV", "React Native", "Docker",
  "AWS", "Vercel", "GitHub Actions", "Tailwind CSS", "GSAP", "GA4", "Google Ads", "Meta Ads",
];

// These are statements of how we work, not invented metrics. Replace with real numbers when available.
export const stats = [
  { value: "9", count: 9, label: "Services under one roof, from code to customers" },
  { value: "1", count: 1, label: "Team from idea to launch to growth, with no hand-offs" },
  { value: "100%", count: 100, suffix: "%", label: "Of the code, cloud and domains are owned by you" },
  { value: "IST", label: "India-based, working with clients worldwide" },
];

export const processSteps = [
  { title: "Discover", text: "A free call and a written scope, with a fixed price for each milestone." },
  { title: "Design", text: "Clickable flows and screens, signed off before we build." },
  { title: "Build", text: "Weekly releases to a staging link you can open any time." },
  { title: "Launch", text: "A careful go-live with monitoring, analytics and training." },
  { title: "Grow", text: "SEO, marketing and improvements driven by real usage." },
];

export const industries = [
  { icon: "cart" as const, title: "Retail & D2C brands", text: "Stores, inventory, forecasting and performance marketing." },
  { icon: "finance" as const, title: "Finance, tax & accounting", text: "Document AI, ledgers and compliance workflows." },
  { icon: "heart" as const, title: "Healthcare & wellness", text: "Booking, member management and patient apps." },
  { icon: "food" as const, title: "Restaurants & hospitality", text: "POS analytics, ordering and local SEO." },
  { icon: "cap" as const, title: "Education & EdTech", text: "Learning platforms, apps and lead generation." },
  { icon: "home" as const, title: "Real estate", text: "CRMs, listing sites and ad campaigns." },
  { icon: "factory" as const, title: "Manufacturing", text: "ERP, quality inspection and IoT dashboards." },
  { icon: "briefcase" as const, title: "Professional services", text: "Client portals, automation and websites that rank." },
];

export const tiers = [
  {
    name: "Launch",
    for: "Websites, portfolios and landing pages.",
    points: ["Fixed price and scope", "Custom design, build and launch", "SEO, analytics and forms set up", "1 month of free maintenance"],
  },
  {
    name: "Build",
    for: "ERP, CRM, SaaS, mobile apps and AI systems.",
    points: ["Discovery, then fixed-price milestones", "Weekly releases to staging", "Your repo and cloud from day one", "3 months of maintenance"],
    featured: true,
  },
  {
    name: "Grow",
    for: "SEO, ads, social media and content.",
    points: ["Monthly marketing retainer", "Keyword and channel strategy", "Campaigns and content every week", "Live dashboard and monthly report"],
    isNew: true,
  },
  {
    name: "Partner",
    for: "Ongoing product, AI and growth work.",
    points: ["A dedicated project lead", "Engineering and marketing together", "Priority support", "Long-term upgrades"],
  },
];

export const homeFaqs = [
  {
    q: "What does 2Stack Technologies do?",
    a: "We are a software and digital marketing company. We build AI agents, custom ERP and CRM systems, SaaS products, mobile apps and websites, and we grow them with SEO, paid ads, social media and content.",
  },
  {
    q: "Do you also handle digital marketing?",
    a: "Yes. Digital marketing is our ninth service. Because the same team builds and markets your product, SEO fixes, landing pages and tracking happen fast, with no blame passed between agencies.",
  },
  {
    q: "How much does a project cost?",
    a: "Websites start small and ship in a few weeks. ERP, AI, SaaS and app projects are scoped after a free discovery call and split into fixed-price milestones. Marketing runs on a monthly retainer.",
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes. We work remotely with clients worldwide, and our IST hours overlap with mornings in Europe and the US.",
  },
  {
    q: "Who owns the code and accounts?",
    a: "You do. Repositories, cloud accounts, domains and ad accounts are set up in your name from day one.",
  },
  {
    q: "How quickly will you reply?",
    a: "Within one working day, with honest advice on scope, timeline and cost.",
  },
];

/**
 * Example engagements: what a typical project in each area delivers.
 * These are NOT client case studies. Replace with real projects (and add /work/[slug] pages) when available.
 */
export const showcase = [
  { cat: "AI", art: "invoice" as const, title: "Invoice-to-ledger agent", text: "Reads supplier invoices, checks them against purchase orders and posts entries for approval.", service: "ai-integration" },
  { cat: "ERP & CRM", art: "erp" as const, title: "Multi-branch operations ERP", text: "Inventory, billing, members and staff across locations, with live dashboards.", service: "erp-crm" },
  { cat: "SaaS", art: "saas" as const, title: "Subscription SaaS platform", text: "Workspaces, roles, usage billing and an admin console, ready for scale.", service: "custom-software" },
  { cat: "Marketing", art: "seo" as const, title: "Local SEO & ads launch", text: "Technical SEO, Google Business Profile, a search campaign and a conversion-tracked landing page.", service: "digital-marketing" },
  { cat: "Mobile", art: "mobile" as const, title: "Offline field-sales app", text: "Orders, catalogue and visits that work without signal, synced to the ERP.", service: "mobile-apps" },
  { cat: "Websites", art: "web" as const, title: "Scroll-story product site", text: "An animated product site built with GSAP, with Core Web Vitals in the green.", service: "websites" },
];
