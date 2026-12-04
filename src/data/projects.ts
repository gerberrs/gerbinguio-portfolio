export type SlideLink = {
  label: string;
  url: string;
};

export type CaseStudySlide = {
  title: string;
  content: string;
  images?: string[];
  highlights?: string[];
  impact?: string;
  links?: SlideLink[];
};

/**
 * How much room a project gets on the page. The Work section composes
 * layouts from this (one featured, alternating rows, then a compact grid) —
 * change a tier here rather than reordering JSX.
 */
export type ProjectTier = "featured" | "selected" | "compact";

export type Project = {
  slug: string;
  /** Display name used in headings on the page. */
  name: string;
  /** Full title, used in the case-study dialog. */
  title: string;
  tier: ProjectTier;
  type: string;
  description: string;
  image: string;
  /** Visuals for the on-page composition (falls back to `image`). */
  gallery?: { src: string; alt: string }[];
  /** My role on the project, as stated in my career history. */
  role?: string;
  /** Client / setting, as described in the project copy. */
  context?: string;
  period?: string;
  /** A short ordered sequence (lead stages, a Zap chain…) shown as a flow. */
  flow?: { label: string; steps: string[] };
  tech: string[];
  link?: string;
  /** Label for `link` in the case study. Defaults to "Visit live site". */
  linkLabel?: string;
  /** Case-study intro, when it should differ from the home-card `description`. */
  intro?: string;
  /** Overrides for the case-study section labels ("What I automated", "Business impact"). */
  labels?: { highlights?: string; impact?: string };
  /** Home-card "Outcome" line. Falls back to the first slide's impact. */
  outcome?: string;
  caseStudy?: CaseStudySlide[];
};

