/**
 * ─────────────────────────────────────────────────────────────
 *  PORTFOLIO DATA — the single file to edit.
 *
 *  Everything the desktop shows comes from here: your profile,
 *  the wallpaper, the projects, and the demo data each "app"
 *  window renders. Values marked `// DEMO` are placeholders to
 *  replace with real numbers, names and links.
 * ─────────────────────────────────────────────────────────────
 */

export type ProjectStatus = "live" | "building" | "soon";

export interface Project {
  id: string;
  name: string;
  tagline: string;
  url?: string; // live site; opens inside the Browser window
  repo?: string; // GitHub "owner/name"
  prs?: number; // merged pull requests, shown in GitHub
  stack: string[];
  status: ProjectStatus;
  framework?: string; // shown in the Vercel view
  lastDeploy?: string;
  branch?: string;
  favorite?: boolean; // shown under Favorites in Projects and first in Start
  kind?: "app" | "design";
}

export const profile = {
  name: "Tiatun",
  title: "Founder · Solution Architect · Automation Expert · Full-stack Developer & Designer",
  location: "Atlanta, GA · Open to hybrid or remote",
  email: "emailme@tiatun.com",
  website: "https://tiatun.com",
  linkedin: "https://www.linkedin.com/in/tiatun/",
  github: "https://github.com/ttiatun",
  avatar: "/me.jpg", // placeholder cropped from LinkedIn; replace with a full-res photo
  resumePdf: "/Tiatun-Resume.pdf", // regenerate with: npm run resume:pdf
  summary:
    "Founder and solution-driven builder. I start with the business problem, design the system that solves it, then build and run it end to end. I have launched more than 60 web products, including The Care Ratings, which turns federal and state inspection data on 87,000+ care providers into ratings families use (47,000+ visitors in 2026 from organic search alone), and GovConferences, a government-contracting events platform. I architect data pipelines and cloud infrastructure across Vercel, AWS, Cloudflare, Railway and Neon, and I automate business processes with self-hosted workflow, support, survey and analytics stacks. I design the brand and interface myself, and I direct AI coding agents (Claude Code, OpenAI Codex, Cursor, Google Antigravity) to ship production code fast. A decade in sales and account management means I build with the customer and the revenue model in mind.",
  education: [{ school: "Iowa State University", detail: "B.S. Business Management · 2014 – 2018" }],
  openTo: ["Solutions Architect", "Founding Engineer", "Automation / AI Engineer", "Product Engineer", "Full-stack Engineer"],
};

/** Desktop wallpaper. Leave empty to use the built-in gradient. */
export const wallpaper = {
  image: "", // e.g. "/wallpaper.jpg" in client/public
};

