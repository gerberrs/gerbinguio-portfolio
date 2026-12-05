/**
 * Personal details, contact channels, capabilities and bio — the single
 * source of truth for everything on the page that isn't a project or a role.
 */

export const profile = {
  name: "Gerbinguio Victorino",
  shortName: "Gerbinguio",
  role: "CRM & Automation Specialist",
  location: "San Pedro City, Laguna, Philippines",
  availability: "Open to freelance, collaborations, or full-time opportunities.",
  email: "gerbinguio@gmail.com",
  phone: { display: "+63 994 040 1002", href: "tel:+639940401002" },
  resume: "/Victorino-2026-CV.pdf",
  portrait: "/img/gerbinpicture.webp",
  candid: "/img/devPicture.webp",
};

/** What I'm working on right now — shown in the hero. No client names. */
export const currentWork = [
  { title: "GoHighLevel Specialist", detail: "Direct client" },
  { title: "GoHighLevel Builder", detail: "Agency level · Funnels, strategy & media buying" },
  { title: "SEO Content & Claude Skills", detail: "AI advisory firm · Blog, newsletter & AI skills" },
];

export type ProfileLink = { label: string; href: string };

export const profileLinks: ProfileLink[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/gerbinguio-victorino-41a183366/" },
  { label: "GitHub", href: "https://github.com/gerberrs" },
  { label: "OnlineJobs", href: "https://www.onlinejobs.ph/jobseekers/info/4175877" },
  { label: "Facebook", href: "https://facebook.com/gerbinguio.victorino.3" },
];

export type CapabilityGroup = {
  title: string;
  /** Tools I use most — rendered with emphasis. */
  primary: string[];
  items: string[];
};

export const capabilities: CapabilityGroup[] = [
  {
    title: "CRM & Automation",
    primary: ["GoHighLevel"],
    items: [
      "Funnel Building",
      "Pipeline Management",
      "Email Sequences",
      "Mailchimp",
      "WhatsApp Business",
      "Zapier",
      "Zoho CRM",
      "Zoho Campaigns",
      "Zoho Flow",
      "ActiveCampaign",
      "n8n",
      "Website Building",
      "Calendly",
    ],
  },
  {
    title: "Ads & Tracking",
    primary: ["Funnel Strategy", "Meta Pixel"],
    items: [
      "Meta Ads (media buying)",
      "Offer Building",
      "Ad & VSL Script Review",
      "Meta Events Manager",
      "Meta Business Suite",
      "GA4",
      "Google Search Console",
      "GHL Social Planner",
      "A2P 10DLC",
      "Meta Conversions API",
    ],
  },
  {
    title: "AI Development",
    primary: ["Claude Skills"],
    items: [
      "Claude API",
      "AI Agents (tool use)",
      "AI Workflow Design",
      "Prompt Engineering",
      "AI Chatbots (Cloudflare Workers)",
      "AI Voice & Text Agents (GHL)",
    ],
  },
  {
    title: "SEO & Content",
    primary: ["SEO Article Writing"],
    items: ["AEO / GEO", "HTML Newsletters", "Local SEO", "Google Business Profile", "Bing Places", "Schema / JSON-LD"],
  },
  {
    title: "Development",
    primary: ["React.js", "TypeScript"],
    items: ["HTML", "CSS", "JavaScript", "Tailwind", "WordPress", "APIs & Webhooks", "Cloudflare Workers", "Stripe API", "Google Apps Script", "Vite", "GSAP", "MapLibre", "Supabase", "Postgres", "Resend"],
  },
  {
    title: "AI Tools",
    primary: ["Claude AI"],
    items: ["ChatGPT", "Gemini AI", "Claude Code", "Lovable", "HeyGen", "Sendspark", "BabyLoveGrowth"],
  },
  {
    title: "Forms & Data",
    primary: [],
    items: ["Jotform", "Google Sheets", "Google Docs", "GHL Forms"],
  },
  {
    title: "Tools",
    primary: [],
    items: [
      "GitHub",
      "Jira",
      "Notion",
      "Trello",
      "Canva",
      "VSCode",
      "ClickFunnels",
      "Word",
      "PowerPoint",
      "Excel",
      "Antigravity",
      "Wistia",
    ],
  },
];

export const about = [
  "I'm a CRM and Automation Specialist. Most of my day happens inside GoHighLevel, building the funnels, automations and follow-ups behind clients' ads, so the repetitive work runs on its own. AI is a big part of it too: I build custom Claude skills and AI agents, and tools like Claude, ChatGPT, and Gemini are baked into how I design and build.",
  "I graduated in 2025 with a BS in Information Technology. Before tech, I spent almost three years on the service crew at McDonald's while studying full-time. That job taught me more about discipline and staying calm under pressure than any classroom ever did.",
  "I started out as a front-end developer intern, then worked as a junior software engineer, and somewhere along the way I realized automation was the part I actually loved. On the side I build my own products too, like Plano, a hangout planner with an AI agent that plans with you.",
];
