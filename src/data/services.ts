export type IconName =
  | "agent"
  | "erp"
  | "saas"
  | "web"
  | "mobile"
  | "vision"
  | "docs"
  | "cloud"
  | "megaphone";

export type Service = {
  num: string;
  slug: string;
  title: string;
  short: string;
  icon: IconName;
  tech: string[];
  isNew?: boolean;
  seo: { title: string; description: string; keyword: string };
  hero: string;
  intro: string;
  problems: string[];
  deliverables: { title: string; text: string }[];
  process: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  related: string[];
};

const defaultProcess = (build: string, launch: string): Service["process"] => [
  { title: "Discover", text: "A free call to understand the goal, the users and the constraints. You get a written scope and a fixed price." },
  { title: "Design", text: "Flows and screens you can click through before any code is written." },
  { title: "Build", text: build },
  { title: "Launch", text: launch },
  { title: "Grow", text: "Monitoring, support and improvements based on how people actually use it." },
];

export const services: Service[] = [
  {
    num: "01",
    slug: "ai-integration",
    title: "AI agents & integration",
    short: "AI agents that read, decide and act inside the tools your team already uses.",
    icon: "agent",
    tech: ["Python", "FastAPI", "LangChain", "OpenAI", "Claude", "Gemini"],
    seo: {
      title: "AI Agent Development & AI Integration Company",
      description:
        "We build AI agents, RAG assistants and LLM integrations that work inside your ERP, CRM and inbox, with audit logs and human approval.",
      keyword: "AI integration company",
    },
    hero: "AI agents that get real work done",
    intro:
      "We connect large language models to your documents, data and systems, so the routine work gets done automatically. Each step is logged. Anything risky goes to a person for approval.",
    problems: [
      "Your team re-types data from PDFs, emails and invoices into other systems",
      "Answers are buried in documents nobody has time to search",
      "You tried a chatbot, but it can only talk. It can't act",
      "You don't know where AI would actually save time or money",
    ],
    deliverables: [
      { title: "Task agents", text: "Agents that call your APIs to create records, send emails and update ledgers." },
      { title: "RAG knowledge assistants", text: "Answers drawn from your own documents, with a source link for each one." },
      { title: "Chat with your data", text: "Ask questions about your database in plain English and get charts back." },
      { title: "Document understanding", text: "Turn invoices, contracts and forms into structured data." },
      { title: "Guardrails & evaluation", text: "Test sets, cost limits and human-in-the-loop approval steps." },
      { title: "Integrations", text: "Your ERP, CRM, Google Workspace, Slack, WhatsApp and email." },
    ],
    process: defaultProcess("Weekly demos on your own data, with accuracy tracked against a test set.", "A gradual rollout with monitoring, cost dashboards and a fallback to a person."),
    faqs: [
      { q: "Which AI model do you use?", a: "Whichever suits the task and your budget: OpenAI, Anthropic Claude, Google Gemini or an open-source model. The system is built so you can switch models later." },
      { q: "Is our data safe?", a: "We use providers that don't train on your data. We can also host models privately. Access is limited by role, and every action is logged." },
      { q: "What if the AI makes a mistake?", a: "Risky actions, such as payments or deletions, wait for a person to approve them. Every step is recorded so it can be reviewed and reversed." },
      { q: "How long does a first agent take?", a: "A focused agent for one workflow usually reaches production in 3 to 6 weeks." },
    ],
    related: ["automation", "data-vision"],
  },
  {
    num: "02",
    slug: "erp-crm",
    title: "ERP & CRM systems",
    short: "A custom ERP and CRM built around the way your business actually runs.",
    icon: "erp",
    tech: ["Python", "Django", "FastAPI", "PostgreSQL", "React", "Celery & Redis"],
    seo: {
      title: "Custom ERP & CRM Software Development Company",
      description:
        "Custom ERP and CRM development for inventory, billing, sales and reports. Built for your workflows, with fixed-price milestones and full code ownership.",
      keyword: "custom ERP development",
    },
    hero: "An ERP your team will want to use",
    intro:
      "Off-the-shelf software forces your business to fit its screens. We build ERP and CRM systems that fit your process instead, so your team works faster and your data stays in one place.",
    problems: [
      "Data spread across spreadsheets, WhatsApp and three different apps",
      "Generic ERPs that are slow, expensive and full of features you never use",
      "No live view of stock, sales or cash",
      "Manual billing and follow-ups that let revenue slip",
    ],
    deliverables: [
      { title: "Inventory & purchasing", text: "Stock across locations, reorder alerts and supplier management." },
      { title: "Billing & invoicing", text: "GST-ready invoices, recurring billing and payment links." },
      { title: "Sales pipeline & CRM", text: "Leads, deals, follow-ups and a full customer history." },
      { title: "Roles & permissions", text: "Each person sees exactly what their role allows." },
      { title: "Dashboards & reports", text: "Live KPIs and exports for your accountant." },
      { title: "Integrations", text: "Tally, payment gateways, WhatsApp, email and your website." },
    ],
    process: defaultProcess("Module-by-module releases to a staging environment, with your team testing every week.", "Data migration, staff training and a phased switch-over."),
    faqs: [
      { q: "Custom ERP or Odoo/Zoho?", a: "If an off-the-shelf tool fits 90% of your process, we'll tell you so. Custom makes sense when your workflow is what sets you apart or when licence costs keep growing." },
      { q: "Can you migrate our existing data?", a: "Yes. We import from Excel, Tally, old databases and other CRMs, and check the results with you." },
      { q: "Who owns the system?", a: "You do. The code, database and cloud accounts are in your name from day one." },
      { q: "Does it work on mobile?", a: "Yes. Every screen is responsive, and we can add a dedicated mobile app for field teams." },
    ],
    related: ["custom-software", "automation"],
  },
  {
    num: "03",
    slug: "custom-software",
    title: "Custom software & SaaS",
    short: "Web apps, SaaS products, dashboards and APIs, built to scale from day one.",
    icon: "saas",
    tech: ["Next.js", "TypeScript", "React", "FastAPI", "Django REST", "PostgreSQL"],
    seo: {
      title: "SaaS & Custom Software Development Company",
      description:
        "We design and build SaaS products, web apps, dashboards and APIs with Next.js, React, Python and PostgreSQL. From MVP to scale, with fixed-price milestones.",
      keyword: "SaaS development company",
    },
    hero: "From idea to a SaaS product people pay for",
    intro:
      "We turn an idea into a working product. That means a sharp MVP first, then the billing, roles and multi-tenancy, and the performance it needs to grow.",
    problems: [
      "You have a product idea but no technical co-founder",
      "Your MVP was rushed and is now hard to change",
      "Internal tools held together with spreadsheets and scripts",
      "You need an API that partners can rely on",
    ],
    deliverables: [
      { title: "MVP in weeks", text: "The smallest product that proves the idea, ready for real users." },
      { title: "Multi-tenant SaaS", text: "Workspaces, roles, subscriptions and usage billing." },
      { title: "Dashboards & admin", text: "Fast data tables, filters, charts and exports." },
      { title: "APIs & integrations", text: "Documented REST APIs, webhooks and third-party integrations." },
      { title: "Auth & security", text: "SSO, two-factor authentication, audit logs and OWASP best practices." },
      { title: "Scale & performance", text: "Caching, background jobs and monitoring." },
    ],
    process: defaultProcess("Two-week sprints with a live staging link and a demo every week.", "A production deploy with monitoring, backups and a launch checklist."),
    faqs: [
      { q: "How much does an MVP cost?", a: "It depends on scope. After a free discovery call we give you a fixed price for each milestone, so there are no open-ended invoices." },
      { q: "Can you take over an existing codebase?", a: "Yes. We start with a code audit, fix the riskiest parts first and then continue building features." },
      { q: "Which tech stack do you use?", a: "Usually Next.js and TypeScript on the front end, with Python (FastAPI or Django) or Node on the back end and PostgreSQL for data. We fit the stack to the product." },
      { q: "Do you sign an NDA?", a: "Yes, before any detailed discussion if you'd like." },
    ],
    related: ["cloud-devops", "erp-crm"],
  },
  {
    num: "04",
    slug: "websites",
    title: "Websites & portfolios",
    short: "Fast, animated, SEO-ready websites that keep visitors on the page.",
    icon: "web",
    tech: ["Next.js", "React", "Tailwind CSS", "GSAP", "Lenis", "Motion"],
    seo: {
      title: "Website Development Company: Fast, SEO-Ready Websites",
      description:
        "Custom websites and portfolios built with Next.js: fast-loading, animated, mobile-first and SEO-ready, with analytics and contact forms set up. Get a quote.",
      keyword: "website development company",
    },
    hero: "Websites that load fast, rank well and convert",
    intro:
      "Your website is often the first impression a customer gets. We design and build sites that look premium, load in under two seconds and are set up for search from the first deploy.",
    problems: [
      "An outdated site that is slow on mobile",
      "Traffic that doesn't turn into enquiries",
      "A site that doesn't appear on Google for your services",
      "Every small edit needs a developer",
    ],
    deliverables: [
      { title: "Custom design", text: "An original layout and motion built around your brand, not a template." },
      { title: "Performance", text: "Core Web Vitals in the green, optimised images and self-hosted fonts." },
      { title: "Technical SEO", text: "Meta tags, schema markup, a sitemap, Open Graph tags and clean URLs." },
      { title: "Animations", text: "Scroll-driven stories with GSAP, kept smooth and accessible." },
      { title: "CMS option", text: "Edit pages and blog posts yourself, without code." },
      { title: "Analytics & forms", text: "GA4, Search Console, conversion events and lead forms." },
    ],
    process: defaultProcess("Pages built and reviewed on a live preview link.", "Domain, SSL, analytics and Search Console set up on launch day."),
    faqs: [
      { q: "How long does a website take?", a: "A landing page usually takes 1 to 2 weeks and a full business site 3 to 5 weeks, depending on the content." },
      { q: "Will my site be SEO-friendly?", a: "Yes. Technical SEO is part of every build, and our digital marketing team can take care of ongoing rankings." },
      { q: "Can I update the content myself?", a: "Yes. We can connect a headless CMS so you can edit pages and posts." },
      { q: "Do you provide hosting?", a: "We deploy to Vercel or AWS in your own account and set up domains and SSL." },
    ],
    related: ["digital-marketing", "custom-software"],
  },
  {
    num: "05",
    slug: "mobile-apps",
    title: "Mobile apps",
    short: "Android and iOS apps built with React Native: offline-first, fast and ready for the app stores.",
    icon: "mobile",
    tech: ["React Native", "Expo", "TypeScript", "SQLite", "Firebase", "FastAPI"],
    seo: {
      title: "Mobile App Development: Android & iOS Apps",
      description:
        "Cross-platform Android and iOS app development with React Native. Offline-first, fast and ready for the App Store and Play Store, with a backend and admin panel.",
      keyword: "mobile app development company",
    },
    hero: "One codebase, two app stores",
    intro:
      "We build mobile apps that feel native on Android and iOS from a single React Native codebase. They are offline-first where it matters and come with a backend and admin panel.",
    problems: [
      "Customers expect an app, but two native teams cost too much",
      "Field staff work where the internet connection is poor",
      "An existing app that crashes or gets poor reviews",
      "App Store and Play Store releases are confusing",
    ],
    deliverables: [
      { title: "Cross-platform app", text: "Android and iOS from a single TypeScript codebase." },
      { title: "Offline-first", text: "A local database that syncs when the connection returns." },
      { title: "Push & notifications", text: "Targeted, scheduled and transactional notifications." },
      { title: "Payments & auth", text: "UPI and card payments, plus OTP and social login." },
      { title: "Backend & admin", text: "APIs and a dashboard to manage users and content." },
      { title: "Store release", text: "Listings, screenshots and review submission handled for you." },
    ],
    process: defaultProcess("Weekly test builds installed on your own phone.", "Store submission, crash monitoring and over-the-air updates."),
    faqs: [
      { q: "React Native or native?", a: "For most business apps, React Native gives near-native performance at about half the cost. We'll recommend native when an app needs heavy device-level work." },
      { q: "Do you publish the app?", a: "Yes. We handle the developer accounts, listings and review, publishing under your name." },
      { q: "Can the app work offline?", a: "Yes. Data is stored on the device and synced when the device is back online." },
      { q: "Do you maintain apps after launch?", a: "Yes, through a maintenance plan covering operating-system updates, fixes and new features." },
    ],
    related: ["custom-software", "cloud-devops"],
  },
  {
    num: "06",
    slug: "data-vision",
    title: "Data, ML & computer vision",
    short: "Forecasting, analytics and real-time vision: object detection, tracking and inspection.",
    icon: "vision",
    tech: ["Python", "Pandas", "scikit-learn", "YOLOv8", "OpenCV", "MediaPipe"],
    seo: {
      title: "Machine Learning & Computer Vision Development",
      description:
        "Demand forecasting, analytics dashboards and computer vision systems for detection, tracking and inspection. Machine learning that ships to production.",
      keyword: "computer vision development",
    },
    hero: "Turn your data and cameras into decisions",
    intro:
      "We build machine learning that leaves the notebook and runs in production. That includes demand forecasts your buyers trust and camera systems that count, detect and inspect in real time.",
    problems: [
      "Stock-outs and dead stock because forecasting is guesswork",
      "Dashboards nobody trusts or reads",
      "Manual visual inspection that is slow and inconsistent",
      "Data in many places and no single source of truth",
    ],
    deliverables: [
      { title: "Forecasting", text: "Demand, sales and cash-flow forecasts, with confidence ranges." },
      { title: "Analytics dashboards", text: "Clear KPIs from clean, modelled data." },
      { title: "Object detection", text: "YOLO-based detection and counting on live video." },
      { title: "Tracking & pose", text: "People and object tracking, gestures and pose estimation." },
      { title: "Quality inspection", text: "Defect detection on production lines." },
      { title: "Data pipelines", text: "Scheduled ETL that keeps every number current." },
    ],
    process: defaultProcess("A baseline model first, then iterations measured against agreed metrics.", "Deployment to the cloud or an edge device, with drift monitoring."),
    faqs: [
      { q: "How much data do we need?", a: "Less than you might think. We start with what you have and tell you honestly whether it's enough." },
      { q: "Can vision run on a cheap device?", a: "Often, yes. Optimised models can run on a Jetson, a Raspberry Pi or a regular PC with a GPU." },
      { q: "Will we understand the model?", a: "Yes. We document how it works, what it's good at and where it fails." },
      { q: "Do you build the dashboards too?", a: "Yes. The model output goes straight into dashboards or your existing tools." },
    ],
    related: ["ai-integration", "cloud-devops"],
  },
  {
    num: "07",
    slug: "automation",
    title: "Document & workflow automation",
    short: "Reports, decks, invoices and filings generated automatically and formatted correctly every time.",
    icon: "docs",
    tech: ["Python", "python-pptx", "ReportLab", "WeasyPrint", "Celery", "FastAPI"],
    seo: {
      title: "Document & Business Workflow Automation Services",
      description:
        "Automate reports, PowerPoint decks, invoices and repetitive workflows. Branded documents generated from your data in seconds, scheduled and error-free.",
      keyword: "workflow automation services",
    },
    hero: "Stop building the same report every week",
    intro:
      "If someone on your team copies numbers into the same template every week, we can automate it. You get on-brand documents, generated from live data, delivered to the right people on schedule.",
    problems: [
      "Hours spent each week building reports and decks",
      "Copy-paste errors in invoices and client documents",
      "Approvals that sit unseen in someone's inbox",
      "Processes that depend on a single person",
    ],
    deliverables: [
      { title: "Report generation", text: "PDF and Excel reports built from live data." },
      { title: "Deck automation", text: "On-brand PowerPoint decks generated in seconds." },
      { title: "Invoices & documents", text: "Invoices, quotes and certificates with no manual typing." },
      { title: "Approval workflows", text: "Routing, reminders and an audit trail." },
      { title: "Scheduled jobs", text: "Daily, weekly or event-triggered runs." },
      { title: "Email & WhatsApp delivery", text: "Documents sent to the right people automatically." },
    ],
    process: defaultProcess("We automate one document end to end first, then expand.", "Scheduled runs with alerts when anything fails."),
    faqs: [
      { q: "Can you match our existing templates?", a: "Yes. We rebuild your current branded templates so the output looks exactly as it does today." },
      { q: "Where does the data come from?", a: "Your database, spreadsheets, ERP or APIs. We connect directly to wherever it lives." },
      { q: "Is this different from Zapier?", a: "Zapier is great for simple links between apps. We build for complex documents, large volumes and logic that no-code tools struggle with." },
      { q: "How fast is the payback?", a: "Most automations save several hours a week from the first month." },
    ],
    related: ["ai-integration", "erp-crm"],
  },
  {
    num: "08",
    slug: "cloud-devops",
    title: "Cloud & DevOps",
    short: "AWS and Vercel infrastructure, with Docker and CI/CD for releases without downtime.",
    icon: "cloud",
    tech: ["AWS", "Vercel", "Docker", "GitHub Actions", "Nginx", "Linux"],
    seo: {
      title: "Cloud & DevOps Services: AWS, Docker & CI/CD",
      description:
        "Cloud infrastructure on AWS and Vercel, Docker, CI/CD pipelines, monitoring and backups. Ship releases without downtime and keep cloud costs under control.",
      keyword: "DevOps services",
    },
    hero: "Ship every day, without downtime",
    intro:
      "We set up cloud infrastructure that is secure, observable and affordable, with automated pipelines so every release is routine.",
    problems: [
      "Manual deployments that break production",
      "Cloud bills that keep growing",
      "No backups, no monitoring and no alerts",
      "A server that only one person knows how to fix",
    ],
    deliverables: [
      { title: "Cloud setup", text: "AWS or Vercel accounts, networking and IAM done properly." },
      { title: "CI/CD pipelines", text: "Tests and deployments on every push with GitHub Actions." },
      { title: "Containers", text: "Docker images and reproducible environments." },
      { title: "Monitoring & alerts", text: "Uptime, logs, error tracking and on-call alerts." },
      { title: "Backups & recovery", text: "Automated backups with tested restores." },
      { title: "Cost optimisation", text: "Right-sized resources and lower monthly bills." },
    ],
    process: defaultProcess("Infrastructure as code, changed through pull requests.", "Cut-over with a rollback plan and runbooks."),
    faqs: [
      { q: "AWS, Azure or GCP?", a: "We work mostly on AWS and Vercel, and we'll fit the setup to whatever provider you already use." },
      { q: "Can you cut our cloud bill?", a: "Usually, yes. Right-sizing and removing idle resources often save a meaningful share of the bill." },
      { q: "Do you offer ongoing support?", a: "Yes, through monthly plans for monitoring, patching and incident response." },
      { q: "Will we be locked in to you?", a: "No. Everything is documented and lives in your own accounts." },
    ],
    related: ["custom-software", "websites"],
  },
  {
    num: "09",
    slug: "digital-marketing",
    title: "Digital marketing & SEO",
    short: "Get found, get clicks and win customers through SEO, paid ads, social media and content, measured end to end.",
    icon: "megaphone",
    tech: ["Google Search Console", "GA4", "Google Ads", "Meta Ads", "Semrush", "Looker Studio"],
    isNew: true,
    seo: {
      title: "Digital Marketing Agency & SEO Services in India",
      description:
        "SEO, Google Ads, Meta Ads, social media and content marketing from the team that builds your website. Measurable growth with GA4 tracking and monthly reports.",
      keyword: "digital marketing agency",
    },
    hero: "We build it, then we help people find it",
    intro:
      "A great product still needs customers. Our marketing team works next to our engineers, so SEO fixes ship in days, landing pages are built to convert, and every rupee spent can be traced to a lead.",
    problems: [
      "Your website gets little or no traffic from Google",
      "Ad spend with no clear link to sales",
      "Social media posted irregularly, with no strategy behind it",
      "Your marketing agency and web developer blame each other",
    ],
    deliverables: [
      { title: "SEO", text: "Technical audits, keyword strategy, on-page optimisation, link building and local SEO." },
      { title: "Google & Meta Ads", text: "Search, Performance Max, Facebook and Instagram campaigns, with landing-page optimisation." },
      { title: "Social media", text: "Content calendars, creatives, reels and community management." },
      { title: "Content marketing", text: "Blogs, case studies and guides that rank and build trust." },
      { title: "Email marketing", text: "Newsletters and automated sequences that nurture leads." },
      { title: "Analytics & reporting", text: "GA4, conversion tracking and Looker Studio dashboards, with a monthly review." },
    ],
    process: [
      { title: "Audit", text: "A full review of your site, rankings, ads and competitors, with quick wins identified." },
      { title: "Strategy", text: "Target keywords, channels, budget and KPIs agreed in writing." },
      { title: "Execute", text: "Campaigns, content and technical fixes, shipped every week." },
      { title: "Measure", text: "Live dashboards plus a monthly report in plain language." },
      { title: "Grow", text: "Double down on what works and stop what doesn't." },
    ],
    faqs: [
      { q: "How long does SEO take to show results?", a: "Technical fixes can help within weeks. Strong organic growth usually builds over 3 to 6 months. We report progress every month, so you're never guessing." },
      { q: "Do you guarantee first-page rankings?", a: "No honest agency can guarantee them. We commit to clear actions, transparent reporting and steady improvement in traffic and leads." },
      { q: "Can you market a website you didn't build?", a: "Yes. We start with an audit, and our engineers can fix technical issues directly if you give us access." },
      { q: "What budget do we need for ads?", a: "We help you start small, prove the return and then scale. The ad budget is paid directly to Google or Meta and is separate from our fee." },
      { q: "Do you handle local SEO?", a: "Yes, including Google Business Profile optimisation, reviews, local citations and location pages." },
    ],
    related: ["websites", "ai-integration"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
