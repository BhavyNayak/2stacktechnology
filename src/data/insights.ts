export type Article = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO
  readMins: number;
  category: string;
  service: string;
  sections: { h: string; p: string[]; list?: string[] }[];
};

export const articles: Article[] = [
  {
    slug: "seo-for-new-businesses-first-90-days",
    title: "SEO for new businesses: what to do in the first 90 days",
    description:
      "A practical 90-day SEO plan for a new website, covering technical foundations, keywords, local SEO and content, in the order that actually moves rankings.",
    date: "2026-12-15",
    readMins: 6,
    category: "Digital marketing",
    service: "digital-marketing",
    sections: [
      {
        h: "Why the first 90 days matter",
        p: [
          "A new domain starts with no history and no links, and Google barely knows it exists. What you do in the first three months decides whether the site gets crawled, understood and trusted, or ignored for a year.",
          "The good news is that most of the early work is in your control: a clean technical setup, clear pages for each service and a steady publishing rhythm.",
        ],
      },
      {
        h: "Days 1–30: technical foundations",
        p: ["Fix the things that stop Google from crawling and understanding your site before you write a single blog post."],
        list: [
          "Pick one canonical domain (with or without www) and 301-redirect the other",
          "Submit an XML sitemap in Google Search Console and check the coverage report",
          "Give every page one H1, a unique title (50–60 characters) and a meta description",
          "Add Organization, LocalBusiness and FAQ structured data",
          "Get Core Web Vitals into the green: LCP under 2.5s, CLS under 0.1",
        ],
      },
      {
        h: "Days 31–60: pages that match search intent",
        p: [
          "Create one page for each service, written around the phrase a customer would actually type, such as \"custom ERP development\" rather than \"our solutions\". Answer the real questions: cost, timeline, process and proof.",
          "If you serve a city, set up and fully complete your Google Business Profile, and ask your first customers for reviews.",
        ],
      },
      {
        h: "Days 61–90: content and authority",
        p: [
          "Publish two or three in-depth articles a month that answer questions your buyers ask before they buy. Link each article to the relevant service page.",
          "Earn your first links through partner listings, industry directories, guest articles and case studies that other people want to cite.",
        ],
      },
      {
        h: "Measure what matters",
        p: [
          "Track impressions and clicks in Search Console, and leads in GA4. Rankings move slowly; enquiries are the number that pays the bills. Review both every month and keep adjusting.",
        ],
      },
    ],
  },
  {
    slug: "where-ai-agents-pay-off-in-business",
    title: "Where AI agents actually pay off in a business",
    description:
      "AI agents are worth it when they take over repetitive, rule-heavy work, with a person kept in the loop. Here is how to find those workflows and measure the return.",
    date: "2026-12-01",
    readMins: 5,
    category: "AI",
    service: "ai-integration",
    sections: [
      {
        h: "Talking is easy. Acting is where the value is",
        p: [
          "A chatbot that answers questions saves a little time. An agent that reads an invoice, matches it to a purchase order and drafts the ledger entry saves hours every week. The value comes from action, not conversation.",
        ],
      },
      {
        h: "Good first candidates",
        p: ["Look for work that is frequent, follows rules, involves reading documents and is currently done by copying and pasting."],
        list: [
          "Invoice and receipt processing",
          "Sorting support tickets and drafting replies",
          "Qualifying leads and updating the CRM",
          "Reviewing contracts and documents against a checklist",
          "Weekly reporting from several data sources",
        ],
      },
      {
        h: "Keep a person in the loop",
        p: [
          "Let the agent do the reading and drafting, and have a person approve anything that moves money or changes records. Log every step. This is what makes AI safe enough to use in daily operations.",
        ],
      },
      {
        h: "Measure the return",
        p: [
          "Before you build anything, record how long the task takes today and how often errors happen. After launch, compare time saved, accuracy and cost per task. If a workflow can't be measured, it isn't ready to automate.",
        ],
      },
    ],
  },
  {
    slug: "custom-erp-vs-off-the-shelf",
    title: "Custom ERP vs off-the-shelf: how to decide",
    description:
      "When to choose Odoo, Zoho or another off-the-shelf ERP, and when custom ERP software is the better long-term investment. A simple framework for growing businesses.",
    date: "2026-11-18",
    readMins: 5,
    category: "ERP & CRM",
    service: "erp-crm",
    sections: [
      {
        h: "Start with your process, not the software",
        p: [
          "Write down how orders, stock, billing and customer follow-ups actually work today. The right answer depends on how far your process differs from the standard one.",
        ],
      },
      {
        h: "When off-the-shelf wins",
        p: ["Choose an existing product when:"],
        list: [
          "Your workflows are standard for your industry",
          "You need to go live in weeks, not months",
          "Licence costs stay reasonable as your team grows",
        ],
      },
      {
        h: "When custom wins",
        p: ["Custom ERP pays off when:"],
        list: [
          "Your process is part of what sets you apart",
          "You are paying for many modules you don't use",
          "Workarounds and spreadsheets have grown up around the tool",
          "You need deep integrations or AI built into the workflow",
        ],
      },
      {
        h: "A middle path",
        p: [
          "Many businesses start on a standard tool and add custom modules, integrations or a custom front end for the parts that matter most. Choose the option that keeps your data in one place and lets you change later.",
        ],
      },
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