export const projects: Project[] = [
  {
    id: "careratings",
    name: "The Care Ratings",
    tagline: "Compare 87,000+ nursing homes, home health, hospice and dialysis providers using CMS and state inspection data",
    url: "https://thecareratings.com",
    repo: "Watch-Digital/careratings",
    prs: 313,
    stack: ["Astro", "TypeScript", "Neon Postgres", "Stripe", "Umami", "Cloudflare"],
    status: "live",
    framework: "Astro",
    lastDeploy: "today", // DEMO
    branch: "main",
    favorite: true,
  },
  {
    id: "govconferences",
    name: "GovConferences + GovBidLab",
    tagline: "Government-contracting events directory (sister site govbidlab.com) with a Stripe advertiser portal and SAM.gov, USAspending and SBIR data",
    url: "https://govconferences.com",
    repo: "Watch-Digital/GovConferences",
    prs: 100,
    stack: ["TypeScript", "Node.js", "Neon Postgres", "Stripe", "AWS EC2", "Cloudflare"],
    status: "building",
    framework: "Node.js",
    lastDeploy: "1d ago", // DEMO
    branch: "main",
    favorite: true,
  },
  {
    id: "cbbf-slides",
    name: "CBBF Slides",
    tagline: "Church presentation app (a ProPresenter alternative) with countdowns and a calendar, used every Sunday",
    stack: ["Vercel", "Neon Postgres", "TypeScript"],
    status: "live",
    framework: "Next.js", // DEMO: confirm framework
    lastDeploy: "this week",
    branch: "main",
  },
  {
    id: "holyverse",
    name: "HolyVerse",
    tagline: "Daily devotional app and Bible game",
    url: "https://holyverse.org",
    stack: ["Vercel", "Neon Postgres"],
    status: "live",
    framework: "Next.js", // DEMO: confirm framework
    lastDeploy: "1w ago", // DEMO
    branch: "main",
  },
  {
    id: "pop-or-choose-christ",
    name: "Pop the Balloon or Choose Christ",
    tagline: "Faith-based interactive game",
    url: "https://pop-or-choose-christ.vercel.app",
    stack: ["Vercel"],
    status: "live",
    framework: "Other",
    branch: "main",
  },
  {
    id: "holyverse-gray-zone",
    name: "HolyVerse: Gray Zone",
    tagline: "Faith app in the HolyVerse family",
    url: "https://holyverse-gray-zone.vercel.app",
    stack: ["Vercel"],
    status: "live",
    framework: "Other",
    branch: "main",
  },
  {
    id: "jubilee",
    name: "Jubilee",
    tagline: "In development",
    stack: ["Vercel"],
    status: "building",
    framework: "Other",
    branch: "main",
  },
  {
    id: "govcon-data",
    name: "GovCon Data",
    tagline: "Federal-contractor intelligence: company enrichment, spending, contract expirations and forecasts", // TODO: confirm if this is Fedossier
    stack: ["Postgres", "ETL pipelines", "TypeScript"],
    status: "building",
  },
  {
    id: "karma",
    name: "Karma.design",
    tagline: "Figma UI kits: 1,000+ wireframe blocks and 1,200+ components",
    url: "https://karma.design",
    stack: ["Figma", "Design systems", "UI kits"],
    status: "live",
    kind: "design",
  },
  {
    id: "notionbrandingkit",
    name: "Notion Branding Kit",
    tagline: "Branding templates and kit for Notion (an earlier design product, still live)",
    url: "https://notionbrandingkit.com",
    stack: ["Notion", "Brand identity", "Templates"],
    status: "live",
    kind: "design",
  },
  {
    id: "tiatun",
    name: "tiatun.com",
    tagline: "This portfolio: a desktop OS in the browser",
    url: "https://tiatun.com",
    repo: "ttiatun/Personal-Portfolio-Site",
    stack: ["React", "TypeScript", "Vite", "Tailwind"],
    status: "live",
    framework: "Vite",
    lastDeploy: "just now",
    branch: "main",
  },
  /* ── Coming soon ── */
  {
    id: "brandingkit",
    name: "BrandingKit.io",
    tagline: "SaaS that walks founders through a professional brand identity in 12 guided steps (on hold)",
    stack: ["Next.js", "Neon Postgres", "CI database"],
    status: "soon",
    framework: "Next.js",
    kind: "design",
  },
  { id: "givingsync", name: "GivingSync", tagline: "Coming soon", stack: [], status: "soon" },
  { id: "insightbible", name: "Insight Bible", tagline: "AI Bible study app using NLP to answer life's questions with Scripture", stack: ["AI / NLP"], status: "soon" },
  { id: "calledit", name: "CalledIt", tagline: "Coming soon", stack: [], status: "soon" },
  { id: "onlyloan", name: "OnlyLoan.com", tagline: "Coming soon", stack: [], status: "soon" },
  { id: "dripasf", name: "DripASF", tagline: "Coming soon", stack: [], status: "soon" },
];

/* ───────────── per-app demo data ───────────── */

