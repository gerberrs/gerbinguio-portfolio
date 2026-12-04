export type CareerRole = {
  slug: string;
  title: string;
  /** Engagement type, e.g. "Freelance". */
  kind?: string;
  /** Employer, only where it's named in my own copy. */
  org?: string;
  period: string;
  description: string;
  tags: string[];
};

export const careerRoles: CareerRole[] = [
  {
    slug: "ghl-agency-builder",
    title: "GoHighLevel Builder",
    kind: "Contract, agency · full time since Oct 2026",
    period: "Aug 2026 to Present",
    description:
      "I build GoHighLevel systems for a GHL agency and its sister paid-acquisition agency. On the agency side I take over build work across 4 active clients and 5 sub-accounts, often extending systems other builders started: an AI voice agent that answers, qualifies, books and live-transfers calls, a live AI sales demo, a lead-scoring diagnostic, inbound webhook integrations, memberships, and Stripe and Square checkouts. On the paid-acquisition side I choose each client's funnel and offer, review their landing pages, ad scripts and VSL scripts, and launch the funnel, Meta Pixel tracking, booking automations and A2P registration, usually in one day. I'm training as a media buyer to run clients' Meta ad accounts, and I trained a junior builder who now handles most day-to-day client builds.",
    tags: ["GoHighLevel", "Voice AI", "AI Extract Data", "Inbound Webhooks", "Memberships", "Square", "HTML/CSS/JS", "SEO", "Meta Pixel", "Snapshots", "Meta Pixel & Conversion Tracking", "A2P 10DLC", "Calendly", "Wistia", "Cloudflare Workers", "Stripe", "Funnel Strategy", "Offer Building", "Ad & VSL Script Review", "Meta Ads"],
  },
  {
    slug: "zoho-specialist",
    title: "Zoho CRM & Automation Specialist + SEO Article Writer",
    kind: "Freelance",
    period: "Apr 2026 to Present",
    description:
      "For an AI advisory firm, I architected a Zoho CRM for 600+ leads around a Lead Status flow, connected Zoho Bookings so every booked call updates the lead and notifies the team, and connected WordPress forms to the CRM through webhooks so every inquiry becomes a tracked lead. Beyond the CRM, I write and edit SEO articles through a 4-pass editing pipeline that checks every statistic against primary sources, optimize each piece for Google and AI answer engines, and design the branded newsletter it ships in. I also build custom Claude skills for the firm's team (articles, newsletters, LinkedIn graphics and video editing), moved its newsletter from Zoho Campaigns to Mailchimp, ran its member survey sends, and report on email results every two weeks.",
    tags: ["Zoho CRM", "Zoho Flow", "Zoho Bookings", "Zoho Campaigns", "API & Webhooks", "WordPress", "SEO", "AEO / GEO", "Claude Skills", "AI Workflow Design", "Mailchimp", "Canva"],
  },
  {
    slug: "ghl-specialist",
    title: "GoHighLevel Specialist",
    kind: "Freelance, direct client",
    period: "Jun 2025 to Present",
    description:
      "I build and run GoHighLevel systems for clients, from websites and funnels to full automation. My biggest ongoing project, since August 2026, is for a UK aesthetics clinic, where I built their membership site with Stripe subscriptions and custom billing dates, an NFC member portal on Cloudflare Workers, automated payment recovery and win-back sequences, consent form automation, and a full booking migration from Ovatu covering 110 services. I also handle domains and DNS, email design, course builds, and troubleshooting broken workflows, and I document every build so clients can maintain it themselves. I also built two Claude-powered AI coaching bots on Cloudflare Workers, WhatsApp automations for aftercare, reviews and rebooking, a multi-page clinic website set up for SEO and AI search (Google reviews 15 to 22 and search clicks up 2.4x within a month), and the clinic's December campaigns, including a 12-day advent calendar. I check every system I've built for this client daily.",
    tags: ["GoHighLevel", "Stripe", "Cloudflare Workers", "Website + Funnel Building", "Automation", "Email Design", "Domain & DNS", "Course Builds", "Custom Code", "Claude API", "WhatsApp Business", "SEO / GEO", "Local SEO", "Google Business Profile", "Vite", "GSAP"],
  },
  {
    slug: "junior-software-engineer",
    title: "Junior Software Engineer",
    period: "Nov 2025 to Feb 2026",
    description:
      "I built an internal SKU Request System used across two companies with 20–25 combined templates. Users upload their list of requested product codes and pick a chain and company; the system looks up each product in the database, pulls its details, and auto-generates the correct template filled with their list. It replaced manual template preparation and data entry with a single upload-and-generate step.",
    tags: ["HTML", "CSS", "TypeScript", "shadcn/ui", "MySQL", "JSON"],
  },
  {
    slug: "frontend-intern",
    title: "Front End Web Developer",
    kind: "Internship",
    period: "Feb 2025 to Jun 2025",
    description:
      "This was my first experience working on a real development team. I converted Figma designs into responsive web pages using React and TypeScript, fixed bugs, and helped implement new features. It was where I learned how software is actually built in a professional environment, from code reviews and Git workflows to collaborating with other developers.",
    tags: ["React", "TypeScript", "Figma", "Jira"],
  },
  {
    slug: "service-crew",
    title: "Service Crew",
    org: "McDonald's",
    period: "Almost 3 Years",
    description:
      "I spent nearly three years working in a fast-paced restaurant environment while studying. The job taught me how to stay organized under pressure, work efficiently with a team, and handle customers during busy shifts. Looking back, it helped build the work ethic and discipline that I carried into my tech career.",
    tags: ["Discipline", "Teamwork", "Customer Service"],
  },
];
export const education = {
  degree: "Bachelor of Science in Information Technology",
  year: "Class of 2025",
};