export const projects: Project[] = [
  {
    slug: "neya-clinic",
    name: "The Neya Clinic",
    title: "Full Business System: The Neya Clinic",
    tier: "featured",
    role: "Freelance GoHighLevel specialist",
    context: "UK aesthetics clinic & its owner's coaching brand",
    period: "Aug 2026 to ongoing",
    gallery: [{ src: "/img/neya-innercircle.webp", alt: "The NEYA Inner Circle membership sales page" }],
    type: "Membership Program, Coaching Offer, Live Event, Online Course & Booking System",
    description:
      "An ongoing build for a UK aesthetics clinic and its owner's coaching brand, since August 2026. Nine builds with one goal: taking manual, repetitive work off the owner's plate. A membership program with custom billing dates, a coaching offer checkout, a live event sequence, an online course, a booking system migrated off Ovatu, AI coaching chatbots, WhatsApp automation, a new clinic website set up for Google and AI search, and seasonal campaigns. Built on GoHighLevel, Stripe, and Cloudflare Workers.",
    image: "/img/neya-cover.webp",
    tech: ["GoHighLevel", "Stripe API", "Cloudflare Workers", "JavaScript", "HTML Email", "Services v2", "Workflows", "NFC", "Claude API", "WhatsApp Business", "Google Apps Script", "Schema / SEO", "GEO", "Vite", "Tailwind", "GSAP", "JSON-LD", "Google Business Profile", "Search Console", "Local SEO"],
    link: "https://theneyaclinic.co.uk",
    outcome:
      "The owner never onboards a member, chases a declined card, or adjusts a subscription by hand. Members are billed on the day that suits their payday, which makes it easier to say yes and keep paying. Since the new site and review automations went live, Google reviews went from 15 to 22. In Search Console, last 28 days vs the 28 days before, clicks went from 9 to 22 and impressions from 536 to 1,500+.",
    caseStudy: [
      {
        title: "The NEYA Inner Circle",
        content:
          "A three-tier membership program (Smooth Skin Society, Tox Club, Savings Club) with a custom sales page and checkout, moved off a MailerLite landing page. What makes it unique: members choose their own billing date (1st, 15th, or 25th), something neither GHL nor Stripe supports natively. I built it with a custom JavaScript Payday Selector and a Cloudflare Worker that talks to the Stripe API directly.",
        images: ["/img/neya-innercircle.webp", "/img/neya-order.webp"],
        highlights: [
          "Instant onboarding: every new member automatically gets the welcome email, WhatsApp group invite, T&Cs, and membership guide",
          "Billing dates lock themselves: a webhook sets each Stripe subscription to the member's chosen day, with no manual Stripe edits",
          "Failed payments trigger a Day 0, 3, and 7 recovery sequence that stops the moment the card is fixed; cancellations get a goodbye and a Day 30 win-back email",
          "Each member's NFC card portal link generates itself from a Stripe/GHL lookup, with no per-member setup",
          "The owner gets an instant alert on every join, payment issue, and cancellation",
          "New members' portal links are logged automatically into the team's membership tracker (GHL webhook to Google Apps Script), so staff never copy links by hand",
          "A duplicate-subscription race condition (a failed first attempt firing the cancellation flow before the successful retry lands) is handled with a short wait and re-check, so members are never wrongly marked as cancelled",
        ],
        impact:
          "The owner never onboards a member, chases a declined card, or adjusts a subscription by hand. Members are billed on the day that suits their payday, which makes it easier to say yes and keep paying.",
        links: [
          { label: "Inner Circle sales page", url: "https://theneyaclinic.co.uk/inner-circle" },
        ],
      },
      {
        title: "Coaching Offers: The Revenue Sprint & The Messy Middle",
        content:
          "A founding-cohort coaching offer for the owner's coaching brand. I took over a broken funnel from a previous freelancer and rebuilt the checkout as a native GHL product (£97, with a £249 compare-at price), since GHL's Stripe import doesn't support one-time prices. The same funnel setup was later reused for The Messy Middle: Black Friday Edition, a £19.99 one-week challenge with a WhatsApp group and an AI business bot, a 4-email buyer sequence and abandoned checkout recovery.",
        images: ["/img/neya-sprint-sales.webp", "/img/neya-sprint.webp"],
        highlights: [
          "Self-serve checkout with Klarna and Clearpay built in, so customers can pay in full or split the cost",
          "Limited-quantity setting caps the founding cohort automatically",
          "Recovered the funnel's domain after a sub-account split took it offline",
          "Buyers get instant access to a Claude-powered Sprint Coach bot, linked straight from their emails (see AI Coaching Bots)",
          "The Messy Middle challenge sold 13 places through this checkout",
        ],
        impact:
          "A broken sales funnel became a working checkout with no manual invoicing or payment plans. Buyers get instant answers from the Sprint Coach bot instead of waiting for the owner to reply to every question.",
        links: [
          { label: "Revenue Sprint sales page", url: "https://staceyellenaesthetics.co.uk/revenue-sprint" },
        ],
      },
      {
        title: "Confidence Day",
        content:
          "An in-person practitioner training day for the coaching brand, co-run with a partner brand and limited to 10 places at £249, with Clearpay and Klarna available. I built the event funnel, checked it live before launch, and designed the event's branding and colour palette.",
        images: ["/img/neya-confidence-day.webp"],
        highlights: [
          "An 8-email sequence (welcome plus a full follow-up series) sent automatically to every attendee",
          "The Revenue Sprint offer is promoted automatically inside the event's email channels",
          "Clearpay and Klarna at checkout for the £249 ticket",
        ],
        impact:
          "Nothing had to be written or sent by hand around the event, and every attendee was introduced to the next paid offer without anyone copying and pasting between campaigns.",
        links: [
          { label: "Confidence Day page", url: "https://staceyellenaesthetics.co.uk/confidence-day-page" },
        ],
      },
      {
        title: "The Membership Builder",
        content:
          "A £39 self-led course for salon, clinic, and aesthetics owners: a custom sales page and checkout, 7 core modules plus a bonus module, and lifetime access with no drip. The build is complete and launches once the course content is ready.",
        images: ["/img/neya-membership-builder.webp"],
        highlights: [
          "Buying the course or the £9 Launch Plan order bump automatically tags the buyer and delivers the right material",
          "The Launch Plan is offered at checkout, on the thank-you page, in the welcome email, and inside the course, but only to people who haven't bought it",
          "A standalone checkout catches buyers who skipped the bump",
          "A CTA slot is reserved in the bonus module for a future done-for-you upsell",
          "A pre-launch waitlist (opt-in page, thank-you page, its own pipeline, confirmation email and an instant alert to the owner)",
        ],
        impact:
          "A product that sells and delivers itself: no manual sending of modules or materials, and every buyer sees the upsell at four natural points without any follow-up from the owner.",
        links: [
          { label: "Membership Builder sales page", url: "https://staceyellenaesthetics.co.uk/membership-builder" },
        ],
      },
      {
        title: "Booking Page",
        content:
          "Migrated the clinic's booking system off Ovatu, a closed platform with no API, webhooks, or bulk export. All 110 services across 13 categories were audited by hand and rebuilt natively in GHL across two practitioners, with a new booking page that has category browsing and multi-service booking. Booking went live in GHL on 12 Oct 2026 and Ovatu was shut down.",
        images: ["/img/neya-booking.webp"],
        highlights: [
          "Google reviews went from 15 to 22 in under a month once review requests started going out automatically",
          "A £50 deposit or full payment is taken automatically at booking on about 87 services, with Klarna and Clearpay",
          "Every booking triggers one of 13 workflows that email the exact consent form for that treatment (108 of 110 services)",
          "A Google review request goes out by email the day after an appointment, once per client",
          "Every booking fills a \"Next Appointment\" field that clears itself on cancel or after the visit, so staff see who's booked at a glance",
          "Anti-wrinkle clients get an automatic rebooking reminder by email and WhatsApp at 10 weeks, unless they've already rebooked",
          "Each consent workflow has a guard so the same form never sends twice, plus a one-tag resend for staff",
          "Staff use a status flip (Unconfirmed to Confirmed) as a checkpoint for package and session redemptions",
        ],
        impact:
          "No more chasing deposits, manually emailing consent forms after each booking, or remembering to message clients when it's time to rebook. Consent forms went from fully manual and error-prone to exactly right every time.",
        links: [
          { label: "Booking page", url: "https://theneyaclinic.co.uk" },
        ],
      },
      {
        title: "WhatsApp Automation",
        content:
          "Connected the clinic's existing WhatsApp Business number to GHL without changing numbers, so the team keeps chatting from the same app while automations run alongside it. Before writing any message, I studied the owner's real client texts so every template sounds like her, not a brochure.",
        // TODO(screenshot): WhatsApp aftercare check-in message → images: ["/img/neya-whatsapp.webp"]
        highlights: [
          "A 48-hour aftercare check-in with tap-to-reply buttons: \"All good\" sends a Google review request, \"I have a question\" alerts the team",
          "Anti-wrinkle clients get a friendly rebooking nudge at 70 days, with a booking link",
          "A membership offer goes to recent clients two weeks after their visit",
          "Cancelled bookings get a follow-up, and STOP replies are handled automatically",
          "Meta-approved templates for utility and marketing messages, with opt-out lines on every marketing message",
          "A one-off WhatsApp catch-up campaign reached clients who were already due for a top-up when the automations went live",
        ],
        impact:
          "Aftercare, reviews and rebooking happen on their own in the owner's voice, on the channel her clients already use.",
      },
      {
        title: "AI Coaching Bots",
        content:
          "Two AI coaching chatbots for the owner's coaching brand: a Business Clarity bot for new leads and a Sprint Coach bot for paying buyers. The originals were OpenAI custom GPTs, which retire in December 2026. I rebuilt both on Claude, running on a Cloudflare Worker with custom chat pages on the brand's own site, so the owner owns the experience instead of renting it.",
        // TODO(screenshot): AI bot chat page → images: ["/img/neya-ai-bot.webp"]
        highlights: [
          "Access is controlled by GHL tags: free leads, course buyers and challenge buyers each get the right bot, with end dates for time-limited access",
          "Free leads opt in with name and email before chatting, so every conversation starts as a contact in GHL",
          "Chat history is saved per person, so returning users pick up where they left off",
          "Usage caps per audience keep AI costs predictable",
          "Buyer emails link straight to the bot, with no login or extra account",
          "Fixed a regional API block by pinning where the Worker runs",
        ],
        impact:
          "Leads and buyers get coaching answers any time of day without waiting on the owner, and the bots run on the brand's own site instead of a third-party platform that was shutting them down.",
      },
      {
        title: "Clinic Website, SEO & GEO",
        content:
          "A multi-page clinic website on theneyaclinic.co.uk, built inside GHL and designed to look premium, not templated: a homepage, nine treatment pages (non-surgical facelift, Radiesse, laser hair removal, lines and wrinkles, microneedling, dermal fillers, skin boosters, laser facials, laser tattoo removal), a reviews page and a Christmas packages page. I built the pages with my own Vite, Tailwind and GSAP starter, compiled into one code block per page so they run inside GHL's page builder.",
        // TODO(screenshot): new clinic homepage → images: ["/img/neya-website.webp"]
        highlights: [
          "Search impressions up 2.8x (536 to 1,500+) and clicks up 2.4x (9 to 22) in 28 days, with the clinic now appearing for non-brand searches like \"lip fillers near me\"",
          "Business schema (JSON-LD) with services, opening hours, address, booking link and areas served",
          "XML sitemap and llms.txt (a summary of the clinic for AI search tools), verified live",
          "Every treatment page has its own FAQ section with FAQPage schema",
          "A reviews page with 14 real Google reviews, word for word, with its own schema",
          "Google Search Console verified, sitemap submitted, every new page sent for indexing at launch",
          "Google Business Profile managed, with the same name, address and phone on Bing Places and Yell (which also feeds Apple, Alexa and Microsoft)",
          "Copy written to UK advertising rules for aesthetics: no toxin names anywhere public, no promised results",
        ],
        impact:
          "The clinic went from a single holding page to a full website with a page for every main treatment, and in Search Console, last 28 days vs the 28 days before, clicks went from 9 to 22 and impressions from 536 to 1,500+.",
        links: [
          { label: "theneyaclinic.co.uk", url: "https://theneyaclinic.co.uk" },
        ],
      },
      {
        title: "Christmas & Seasonal Campaigns",
        content:
          "The clinic's December marketing, built to run on its own through the owner's Christmas break: a Christmas packages page, a 12-door advent calendar, weekly emails and gift vouchers.",
        highlights: [
          "A 12-door advent calendar: one email a day, 13 to 24 December, each with its own offer and a discount code that only works for 24 hours, all scheduled in advance",
          "Christmas offers and a site banner that switch on and off by date (live 20 November, gone after 31 December), so nobody has to remember to take them down",
          "A reusable branded HTML email design for the clinic's weekly emails, sent to the full client list on a fixed December schedule",
          "Gift vouchers sold online (three amounts, expiry built in)",
          "A Christmas packages page with three seasonal bundles linked straight to booking",
        ],
        impact:
          "A full month of promotions runs without the owner touching anything, and every offer turns itself off on time.",
      },
    ],
  },
  {
    slug: "lead-flow-ops",
    name: "Lead Flow Ops",
    title: "Contract GHL Builder: Lead Flow Ops",
    tier: "selected",
    role: "Contract GoHighLevel builder",
    context: "GHL agency · 4 clients, 5 sub-accounts",
    gallery: [
      { src: "/img/lfo-rrg.webp", alt: "Revenue Restoration Group website" },
      { src: "/img/lfo-gottfried.webp", alt: "Gottfried Marketing custom ordering site" },
    ],
    type: "AI Voice Agent, Webhooks, Memberships, Checkouts & Custom Front-End",
    description:
      "Contract GoHighLevel builder for a GHL agency, taking over build work across 4 active clients and 5 sub-accounts: a roofing revenue recovery agency, a tax deed investing education company, a print shop and psychology membership site with the same owner, and a roof care product brand. The work spans AI, automation, integrations, memberships, payments, and custom front-end, often built on top of systems other people started. I trained a junior builder who now runs the day-to-day builds for most of the agency's clients; I review the finished work and handle the client hand-offs.",
    image: "/img/lfo-cover.webp",
    tech: ["GoHighLevel", "Voice AI", "AI Extract Data", "Inbound Webhooks", "Workflows", "Memberships", "Square", "HTML", "CSS", "JavaScript", "SEO", "Meta Pixel", "Cloudflare Workers", "Stripe API", "HeyGen", "Sendspark", "Social Planner", "AI Agents", "GHL Blogs", "Private Integrations"],
    caseStudy: [
      {
        title: "Revenue Restoration Group: AI Voice Agent",
        content:
          "A US agency that helps roofing companies recover lost revenue. I built an AI voice agent in GHL that answers the main line, qualifies callers, books roof inspections, live-transfers hot leads, and handles after-hours calls. What makes it unique: GHL's Voice AI can't write to dropdown fields, so I added an AI transcript-classification step that turns every call into clean, structured CRM data.",
        images: ["/img/lfo-rrg.webp"],
        highlights: [
          "Every call's transcript is classified with AI Extract Data into standardized outcome fields for reporting and routing",
          "5 escalation workflows handle callbacks, urgent leads, failed transfers, errors, and opt-outs automatically",
          "When the agent can't answer from its knowledge base, a workflow creates a follow-up task for a human",
          "3 existing follow-up workflows (missed call, speed-to-lead, no-show) now have the AI call the lead first",
          "Shut down a live robocall campaign on the main line with spam protection and Number Intelligence, without blocking real callers",
        ],
        impact:
          "Every inbound call gets answered, qualified, and routed, day or night, and each one lands in the CRM as structured data instead of a raw transcript someone has to read.",
        links: [
          { label: "revenuerestorationgroup.com", url: "https://revenuerestorationgroup.com" },
        ],
      },
      {
        title: "Revenue Restoration Group: Integrations, Website & QA",
        content:
          "I connected two outside tools to GHL through inbound webhooks, then shipped a full revisions pass across the 8-page website and 5-page Revenue Leak Calculator funnel, with SEO, conversion tracking, and live QA.",
        images: ["/img/lfo-rrg-calculator.webp"],
        highlights: [
          "An AI lead-sourcing tool now drops scored, tagged leads into the CRM through 4-branch routing (qualified, disqualified, needs review, none)",
          "A personalized-video tool writes each lead's video link back onto the right contact",
          "Fixed a stale field mapping, a dropdown that was silently rejecting values, and a trigger with no contact attached, then backfilled 30 affected leads",
          "A 4-email outreach sequence sends only Monday to Friday during business hours",
          "SEO and Open Graph on 9 pages (45 fields), plus Meta Pixel lead events on calculator completions and booked assessments",
        ],
        impact:
          "Leads from outside tools arrive complete and routed with no manual entry. My QA pass caught 3 live bugs before the client saw them, including a page still serving a placeholder case study and a page showing an internal phone number.",
        links: [
          { label: "Revenue Leak Calculator", url: "https://revenuerestorationgroup.com/funnel-calculator" },
        ],
      },
      {
        title: "Revenue Restoration Group: Sales Demo & Lead Diagnostic",
        content:
          "Two tools the agency uses to sell and qualify: a live demo it runs on sales calls, and a diagnostic that scores every lead before the call.",
        // TODO(screenshot): demo pipeline or calculator results page → images: ["/img/lfo-rrg-demo.webp"]
        highlights: [
          "A live \"Proof Machine\" sales demo: a prospect calls a demo number and misses, an AI text agent replies, an AI voice agent calls back, the lead lands in a demo pipeline, and a cleanup step resets it for the next demo. It passed the client's live QA",
          "The Revenue Leak Calculator now runs a 13-question diagnostic that scores each lead as high, medium or low readiness",
          "The results page plays an AI avatar video (HeyGen) explaining the findings",
          "The sales rep's booking email includes an assessment brief built from the lead's answers",
          "45 social posts scheduled in GHL Social Planner, plus 6 comment-keyword workflows that reply and DM the calculator link on Facebook and Instagram",
        ],
        impact:
          "The agency can show prospects the system working live on a call, and every booked lead arrives already scored and summarized for the rep.",
      },
      {
        title: "The Tax Deed Collective: Ads Funnel, Membership Onboarding & Trials",
        content:
          "An online education company that teaches tax deed investing. New members were getting a pile of conflicting login and onboarding emails from inherited workflows. I traced every send, cleaned it up without breaking course access, and built out the tier system around it. The client later moved to the agency's paid-ads service, where I kept building his funnel and follow-ups.",
        images: ["/img/lfo-tdc.webp"],
        highlights: [
          "Traced 7 extra sends across 3 inherited workflows and paused them, keeping the one \"duplicate\" that was actually the password-setup link",
          "Per-tier welcome emails, so each membership level gets the right first message",
          "An automated tier trial system that grants access and ends trials on its own",
          "VIP purchase routing, workflow fixes, and a portal link migration",
          "A booking widget on the sales page so prospects can book a call directly",
          "A new ads funnel: lead form to webhook to booking page, with automatic reminders for the sales rep's calls, a nurture for people who don't book, and a step that stops follow-ups once someone books",
          "A warm list reactivation campaign to 695 past contacts, with 21% and 25% open rates on the first two emails",
          "Bounce cleanup and list hygiene before every send",
          "Instant alerts for Facebook Instant Form leads: these skip website-form workflows, so I added a workflow on the lead form trigger that emails the team each new lead the moment it comes in, unblocking the ads launch the same night",
          "Checked the dedicated sending domain's warmup stage and daily limits before planning a cold email campaign",
        ],
        impact:
          "New members now get 3 clean emails per purchase instead of a pile of conflicting instructions, and trials run without anyone granting or revoking access by hand. Ad leads now go straight to a booked call with the sales rep.",
        links: [
          { label: "Tax Deed 101 page", url: "https://course.thetaxdeedcollective.com/tdc-101" },
        ],
      },
      {
        title: "Gottfried Marketing + USPsychology: Ordering Wizard & Member Access",
        content:
          "Two brands with the same owner: a custom print and apparel shop and a psychology membership organization. What makes it unique: a custom HTML/JS ordering wizard that runs inside GHL, shows a live total and sends the customer to a Stripe checkout for that exact amount through a Cloudflare Worker, since GHL forms can't take a calculated total.",
        images: ["/img/lfo-gottfried.webp", "/img/lfo-uspsychology.webp"],
        highlights: [
          "Customers order custom shirts in 3 guided steps with a live price, using real color catalogs from 9 supplier PDFs",
          "Every paid order arrives with the garment, color, and notes attached, with no back-and-forth to confirm details",
          "A combined checkout for shirts and magnets",
          "A Cloudflare Worker creates each Stripe Checkout session with the exact order total and the order details attached",
          "Fixed the member login on the membership site and a checkout that was mishandling free access codes",
        ],
        impact:
          "Custom orders went from a quote-and-email process to a self-serve flow that captures everything the shop needs to print, and members can get into what they paid for.",
        links: [
          { label: "gottfriedmarketing.com", url: "https://gottfriedmarketing.com" },
          { label: "USPsychology membership", url: "https://uspsychology.com/membership" },
        ],
      },
      {
        title: "Roof Sauce: Dealer Program & Dealer Hub",
        content:
          "A roof rejuvenation product brand. I built a paid solar dealer program with a custom sales page matched to the existing site, a recurring Square checkout tied to a members-only area, and a password-gated hub where dealers download their resources.",
        images: ["/img/lfo-roofsauce.webp", "/img/lfo-roofsauce-dealer.webp"],
        highlights: [
          "A subscription checkout on Square that grants access to the dealer area automatically",
          "A password-gated Dealer Hub with one-click resource downloads",
          "Fixed two platform bugs along the way: ignored noindex tags and blocked cross-domain downloads",
          "Website work across the brand: mobile navigation, SEO, blog, footer, Terms, pricing, and the dealer page",
          "Facebook lead forms mapped into GHL, with an automatic follow-up email that sends dealers to the booking section",
          "A GHL blog on the brand's main domain, launched by republishing an existing long-form article with a canonical link back to the original, so it doesn't count as duplicate content",
          "An AI SEO tool (BabyLoveGrowth) now publishes new articles to the blog automatically, connected through a least-privilege Private Integration with only the 7 blog scopes it needs",
        ],
        impact:
          "The brand gets a recurring-revenue dealer program ready to launch, and dealers already have a self-serve home for their resources, with no one emailing files to each new dealer. New SEO articles now publish to the brand's own blog on their own.",
        links: [
          { label: "roofsauce.com", url: "https://roofsauce.com" },
          { label: "Dealer program", url: "https://roofsauce.com/roof-rejuvenation-dealer-program" },
        ],
      },
    ],
  },
  {
    slug: "legendary-acquisition",
    name: "Legendary Acquisition",
    title: "Contract GHL Builder · Legendary Acquisition",
    tier: "selected",
    role: "GoHighLevel builder, funnel strategy & media buying",
    context: "Paid acquisition agency · 6 client launches",
    period: "Sept 2026 to ongoing",
    type: "VSL Funnels, Meta Pixel Tracking, Booking Automations & A2P for Paid-Traffic Launches",
    description:
      "The ads side of the same agency group. Its clients run Meta ads to a VSL funnel that books sales calls. I build everything after the ad: the funnel, the tracking, the booking and every follow-up. Since December I also own the strategy side: picking the funnel type, shaping the offer, and reviewing landing pages, ad scripts and VSL scripts before anything goes live. I'm also training as a media buyer to run clients' Meta ad accounts. I've launched clients across agencies, consultants, coaches and online education.",
    gallery: [{ src: "/img/la-cover.webp", alt: "Legendary Acquisition demo landing page" }],
    image: "/img/la-cover.webp",
    tech: ["GoHighLevel", "Snapshots", "Meta Pixel", "Conversion Tracking", "Calendly", "Wistia", "A2P 10DLC", "Workflows", "Inbound Webhooks", "HTML/CSS/JS", "Funnel Strategy", "Offer Building", "Ad & VSL Script Review", "Meta Ads", "Media Buying", "Quiz Funnels", "GHL Calendars", "Vercel", "Meta Marketing API", "Google sign-in"],
    caseStudy: [
      {
        title: "Funnel Strategy, Offers & Scripts",
        content:
          "Before anything is built, I decide how each client should sell: which funnel type fits their offer and ad spend, what the offer says, and whether the page and scripts will convert. Every page, ad script and VSL script goes through the same review checklist before launch.",
        highlights: [
          "Pick the funnel type per client: VSL call funnel, lead form then booking, instant form to booking, quiz then booking, or straight to booking, based on the offer and daily spend",
          "Build offers in proven shapes (\"X outcome in Y time without Z\") with guarantees only on what we control",
          "Review ad scripts for a clear audience callout, a short pain point, the offer and one CTA, with no AI clichés or numbers the viewer might not match",
          "Review VSL scripts: under 3 minutes, opening with results, plain language",
          "Check every landing page: one CTA, booking button visible on a phone without scrolling, headline matching the ad, the audience's own words",
        ],
        impact:
          "Clients launch with a funnel and offer chosen for their situation instead of a one-size template, and nothing goes live without passing the same checklist.",
      },
      {
        title: "Media Buying",
        content:
          "Training as a media buyer for the agency's Meta ad accounts, with the first client account handed to me after the training. I studied the full 33-module internal course and work from its playbook.",
        highlights: [
          "Read every account with the same kill / watch / good thresholds for CPM, click-through rate, booking rate and cost per booked call",
          "Diagnose where a funnel breaks in order: the ad, the audience, the page, the show rate, or creative fatigue",
          "Set target cost per call before launch from the client's price and margin",
          "Campaign setup rules: one ad set while a new pixel learns, optimizing for booked calls, Audience Network off, no automatic creative tweaks",
        ],
        impact:
          "Ad decisions are made the same day, on the numbers, and every paused ad gets a replacement so spend never sits idle.",
      },
      {
        title: "Launch System & Agency Snapshot",
        content:
          "Every new client is built from a reusable GHL snapshot I maintain: funnels, forms, calendars, legal pages and 8 workflows already wired together. The goal is speed: onboard, build and send one review request on day one.",
        // TODO(screenshot): workflow canvas → images: ["/img/la-workflows.webp"]
        highlights: [
          "8 snapshot workflows: pre-call value emails, pre-call SMS reminders, a 26-week nurture, no-show recovery, cancellation recovery, missed call text back, lead form intake and won onboarding",
          "Custom values fill in each client's business info, booking links and email copy in one place",
          "One booking calendar per client, so no-shows and cancels rebook through the same reminders",
          "A per-client launch checklist tracks every task from intake to launch",
        ],
        impact:
          "A new client's full system is built and ready for review in one pass instead of piece by piece over a week.",
      },
      {
        title: "VSL Funnels",
        content:
          "Each client gets a funnel matched to their brand: a VSL landing page, a short lead form before the calendar, booking, and an FAQ page with short videos that warm people up before the call.",
        // TODO(screenshot): blurred landing page → images: ["/img/la-landing.webp"]
        highlights: [
          "Landing pages with an autoplaying muted VSL, a large unmute button and a booking call-to-action",
          "Lead form first (name, email, phone), then booking, so leads are captured even if they don't pick a time",
          "Booking through a GHL calendar popup or an inline Calendly, depending on the client",
          "FAQ video pages (Wistia), privacy and terms pages, and custom domains",
          "Landing page copy matched to each client's ads, updated through the agency's review process",
          "Every client landing page follows one proven short-VSL layout, rebranded per client, so launches are fast and consistent",
          "Quiz-first funnels: the lead answers a few questions, books on a GHL calendar, and their answers land on the contact record for the sales call",
          "Page speed work on VSL pages: fonts preloaded and the video player loaded only after the page",
        ],
        impact:
          "Every client launches with a complete, on-brand funnel that captures the lead before the booking step.",
      },
      {
        title: "Lead Capture & Sales Pages",
        content:
          "Making sure every lead from the ads reaches the CRM and the client the moment it comes in, plus custom sales pages built inside GHL.",
        highlights: [
          "Facebook lead form leads that were silently not syncing (the biggest ad was using a form that was never mapped) are mapped and flowing into the CRM again",
          "Every new lead texts the client's phone and posts to the agency's leads channel the moment it comes in",
          "Custom sales pages built as single code blocks inside GHL, like a $1,997 course bundle page for an education client",
        ],
        impact:
          "Leads from every ad reach the CRM and the client right away instead of getting stuck between Meta and GHL.",
      },
      {
        title: "Meta Pixel & Conversion Tracking",
        content:
          "The ads only work if the pixel reports the right things. I set up and verify the Meta Pixel events on every funnel, and rebuild tracking when the data looks wrong.",
        // TODO(screenshot): Events Manager or pixel requests view → images: ["/img/la-pixel.webp"]
        highlights: [
          "PageView, Lead and Schedule events placed on the right page and the right action for each funnel",
          "For one client, I rebuilt tracking so Schedule fires only when a booking is actually completed, read from the booking widget's completion message, plus a custom VSL Start event that fires once, on the first real play with sound (muted autoplay doesn't count)",
          "Found and removed the sources of fake conversions: Schedule firing on every FAQ page load, Lead firing on page load, and server-side (CAPI) events from an old funnel outside the account, which I traced and coordinated the cleanup for",
          "Every change verified live by checking which pixel requests the page actually sends",
          "The booking event fires only after a real booking, through a dedicated \"booked\" page, and the pixel loads early so landing page views count correctly",
        ],
        impact:
          "The client's 10 ad sets optimize on real booked calls, not page loads, so ad spend goes toward people who actually book.",
      },
      {
        title: "Booking & Follow-Up Automations",
        content:
          "Everything after the booking runs on its own, from reminders to win-backs, with versions for both GHL calendars and Calendly.",
        highlights: [
          "SMS reminders when booked, 24 hours before, 2 hours before and 5 minutes before with the meeting link",
          "Pre-call value emails that adjust to when the call is (same day, next day or later)",
          "No-show and cancellation recovery that sends people back to rebook",
          "Calendly versions of the reminder and value email workflows, with cancel handling that stops reminders for cancelled calls",
          "Missed call text back and lead alerts to each client by email and text",
          "Moved clients' sales calls off Cal.com and off youcanbook.me plus Zapier onto GHL calendars, so reminders, alerts and tracking run from one place",
          "Show-rate fixes: a reply-YES confirmation text, a booking confirmation email, and a No-Show pipeline stage that marks the appointment automatically",
          "A 21-day follow-up for leads who never book (texts and an email on days 9, 12, 16 and 21) that stops the moment they book, with recent leads backfilled into it",
          "Texts only go to people who ticked the consent box, and every reminder includes a reschedule link",
        ],
        impact: "More booked calls actually show up, and nobody has to chase a lead by hand.",
      },
      {
        title: "A2P Registration & SMS Compliance",
        content:
          "US texting needs A2P 10DLC registration. I handle it for each client so their reminders actually deliver.",
        highlights: [
          "Manual A2P registration with the client's legal business details, campaign description and sample messages",
          "Consent checkboxes on every booking form naming the legal business, optional so booking still works without opting in",
          "Privacy and terms pages with the required SMS language",
          "SMS workflows switched on and tested only after approval",
          "Once A2P is approved, each client gets a texting baseline: missed call text back, reply alerts to the client, and a text opt-in welcome series",
        ],
        impact:
          "Client text reminders are registered, compliant and delivering, instead of getting filtered by carriers.",
      },
      {
        title: "Ads Performance Dashboard",
        content:
          "A private ads dashboard I built and coded for the agency. It pulls every client's Meta ad account into one view and flags which accounts need attention, so the team can read results before every client update without opening Ads Manager account by account.",
        highlights: [
          "One overview for every client account: booked calls, spend and blended cost per call against the agency's target and limit",
          "Automatic health flags per client (for example \"CPM low\", \"CTR soft\", \"landing page load low\", \"cost per call high\"), so problems surface on their own",
          "Each client's full funnel in one row: CPM, link CTR, landing page load rate, cost per landing page view and cost per booked call, with the change against the previous period",
          "3, 7, 14 and 30-day views, plus trend charts with a best-fit line going back as far as the data goes",
          "Editable kill / watch thresholds, a target cost-per-call calculator, team logins, and a warning when an account stops syncing",
        ],
        impact:
          "The team sees which clients are off target in seconds and acts the same day, instead of digging through each ad account.",
      },
      {
        title: "Agency Operations Automation",
        content: "Automations for the agency itself, not just its clients.",
        highlights: [
          "Each client's booking workflow sends a webhook to the agency's own account, which counts that client's booked calls for the month and texts the agency owner",
          "A monthly reset per client keeps the counts accurate",
          "Separated no-shows from real cancellations on the agency's calendars, so the owner's cancellation alerts only fire on real cancels",
        ],
        impact:
          "The agency owner sees each client's booked-call count in real time without opening a single sub-account.",
      },
    ],
  },
  {
    slug: "content-growth-systems",
    name: "Content, Growth & AI Systems",
    title: "Content, Growth & AI Systems",
    tier: "selected",
    context: "WordPress-based AI advisory firm",
    gallery: [
      { src: "/img/ainc-what-will-ai-drive.webp", alt: "Branded article header image" },
      { src: "/img/ainc-ikea-workforce.webp", alt: "Article header image for the IKEA chatbot piece" },
    ],
    flow: { label: "4-pass editing pipeline", steps: ["Draft", "Tighten", "Fact & logic check", "Client review"] },
    type: "Article Production, AI Skills, SEO / AEO / GEO, Newsletter Design, Visual Templates & Content Ops",
    description:
      "A content and marketing operations workstream for a WordPress-based AI advisory firm, beyond the original CRM build. Built a research-to-publish article system with a 4-pass editing pipeline and strict sourcing standards, optimized each piece for both traditional search and AI answer engines, and designed the branded newsletter and article image templates that ship with every issue. I also build custom Claude skills so the firm's team can produce content in-house to the same standard.",
    image: "/img/ainc-what-will-ai-drive.webp",
    tech: ["Zoho Campaigns", "HTML Email", "SEO", "AEO / GEO", "AI Image Generation", "Fact-Checking", "Editorial Operations", "Claude Skills", "AI Workflow Design", "Prompt Engineering", "Canva", "Video Editing", "Mailchimp"],
    link: "https://ainavigatorcollective.com/articles/four-companies-four-different-ways-ai-hit-their-bottom-line/",
    caseStudy: [
      {
        title: "Article System: Research, Editing & Search Optimization",
        content:
          "Built a repeatable process for turning raw, verified company data (\"use cases\") into published articles: every piece starts with a defined topic (title, argument, and hook), and every statistic is checked against primary sources like press releases, earnings calls, and official case studies, with overstated claims flagged and corrected. Drafts go through a 4-pass pipeline (Draft → Tighten → Conservative fact and logic check → Client content review) under a locked house style matched to a real published reference article. Each piece also gets an SEO checklist (keywords, URL slug, meta title and description). FAQ sections (3 to 5 questions per article) are researched with live web search and kept strictly on the article's topic, so each piece can surface in AI answer engines as well as traditional search. Every article runs through a written QA test and a Python check script before it goes to the client. An editorial tracker and calendar run the schedule across multiple newsletter issues.",
        images: ["/img/ainc-what-will-ai-drive.webp"],
        links: [
          { label: "Four Companies, Four Different Ways AI Hit Their Bottom Line", url: "https://ainavigatorcollective.com/articles/four-companies-four-different-ways-ai-hit-their-bottom-line/" },
          { label: "How an IKEA Chatbot Became a $1.4B Sales Empire", url: "https://ainavigatorcollective.com/articles/how-anikea-chatbot-became-a-14b-sales-empire/" },
          { label: "How 7 Companies Are Winning With AI", url: "https://ainavigatorcollective.com/articles/how-7-companies-are-winning-with-ai/" },
          { label: "Who Owns Your AI Results?", url: "https://ainavigatorcollective.com/articles/who-owns-your-ai-results/" },
        ],
      },
      {
        title: "AI Skills Development",
        content:
          "I build custom Claude skills, packaged AI workflows, so the firm's team can produce content in-house to the same standard I work to. I set up the firm's own Claude workspace and built four skills that run there.",
        highlights: [
          "Blog article skill: research, sourcing rules, article structure, brand voice and a built-in QA check script, so every draft comes out ready for review",
          "Newsletter writer skill: turns each week's article into the newsletter in the firm's template and voice",
          "Graphic designer skill: makes LinkedIn graphics (1080 x 1350) as editable Canva designs in the firm's brand style, so the team can change the copy themselves",
          "Video editor skill: edits real footage into LinkedIn-ready videos",
          "Each skill carries the firm's brand rules, so nobody has to re-explain them in every chat",
        ],
        impact:
          "The firm can produce articles, newsletters, graphics and video in its own account, on its own schedule, instead of depending on one person for every piece.",
      },
      {
        title: "Newsletter Design",
        content:
          "Designed and built the firm's weekly HTML newsletter (20 issues so far), first in Zoho Campaigns, then rebuilt for Mailchimp when the firm moved its newsletter there. The current layout is a designer's Canva layout rebuilt in hand-coded HTML, with per-issue images hosted on the firm's own site and UTM tracking on every link.",
        images: ["/img/4thZoho.webp"],
        highlights: [
          "Migrated the newsletter from Zoho Campaigns to Mailchimp: audience import, authenticated sending domain, rebuilt template, merge tags and unsubscribe handling",
          "A recurring \"AI Opportunity Snapshot\" module that alternates between two layouts so it never reads the same two weeks in a row",
          "UTM tags on every link so the firm can see which part of the email drives clicks",
          "A deliverability check: SPF, DKIM and DMARC passing, a 9/10 mail-tester score, no blacklists",
        ],
      },
      {
        title: "Survey Campaign",
        content:
          "Ran the email side of the firm's member survey: an invite and three reminders to about 1,400 contacts across Zoho Campaigns and Mailchimp.",
        highlights: [
          "Reminders went only to people who hadn't opened the last email",
          "Sends were split into batches (import, send, archive) to stay under the Mailchimp plan's 500-contact limit, with no overage charges",
          "The first Mailchimp reminder reached a 43.5% open rate",
        ],
        impact: "The survey reached the full list without upgrading the email plan.",
      },
      {
        title: "Marketing Reporting",
        content:
          "I own the email side of the firm's biweekly marketing report: one Email Campaign Performance slide per newsletter sent in the period, plus a Newsletter Growth slide (subscribers, new subscribers, growth rate). I also update the LinkedIn slides from the team's exports.",
        impact:
          "Leadership sees email results every two weeks in the same deck as the rest of marketing, without pulling numbers themselves.",
      },
      {
        title: "Featured Images: Branded AI Image Templates",
        content:
          "Designed a reusable branded template system for AI-generated article header images, with a consistent layout, brand colors that alternate issue to issue, and logo placement rules. Wrote a structured image-generation prompt for each article, matched to its core idea or claim, plus a process for catching and fixing mismatches between image copy and article content after revisions.",
        images: ["/img/ainc-ikea-workforce.webp", "/img/ainc-ai-bets.webp"],
      },
    ],
  },
  {
    slug: "zoho-crm-setup",
    name: "Zoho CRM & Automation Setup",
    title: "Zoho CRM & Automation Setup",
    tier: "selected",
    role: "Freelance Zoho CRM & automation specialist",
    context: "Same AI advisory firm, where the work started",
    period: "Apr 2026 to ongoing",
    gallery: [
      { src: "/img/1stZoho.webp", alt: "Zoho CRM analytics dashboard" },
      { src: "/img/2ndZoho.webp", alt: "Zoho CRM lead pipeline by Lead Status" },
    ],
    flow: { label: "Lead Status flow", steps: ["New Lead", "Booked Call", "Call Completed", "Won / Lost"] },
    type: "CRM Setup, Booking System, Email Campaigns, Automation & Integration",
    description:
      "A full Zoho CRM and automation build for the same AI advisory firm. Architected the CRM around a Lead Status flow, connected Zoho Bookings for call scheduling, and built branded email campaigns and workflow automations across the lead lifecycle. Also connected website forms to the CRM, debugging webhook integrations and field mappings so new leads flow in automatically.",
    image: "/img/1stZoho.webp",
    tech: ["Zoho CRM", "Zoho Bookings", "Zoho Campaigns", "Zoho Flow", "WordPress"],
    caseStudy: [
      {
        title: "Overview",
        content:
          "A complete Zoho CRM and automation build covering the full lead lifecycle: architecting the CRM around a Lead Status flow, connecting Zoho Bookings for call scheduling, building branded email campaigns, automating follow-ups and internal processes, and connecting website forms directly into the CRM so new inquiries become leads automatically.",
        images: ["/img/1stZoho.webp"],
      },
      {
        title: "CRM Architecture: Lead Status Flow",
        content:
          "Designed the CRM around a Lead Status field rather than a Deals pipeline (New Lead → Booked Call → Call Completed → Won/Lost), since records stay as Leads throughout the sales process and only convert to Contacts/Accounts on a won deal. Built the workflow logic behind each stage transition, including automatic conversion on Won and a scheduled win-back sequence on Lost.",
        images: ["/img/2ndZoho.webp"],
      },
      {
        title: "Call Scheduling: Zoho Bookings",
        content:
          "Connected Zoho Bookings to the CRM's Meetings module, then built a workflow rule so every booked call automatically updates the Lead's status, notifies the team, and creates a pre-call task, removing manual follow-up from the scheduling process.",
        images: ["/img/3rdZoho.webp"],
      },
      {
        title: "Email Design: Zoho Campaigns",
        content:
          "Designed a full branded email system in Zoho Campaigns, including a weekly executive newsletter with custom HTML layout, refined through multiple rounds of client feedback. Also built a segment-and-workflow structure to keep the real subscriber list clean, since Zoho's native CRM sync can't be filtered at the source.",
        images: ["/img/4thZoho.webp"],
      },
      {
        title: "Automation: Zoho Flow & Workflow Rules",
        content:
          "Built workflow rules for stage-based task creation, internal notifications, and welcome and win-back emails, plus a lead magnet flow that syncs a Google Form-based assessment tool into the CRM as a qualified lead, with automated result delivery once the report is ready.",
        images: ["/img/5thZoho.webp"],
      },
      {
        title: "Website Integration: WordPress & Webhooks",
        content:
          "Connected multiple WordPress forms to the CRM so submissions create leads automatically with proper source attribution. Debugged real integration issues along the way: mismatched webhook URLs, malformed field mappings, and spam submissions, to get each form reliably feeding clean data into the CRM.",
        images: ["/img/6thZoho.webp"],
      },
      {
        title: "Contact Imports",
        content:
          "Every two weeks, approved contacts from the team's sheet go into the CRM and the newsletter, checked by email and by name against both systems so nobody is duplicated or re-added after unsubscribing.",
      },
    ],
  },
  {
    slug: "plano",
    name: "Plano",
    title: "Plano",
    tier: "selected",
    role: "Product, design and full-stack development",
    context: "Personal product",
    period: "2026, ongoing",
    gallery: [
      { src: "/img/plano-plan.webp", alt: "Plano's Plan view: a timed lineup beside a map with a numbered route" },
      { src: "/img/plano-ask.webp", alt: "The Ask Plano panel open beside the map and lineup" },
    ],
    type: "AI Planning Agent, Live Maps, Shareable Invites & RSVPs",
    description:
      "A date and barkada hangout planner for Metro Manila that I designed and built end to end. Search real spots on a map, build a timed lineup, share one link, and see who's going, with no accounts needed. Its AI agent, Ask Plano, plans with you: it searches real places and edits the plan itself through tools, and the map and lineup update as it works.",
    intro:
      "Plano is my own product: a planner for dates and barkada hangouts in Metro Manila. I wanted something that feels like a real local app, not a generic AI demo, so it speaks Taglish, has a Date mode and a Barkada mode with their own palettes, and only ever suggests real places from the map.",
    outcome:
      "A full product built and shipped solo, with an AI agent that acts on the app instead of only chatting, kept safe and cheap with hard spending caps.",
    image: "/img/plano-plan.webp",
    tech: ["Claude API", "AI Agents", "Tool Use", "React", "TypeScript", "Supabase", "Web Search", "Prompt Caching", "Vite", "MapLibre", "OpenStreetMap", "Postgres", "Row-Level Security", "Vercel Functions", "Resend"],
    link: "https://plano-ph.vercel.app",
    linkLabel: "Open live app",
    labels: { highlights: "What I built", impact: "Why it matters" },
    caseStudy: [
      {
        title: "Ask Plano: the AI planning agent",
        content:
          "A chat agent that plans the date or hangout with you. It isn't a chatbot bolted on the side: it searches real places and changes the plan through tools, so stops appear on the map one by one while it works, with receipts in the chat.",
        images: ["/img/plano-ask.webp"],
        highlights: [
          "Tool use: the agent's actions go through the same plan actions the app itself uses (add, update, remove and reorder stops, set details, switch mode), so everything it does can be edited or undone like a normal change",
          "It only suggests real places, found through map search, and uses web search to find menus, never inventing items, prices or links",
          "Handles requests like \"plan a chill first date near BGC under 2k\", \"cheaper option for stop 2\", \"what should she wear?\" (fills the dress code) and \"make it a barkada hangout for 5\" (switches mode and palette)",
          "\"Plan it for me\" on an empty plan opens the agent with a starter prompt",
          "The API key never reaches the browser: the agent runs in a server function",
        ],
        impact:
          "The AI does the work inside the product, not just in a text box, and the user stays in control of every change.",
      },
      {
        title: "Cost & Safety Controls for the AI",
        content:
          "I built Plano to stay free to run, so the agent has hard limits enforced in the database, not just in the UI.",
        highlights: [
          "Per-chat, per-device and whole-app daily message caps, plus a daily spending cap in dollars that stops the agent for the day once it's reached",
          "Every message's token use and cost is recorded and logged",
          "Prompt caching to cut the cost of repeat calls",
          "A kill switch that hides the agent everywhere with one setting while the rest of the app keeps working",
        ],
        impact:
          "An AI feature that can't run up a surprise bill, which is what makes it safe to put in front of real users.",
      },
      {
        title: "Map, Search & Lineup",
        content:
          "A live map of Metro Manila with place search, and a lineup you can time, annotate and reorder.",
        images: ["/img/plano-plan.webp"],
        highlights: [
          "Map search that looks in the visible area first and widens to the whole Philippines when there are too few results, with requests debounced, throttled and cached, and a shared 24-hour search cache",
          "A timed itinerary with notes and drag to reorder, drawn on the map as a numbered route",
          "Food and drink stops can carry a menu link and up to 3 \"try this\" picks with approximate prices",
          "Date and Barkada modes with four contrast-checked palettes",
        ],
        impact:
          "Planning, places and the route live in one screen instead of across a maps app, a notes app and a group chat.",
      },
      {
        title: "Sharing, RSVPs & Accounts",
        content:
          "One link to invite people, and answers come back to the planner without anyone signing up.",
        images: ["/img/plano-rsvp.webp"],
        highlights: [
          "Share sheet with Messenger, Viber, WhatsApp and copy link; only the guest link is ever sent, the edit link stays private",
          "A date invitation page and a barkada RSVP page; the planner sees answers come in on their own",
          "\"My plans\" list on the device with each plan's status (who said yes, how many answered), no login needed",
          "Optional sign-in with an email magic link (no password) to see plans on any device, plus an opt-in email when someone answers, capped so nobody gets spammed",
          "Database locked down with row-level security: the browser can only read through safe views and write through checked functions, and edit and guest tokens are stored hashed",
        ],
        impact:
          "Guests answer in one tap with no account, while the planner's edit access and everyone's data stay protected.",
      },
    ],
  },
  {
    slug: "brew-ghl-sub-accounts",
    name: "Brew Mania, Brewtomation & Brewsmarinas",
    title: "GHL Sub-Accounts: Brew Mania, Brewtomation & Brewsmarinas",
    tier: "selected",
    context: "Three mock coffee businesses",
    gallery: [
      { src: "/img/brewmania-cover.webp", alt: "Brew Mania" },
      { src: "/img/brewacademy-cover.webp", alt: "Brewtomation" },
      { src: "/img/brewsmarinas-cover.webp", alt: "Brewsmarinas" },
    ],
    type: "3 GHL Sub-Accounts: CRM, Funnels, Pipelines & Automation",
    description:
      "Three complete GoHighLevel sub-accounts for three mock coffee businesses: an event booking CRM for a pop-up coffee bar, a batch-based barista coaching program, and a coffee equipment rental system. Each one has its own funnel, pipeline, and workflows covering the whole customer journey, plus an AI monthly report built with Zapier and Gemini.",
    image: "/img/brew-series-cover.webp",
    tech: ["GoHighLevel", "Zapier", "Jotform", "Gemini AI", "HTML Email Templates", "JavaScript", "Service Calendar", "Google Sheets", "Google Docs"],
    caseStudy: [
      {
        title: "Brew Mania: Event Booking CRM",
        content:
          "A complete CRM and booking system for a mock pop-up coffee bar. The website and funnel route visitors into a booking inquiry form, and a 6-stage Event Booking Pipeline (New Inquiry, Contacted, Pending, Booked, Event Done, Cancelled) shows where every lead stands.",
        images: ["/img/bm-website.webp", "/img/bm-pipeline.webp"],
      },
      {
        title: "Brew Mania: Booking Workflows",
        content:
          "Each booking form submission creates the contact, adds it to the pipeline, and sends a confirmation email, then sends up to 3 reminders to book a meeting before marking the lead as declined. Once the admin approves a booking, the system sends a day-before reminder and a thank-you email on event day. Separate workflows handle cancellations and a 31-day re-engagement sequence for past clients.",
        images: ["/img/bm-workflow1.webp", "/img/bm-workflow3.webp"],
      },
      {
        title: "Brew Mania: Feedback & AI Monthly Report",
        content:
          "Two Zapier workflows connected to the GHL automation. The first logs every Jotform feedback and rating submission into Google Sheets. The second runs on the 1st of every month: it pulls the latest feedback, sends it to Gemini AI for summarization, and creates a formatted monthly report in Google Docs.",
        images: ["/img/bm-zapier.webp", "/img/bm-wait-zapier.webp"],
      },
      {
        title: "Brewtomation: Barista Coaching Program",
        content:
          "A batch-based online barista coaching system. Students enroll through a custom funnel, go through 3 coaching sessions, and graduate with a certificate, all tracked per batch. The pipeline follows each student from New Lead through Enrolled, each session, Graduate, and Alumni, with separate stages for lost leads, dropouts, and no-shows.",
        images: ["/img/brewacademy.webp", "/img/brewto-pipeline.webp"],
      },
      {
        title: "Brewtomation: Enrollment, Sessions & Custom Emails",
        content:
          "Enrollment waits for payment confirmation and sends reminders before closing unpaid leads. Once a student is enrolled, tag-driven workflows track each session, send progress emails, and handle graduation, feedback, and alumni tagging. The hand-coded HTML emails include a welcome email with enrollment details and a completion email that works as an in-email certificate.",
        images: ["/img/brewto-welcome.webp", "/img/brewto-completion.webp"],
      },
      {
        title: "Brewsmarinas: Equipment Rental CRM",
        content:
          "A coffee equipment rental CRM across three equipment tiers: Starter, Barista, and Full Café. An 11-stage pipeline covers the full rental lifecycle, from New Rental Request through Confirmed, Equipment Out, Returned, and Completed, with separate stages for cancellations, damage, and lost leads.",
        images: ["/img/brewsmarinas.webp", "/img/brewsma-pipeline.webp"],
      },
      {
        title: "Brewsmarinas: Rental Lifecycle Workflows",
        content:
          "When the admin approves a rental, the system detects the equipment set and books the matching service calendar, then sends reminders to both the customer and the team. The workflows then cover delivery, return timing, and completion, plus a damage-inspection path that alerts the team. Completed rentals get a ratings request and two re-booking emails 31 days apart. Staff are notified at every step.",
        images: ["/img/brewsmarinas1.webp", "/img/brewsmarinas3.webp"],
      },
    ],
  },
  {
    slug: "wedding-invite",
    name: "Wedding E-Invite Template",
    title: "Wedding E-Invite Template",
    tier: "compact",
    role: "Design and front-end development",
    type: "Single-Page Web Invitation",
    description:
      "A reusable wedding invitation site I built as my own template: an intro screen, a scroll-driven photo collage, a love story, a live countdown, the venue, and an RSVP form that saves every reply to a Google Sheet. Every detail lives in one config file, so each new couple is quick to set up.",
    image: "/img/wedding-intro.webp",
    tech: ["React", "TypeScript", "Vite", "Tailwind", "GSAP", "Lenis", "Google Apps Script"],
    link: "https://wedding-invite-draft-drew.vercel.app/",
    linkLabel: "View sample invite",
    labels: { highlights: "What I built", impact: "Why it matters" },
    caseStudy: [
      {
        title: "Overview",
        content:
          "A single-page wedding invitation I built as a template I can reuse for every couple. The live link is a sample with placeholder names and photos, made ahead of a real wedding invite I'm setting up with it.",
        images: [
          "/img/wedding-intro.webp",
          "/img/wedding-collage.webp",
          "/img/wedding-countdown.webp",
          "/img/wedding-rsvp.webp",
        ],
        highlights: [
          "Every detail (names, date, venue, photos, RSVP deadline) lives in one config file, so a new couple doesn't mean touching the code",
          "RSVPs go straight into a Google Sheet through a free Google Apps Script web app, with no server",
          "Until the sheet is connected, the form shows an error instead of pretending to send, so no replies get lost",
          "A live countdown to the ceremony, set in the venue's time zone",
          "Mobile-first, with photos below the first screen loading as guests scroll, and it respects \"reduce motion\" settings",
          "Optional background music and a link-preview image for sharing in chats",
        ],
        impact:
          "One build I can reuse for every wedding: change the details in one file and the invite is ready to send.",
        links: [
          { label: "Sample invite", url: "https://wedding-invite-draft-drew.vercel.app/" },
          { label: "GitHub repo", url: "https://github.com/gerberrs/wedding-invite" },
        ],
      },
    ],
  },
  {
    slug: "zapier-enrollment",
    name: "Enrollment Automation",
    title: "Enrollment Automation: Zapier",
    tier: "compact",
    flow: { label: "Zap chain", steps: ["Jotform", "ClickFunnels", "ActiveCampaign", "Gmail"] },
    type: "Zapier Automation",
    description:
      "One form submission kicks off the whole chain: Jotform captures the lead, ClickFunnels enrolls them, ActiveCampaign tags them, and Gmail sends a personalized welcome. Nobody has to touch anything.",
    image: "/img/zapier-auto-enrollment-project.webp",
    tech: ["Zapier", "Jotform", "ClickFunnels", "ActiveCampaign", "Gmail"],
  },
  {
    slug: "ojt-summarizer",
    name: "OJT Report Summarizer",
    title: "OJT Report Summarizer",
    tier: "compact",
    flow: { label: "Zap chain", steps: ["Google Sheets", "Gemini AI", "Google Docs"] },
    type: "Zapier + AI Automation",
    description:
      "Every time a new row lands in Google Sheets, Gemini AI summarizes it and drops a formatted report into Google Docs. I built it with Zapier to make my daily OJT reporting hands-free.",
    image: "/img/ojt-summarizer.webp",
    tech: ["Zapier", "Gemini AI", "Google Sheets", "Google Docs"],
  },
  {
    slug: "capstone-booking",
    name: "Capstone Booking System",
    title: "Capstone Booking System",
    tier: "compact",
    role: "Capstone project",
    type: "Full-Stack Web Application",
    description:
      "My capstone project: a full booking system with a dynamic calendar. Users check availability, pick a time slot, and manage their bookings, all running on PHP and SQL with a Bootstrap frontend.",
    image: "/img/snvhoa.webp",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "SQL", "Bootstrap"],
  },
  {
    slug: "sku-request",
    name: "SKU Request System",
    title: "SKU Request System",
    tier: "compact",
    type: "AI-Assisted Web Application",
    description:
      "An SKU request system I built with AI-assisted development. React, ShadCN, and Tailwind on the front, Node.js and SQL behind it. This one's live. Go click around.",
    image: "/img/skuRequestSystem.webp",
    tech: ["HTML", "CSS", "React", "Tailwind", "ShadCN", "Node.js"],
    link: "https://skusystem-wj8c.vercel.app/",
  },
];