export const aws = {
  // Real account snapshot (read-only). Account ID, IPs, keys, billing and real
  // S3 bucket names are intentionally left out (bucket names are shown as aliases).
  region: "us-east-1",
  instances: [
    {
      id: "govbidlab-proxy",
      name: "GovBidLab-sam-gov-proxy",
      type: "t2.micro",
      state: "running",
      region: "us-east-1",
      platform: "Linux",
      since: "Feb 2026",
      role: "Proxies the SAM.gov API for GovConferences and GovBidLab, so the apps get a stable, rate-limited endpoint for federal opportunity data.",
    },
  ],
  services: ["EC2", "S3", "SES", "SNS"],
  buckets: [
    { name: "govcon-logos-****", use: "Organizer and agency logos for GovConferences" },
    { name: "app-uploads-****", use: "User uploads for NotionExperts" },
    { name: "file-storage-****", use: "General file storage" },
  ],
  ses: {
    use: "Transactional email for sign-ups, claims and notifications",
    domains: 12, // verified sending domains (names kept private)
    production: true,
  },
  sns: {
    topics: 3,
    use: "Event notifications delivered to app webhooks over HTTPS (e.g. SES bounce and complaint events)",
  },
};

export const github = {
  username: "ttiatun",
  contributionsLastYear: 1240, // DEMO
  workflows: [
    { name: "CI · lint, typecheck, test", repo: "careratings", status: "success", branch: "main", duration: "2m 14s", when: "12 min ago" },
    { name: "Deploy preview", repo: "govconferences", status: "success", branch: "feat/search", duration: "1m 02s", when: "1 h ago" },
    { name: "Monthly CMS data import", repo: "careratings", status: "running", branch: "main", duration: "—", when: "now" },
    { name: "CI · lint, typecheck, test", repo: "Personal-Portfolio-Site", status: "failure", branch: "fix/layout", duration: "48s", when: "2 d ago" },
  ], // DEMO
};

export const neon = {
  projects: [
    { name: "careratings-prod", region: "aws-us-east-1", pg: 17, branches: ["main", "dev"], storage: "—", computeHours: "—" },
    { name: "govbidlab-production", region: "aws-us-east-1", pg: 17, branches: ["main"], storage: "—", computeHours: "—" },
    { name: "govcon-data", region: "aws-us-east-1", pg: 17, branches: ["main"], storage: "—", computeHours: "—" },
    { name: "brandingkit.io", region: "aws-us-east-1", pg: 17, branches: ["main"], storage: "—", computeHours: "—" },
    { name: "brandingkit-ci", region: "aws-us-east-1", pg: 17, branches: ["main"], storage: "—", computeHours: "—" },
  ], // real project names; region, versions and sizes are DEMO
  sampleQuery: "SELECT state, count(*) AS providers,\n       round(avg(overall_rating), 2) AS avg_stars\nFROM providers\nGROUP BY state\nORDER BY providers DESC\nLIMIT 3;",
  sampleRows: [
    { state: "CA", providers: 9120, avg_stars: 3.41 },
    { state: "TX", providers: 7480, avg_stars: 3.02 },
    { state: "FL", providers: 6310, avg_stars: 3.28 },
  ], // DEMO
};

export const upstash = {
  databases: [
    { name: "rate-limit", type: "Redis", region: "us-east-1", commands: "1.2M / mo", latency: "1 ms", keys: 18432 },
    { name: "cache", type: "Redis", region: "global", commands: "640K / mo", latency: "2 ms", keys: 5120 },
    { name: "jobs", type: "QStash", region: "us-east-1", commands: "48K msgs", latency: "—", keys: 0 },
  ], // DEMO
};

