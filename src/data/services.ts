export type Service = {
  /** Also the card's anchor on /services. */
  slug: string;
  title: string;
  summary: string;
  includes: string[];
  /** Empty to use the first project's picture. */
  cover: string;
  /** Slugs of the projects that show this work. */
  projects: string[];
};

// Content lives in the database (managed from the admin panel). This array is
// the fallback if the DB is unreachable, and seeds an empty table.
export const services: Service[] = [
  {
    slug: "ai-agents",
    title: "AI agents & assistants",
    summary:
      "AI that qualifies leads, sorts your messages and handles routine work, so your team only steps in when it matters.",
    includes: [
      "Lead qualification calls and scoring",
      "WhatsApp and Instagram message handling",
      "Daily briefings and task tracking",
    ],
    cover:
      "https://images.unsplash.com/photo-1611606063065-ee7946f0787a?auto=format&fit=crop&w=1200&q=80",
    projects: ["realtor-ai-crm", "command-deck"],
  },
  {
    slug: "business-software",
    title: "Business software",
    summary:
      "Custom ERP and CRM systems for accounting, sales and daily operations, built around the way you already work.",
    includes: [
      "Accounting, invoicing and reports",
      "Lead and customer management",
      "Purchase orders and printed documents",
    ],
    cover: "/projects/aegis-erp.jpg",
    projects: ["aegis-erp", "realtor-ai-crm", "lpo-estimator"],
  },
  {
    slug: "workflow-automation",
    title: "Workflow automation",
    summary:
      "We automate the checking, tracking and chasing your team does by hand, and alert you the moment something changes.",
    includes: [
      "Website, price and availability monitoring",
      "Email and SMS alerts",
      "Scheduled jobs that run unattended",
    ],
    cover:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
    projects: [
      "goethe-exam-manager",
      "phone-price-tracker",
      "travel-price-tracker",
    ],
  },
  {
    slug: "websites",
    title: "Websites & product catalogs",
    summary:
      "Fast websites your own staff can update, with customer enquiries arriving where you already read them.",
    includes: [
      "Product catalogs and company sites",
      "An admin panel for non-technical staff",
      "WhatsApp and email enquiries",
    ],
    cover: "/projects/networxhub-catalog.png",
    projects: ["networxhub-catalog"],
  },
  {
    slug: "ai-marketing",
    title: "AI marketing tools",
    summary:
      "Describe your business once, then create social posts, sales copy and marketing content whenever you need it.",
    includes: [
      "Content written from your brand profile",
      "Social, sales and marketing copy",
      "A history of everything, ready to reuse",
    ],
    cover: "/projects/growth-agent.jpg",
    projects: ["growth-agent"],
  },
  {
    slug: "security",
    title: "Security checks",
    summary:
      "We scan your code and apps for weaknesses, so you can fix them before someone else finds them.",
    includes: [
      "Code scans for common vulnerabilities",
      "Checks for exposed passwords and keys",
      "AI-driven penetration testing with a report",
    ],
    cover:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80",
    projects: ["security-toolkit"],
  },
];