export const railway = {
  // Real Railway workspace (read-only snapshot). Self-hosted business automation stack.
  projects: [
    {
      name: "Postiz automation",
      purpose: "Schedules and publishes social posts for every brand from one queue, with durable workflows.",
      services: [
        { name: "Postiz", kind: "app", detail: "Social media scheduler" },
        { name: "Temporal server", kind: "app", detail: "Durable workflow engine" },
        { name: "Temporal UI", kind: "app", detail: "Workflow dashboard" },
        { name: "Elasticsearch", kind: "db", detail: "Workflow visibility search" },
        { name: "Postgres", kind: "db", detail: "App data" },
        { name: "Temporal Postgres", kind: "db", detail: "Workflow history" },
        { name: "Redis", kind: "db", detail: "Queues and cache" },
      ],
    },
    {
      name: "Chatwoot",
      purpose: "Shared support inbox for website chat, so customer questions land in one place.",
      services: [
        { name: "Chatwoot", kind: "app", detail: "Customer support desk" },
        { name: "Postgres", kind: "db", detail: "Conversations" },
        { name: "Valkey", kind: "db", detail: "Jobs and cache" },
      ],
    },
    {
      name: "Umami Analytics",
      purpose: "Privacy-friendly, self-hosted analytics across all my sites.",
      services: [
        { name: "Umami", kind: "app", detail: "Web analytics" },
        { name: "Postgres", kind: "db", detail: "Events" },
        { name: "Valkey", kind: "db", detail: "Cache" },
      ],
    },
    { name: "Formbricks", purpose: "Self-hosted surveys and feedback forms for product research.", services: [{ name: "Formbricks", kind: "app", detail: "Surveys" }] },
    { name: "Classroom-GPT", purpose: "AI teaching assistant experiment.", services: [{ name: "Classroom-GPT", kind: "app", detail: "AI app" }] },
  ],
};

export const analytics = {
  source: "Ahrefs Web Analytics, Jan 1 – Dec 9, 2026",
  sites: [
    { name: "The Care Ratings", visitors: 47012, pageviews: 61704, last30: 17887, avg: "3m 18s" },
    { name: "GovConferences", visitors: 7100, pageviews: 9979, last30: 3905, avg: "—" },
  ],
  daily: [320, 410, 380, 520, 610, 580, 740, 690, 820, 910, 870, 1020, 1100, 980, 1210, 1340, 1280, 1450, 1390, 1520, 1610, 1580, 1720, 1810], // DEMO chart shape
  sources: [
    { name: "Google", value: 61 },
    { name: "Direct", value: 18 },
    { name: "Bing", value: 9 },
    { name: "ChatGPT / AI", value: 7 },
    { name: "Other", value: 5 },
  ], // DEMO
};

export const cloudflare = {
  domains: [
    { name: "thecareratings.com", status: "Active", plan: "Free", ssl: "Full (strict)", requests: "—" },
    { name: "govconferences.com", status: "Active", plan: "Free", ssl: "Full (strict)", requests: "—" },
    { name: "govbidlab.com", status: "Active", plan: "Free", ssl: "Full (strict)", requests: "—" },
    { name: "tiatun.com", status: "Active", plan: "Free", ssl: "Full (strict)", requests: "—" },
  ],
  dns: [
    { type: "A", name: "@", content: "76.76.21.21", proxied: false },
    { type: "CNAME", name: "www", content: "cname.vercel-dns.com", proxied: false },
    { type: "MX", name: "@", content: "mx.mailprovider.com", proxied: false },
    { type: "TXT", name: "@", content: "v=spf1 include:_spf…", proxied: false },
  ], // DEMO records
};

export const ahrefs = {
  target: "thecareratings.com",
  dr: 33,
  organicKeywords: 594,
  top3: 81,
  organicTraffic: 863,
  trafficValue: "$1.3K",
  trackedKeywords: 55,
  keywords: [
    { keyword: "best nursing homes near me", volume: 2400, position: 4, kd: 22 },
    { keyword: "nursing home ratings by state", volume: 880, position: 2, kd: 12 },
    { keyword: "home health agency ratings", volume: 720, position: 3, kd: 14 },
    { keyword: "hospice provider reviews", volume: 590, position: 6, kd: 18 },
  ], // DEMO examples
};

export const design = {
  tools: [
    { id: "affinity", name: "Affinity", use: "Logos, brand kits, UI mockups, print" },
    { id: "blender", name: "Blender", use: "3D product renders, motion and scenes" },
    { id: "davinci", name: "DaVinci Resolve", use: "Video editing, color grading, FPV edits" },
  ],
  // Add image paths (client/public/...) to show your work.
  gallery: [
    { title: "Brand kit", tool: "affinity", image: "" },
    { title: "App icon set", tool: "affinity", image: "" },
    { title: "Product render", tool: "blender", image: "" },
    { title: "Isometric scene", tool: "blender", image: "" },
    { title: "FPV reel", tool: "davinci", image: "" },
    { title: "Launch video", tool: "davinci", image: "" },
  ],
};

/** A mirror of the public LinkedIn profile (LinkedIn can't be embedded in a frame). */
export const linkedin = {
  name: "Tiatun Tiatun",
  pronouns: "He/Him",
  headline: "4x Founder | Building GovConferences (GovCon events) and TheCareRatings.com (care facility ratings)",
  location: "Atlanta, Georgia, United States",
  followers: "1,658",
  connections: "500+",
  banner: "/linkedin-banner.jpg",
  openToWork: "Atlanta, GA | Hybrid · Remote",
  about: [
    "I am a four-time founder. I build directories that help people make hard choices with clear facts.",
    "My current companies:",
    "GovConferences is a directory of government contracting events. Find conferences, industry days, and matchmaking events in one place. It is free to search, and it is free to list an event.",
    "TheCareRatings.com is a care discovery platform. Families compare nursing homes, hospice care, home health care, and dialysis centers. Our ratings come from state and federal inspection reports.",
    "Before this, I co-founded Insight Bible, an AI Bible study app. I also founded ADZA.io, a blockchain ad platform. I sold ADZA.io in 2018.",
    "I live and work in Atlanta, Georgia. Want to list an event, or talk about care data? Send me a message.",
  ],
  experience: [
    { role: "Founder", org: "The Care Ratings", period: "Feb 2026 – Present", place: "Atlanta, Georgia, United States", detail: "TheCareRatings.com helps families find and compare care. We list nursing homes, hospice providers, home health agencies, and dialysis centers. Our Care Quality Index scores each facility from 0 to 100. The scores come from state and federal inspection reports." },
    { role: "Founder", org: "GovConferences", period: "Dec 2025 – Present", place: "Atlanta Metropolitan Area", detail: "GovConferences is a directory of government contracting events. We list conferences, industry days, matchmaking events, and training in one place. Organizers list events for free. Attendees search for free. GovConferences was formerly GovBidLab." },
    { role: "Co-Founder", org: "Insight Bible Inc.", period: "Apr 2023 – Jan 2026", place: "Atlanta, Georgia, United States", detail: "A Bible app using AI, NLP and ML technology to help you gain deeper insight into life's most pressing questions and grow in your faith." },
    { role: "Founder", org: "ADZA.io", period: "Oct 2015 – Dec 2018", place: "Iowa City-Cedar Rapids Area", detail: "An innovative blockchain adserver platform that was ahead of its time." },
  ],
  education: [
    { school: "Iowa State University", detail: "Business/Commerce, General · 2014 – 2018" },
    { school: "The University of Adelaide Coding Boot Camp", detail: "Associate of Science, Project Management · 2014" },
    { school: "The Bishops High School", detail: "A Levels Certificate · 2008 – 2013" },
  ],
  certifications: [
    "Federal Sales Certification",
    "edX Verified Certificate for Data Analytics Basics for Everyone",
    "edX Verified Certificate for Introduction to Project Management",
  ],
  skills: ["Government Procurement", "Government Contracting", "Federal Government Sales"],
};

export const resume = {
  skills: {
    Languages: ["TypeScript", "JavaScript", "SQL", "HTML/CSS", "Python"],
    Frontend: ["React", "Next.js", "Astro", "Vite", "Tailwind CSS", "shadcn/Radix UI", "Framer Motion", "TanStack Query"],
    Backend: ["Node.js", "Express", "REST APIs", "Auth & sessions", "Drizzle ORM", "Stripe webhooks", "SMS & email delivery", "Rate limiting"],
    Data: ["PostgreSQL (Neon, Railway)", "Schema design", "ETL pipelines (CMS, SAM.gov, USAspending, GSA, SBIR)", "Redis/Valkey", "Elasticsearch", "pgvector"],
    "Cloud & DevOps": ["Vercel", "AWS (EC2, S3, SES, SNS)", "Railway", "Cloudflare", "GitHub Actions", "Docker services", "Temporal"],
    Design: ["Figma", "Affinity", "Blender", "DaVinci Resolve", "Brand identity", "UI kits & design systems"],
    "AI tools": ["Claude Code (Anthropic)", "OpenAI Codex", "Cursor", "Google Antigravity", "ChatGPT", "ElevenLabs", "AI content agents"],
    "Automation": ["Business process automation", "Temporal workflows", "Postiz", "Chatwoot", "Formbricks", "Webhooks & SNS events", "Scheduled ETL jobs"],
    Growth: ["Umami", "Google Analytics", "Ahrefs", "Technical SEO"],
  } as Record<string, string[]>,
  experience: [
    {
      role: "Founder & Solution Architect",
      org: "The Care Ratings",
      period: "Feb 2026 – Present",
      bullets: [
        "Designed and built a national care-ratings platform covering 87,000+ nursing homes, hospice, home health and dialysis providers (Astro, TypeScript, Neon Postgres).",
        "Wrote ETL pipelines that import and version CMS and state inspection data into a ~110-table Postgres schema and compute a 0–100 Care Quality Index.",
        "Reached 47,000+ visitors and 61,000+ pageviews in 2026 with no paid ads; 594 ranking keywords and Domain Rating 33.",
        "Shipped a verified owner-claim flow (SMS and postcard) and Stripe-backed premium plans; 313+ merged pull requests.",
      ],
    },
    {
      role: "Founder & Solution Architect",
      org: "GovConferences (formerly GovBidLab)",
      period: "Dec 2025 – Present",
      bullets: [
        "Built a government-contracting events directory with organizer claims, reviews, saved searches and a Stripe self-serve advertiser portal.",
        "Merged SAM.gov, USAspending, GSA and SBIR data into one searchable Postgres model, served through an AWS EC2 proxy for the SAM.gov API.",
        "Advised 30+ small businesses on federal capture strategy, which shaped the product's features and data model.",
      ],
    },
    {
      role: "Founder · Web Design & Development",
      org: "Watch Digital Agency",
      period: "Nov 2020 – Jan 2026",
      bullets: [
        "Designed and built websites, brands and growth campaigns for 40+ client businesses, helping generate $3M+ in client revenue.",
        "Managed up to $75K/month in client ad budgets with ROI tracking and reporting.",
      ],
    },
    {
      role: "Co-founder",
      org: "Insight Bible Inc.",
      period: "Apr 2023 – Jan 2026",
      bullets: ["Co-founded an AI Bible study app using NLP to surface relevant Scripture, study tools and answers."],
    },
    {
      role: "Operations & Digital Sales Specialist",
      org: "Comcast",
      period: "Apr 2019 – Present",
      bullets: [
        "Manage 500+ accounts at a 99% monthly target rate; drove a 15% lift in product sales.",
        "Train 10+ new team members each quarter on systems and process; 10x Employee of the Month.",
      ],
    },
    {
      role: "Territory Account Executive",
      org: "Empire Worldwide Marketing",
      period: "2016 – 2019",
      bullets: ["Top 2% of account executives company-wide for three straight quarters; grew territory sales 24% over five quarters."],
    },
    {
      role: "Founder",
      org: "ADZA.io",
      period: "Oct 2015 – Dec 2018",
      bullets: ["Built a blockchain ad-server platform for campaign serving, targeting and reporting."],
    },
  ],
  otherProjects: [
    { name: "AI Colors", detail: "Co-founder and developer of an AI-powered color and design tool." },
    { name: "Notion Expert", detail: "A marketplace for Notion templates and experts (retired)." },
  ],
  certifications: [
    { name: "Federal Sales Certification · Top Graduate", org: "GovClose", year: "2026" },
    { name: "Data Analytics Certificate", org: "IBM / Coursera", year: "2021" },
    { name: "Introduction to Project Management", org: "University of Adelaide / edX", year: "2021" },
    { name: "Google Digital Marketing & E-commerce", org: "Google", year: "2022" },
    { name: "Groundwork for Success in Sales Development", org: "Salesforce & SV Academy", year: "2024" },
    { name: "Inbound Marketing", org: "HubSpot Academy", year: "" },
  ],
  recommendation: {
    quote: "What sets Tiatun apart is his ability to think critically while staying grounded in execution. He approached market research, opportunity qualification, and planning with discipline and intent, building strategies that were practical, focused, and results-oriented.",
    author: "Richard C. Howard, Lt Col (Ret)",
    role: "CEO, GovClose Certification Program · Jan 2026",
  },
};

export const claudeCode = {
  // A scripted session shown in the Claude Code window.
  session: [
    { kind: "prompt", text: "add a dialysis facilities card to the provider page, using the CMS dataset" },
    { kind: "tool", text: "Read  src/pages/provider/[id].astro" },
    { kind: "tool", text: "Edit  src/components/DialysisCard.astro  (+64 −0)" },
    { kind: "tool", text: "Bash  npm run test -- provider" },
    { kind: "out", text: "✓ 14 tests passed" },
    { kind: "reply", text: "Added a DialysisCard that queries nearby facilities from Postgres and shows star ratings and stations. The page stays static; data refreshes with the monthly CMS import. Tests pass." },
    { kind: "prompt", text: "open a PR for it" },
    { kind: "tool", text: "Bash  git push -u origin feat/dialysis-card" },
    { kind: "reply", text: "Opened PR #57 “Dialysis facilities card”. CI is running." },
  ] as { kind: "prompt" | "tool" | "out" | "reply"; text: string }[],
};

/** AI tools I direct to design, build and ship. */
export const aiTools = {
  intro:
    "Code is now written with AI agents. My job is to frame the problem, design the system and review every change, then let the right agent do the typing. I pick the tool per task and switch freely.",
  tools: [
    { id: "claude", name: "Claude Code", maker: "Anthropic", use: "My main agent: multi-file features, refactors, PR reviews and the CI review gate on this repo." },
    { id: "codex", name: "Codex", maker: "OpenAI", use: "Parallel cloud tasks and a second-opinion code review on pull requests." },
    { id: "cursor", name: "Cursor", maker: "Anysphere", use: "In-editor edits and quick iterations on UI." },
    { id: "antigravity", name: "Antigravity", maker: "Google", use: "Agent-first IDE for exploring and prototyping with Gemini." },
    { id: "chatgpt", name: "ChatGPT", maker: "OpenAI", use: "Research, copy drafts and brainstorming." },
    { id: "elevenlabs", name: "ElevenLabs", maker: "ElevenLabs", use: "Voiceovers, sound effects and AI image work, including exploring my logo and vectorizing it with Recraft." },
  ],
  workflow: ["Frame the business problem", "Design the data model and system", "Delegate the build to agents", "Review, test and ship", "Automate the repeatable parts"],
};
