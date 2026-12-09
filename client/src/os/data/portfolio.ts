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

export type ProjectStatus = "live" | "building" | "planned";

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
}

export const profile = {
  name: "Tiatun",
  title: "Self-taught Full-stack Developer · Web & Mobile Apps",
  location: "Atlanta, GA · Open to hybrid or remote",
  email: "hello@tiatun.com", // DEMO
  website: "https://tiatun.com",
  linkedin: "https://www.linkedin.com/in/tiatun/",
  github: "https://github.com/ttiatun",
  avatar: "/me.jpg", // placeholder cropped from LinkedIn; replace with a full-res photo
  resumePdf: "", // e.g. "/Tiatun-Resume.pdf" in client/public
  summary:
    "Full-stack product engineer who has launched more than 60 web products. I build and run data-heavy TypeScript apps end to end: React, Next.js and Astro on the frontend; Node and Postgres on the backend; Vercel, Railway, Neon and Cloudflare in production. My current platform, The Care Ratings, turns federal and state inspection data on 87,000+ care providers into ratings families can use, and reached 47,000+ visitors in 2026 through organic search alone. I ship fast with AI-assisted development (Claude Code) and care about clean data models, reliable pipelines and products people actually use.",
  education: [{ school: "Iowa State University", detail: "Business · 2014 – 2018" }],
  openTo: ["Software Engineer", "Application Developer", "Mobile App Developer", "Full-stack Engineer"],
};

/** Desktop wallpaper. Leave empty to use the built-in gradient. */
export const wallpaper = {
  image: "", // e.g. "/wallpaper.jpg" in client/public
};

export const projects: Project[] = [
  {
    id: "careratings",
    name: "The Care Ratings",
    tagline: "Compare 87,000+ nursing homes, home health, hospice and assisted living providers using CMS and state inspection data",
    url: "https://thecareratings.com",
    repo: "Watch-Digital/careratings",
    prs: 313,
    stack: ["Astro", "TypeScript", "Neon Postgres", "Stripe", "Umami", "Cloudflare"],
    status: "live",
    framework: "Astro",
    lastDeploy: "today", // DEMO
    branch: "main",
  },
  {
    id: "govconferences",
    name: "GovConferences + GovBidLab",
    tagline: "Government-contracting events marketplace (sister site govbidlab.com) with a Stripe advertiser portal and SAM.gov, USAspending and SBIR data",
    url: "https://govconferences.com",
    repo: "Watch-Digital/GovConferences",
    prs: 100,
    stack: ["TypeScript", "Node.js", "Neon Postgres", "Stripe", "Cloudflare"],
    status: "building",
    framework: "Node.js",
    lastDeploy: "1d ago", // DEMO
    branch: "main",
  },
  {
    id: "brandingkit",
    name: "BrandingKit.io",
    tagline: "SaaS that walks founders through a professional brand identity in 12 guided steps",
    url: "https://brandingkit.io",
    stack: ["Next.js", "Neon Postgres", "CI database"],
    status: "building",
    framework: "Next.js",
    lastDeploy: "3d ago", // DEMO
    branch: "main",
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
    id: "karma",
    name: "Karma.design",
    tagline: "Figma UI kits: 1,000+ wireframe blocks and 1,200+ components",
    url: "https://karma.design",
    stack: ["Figma", "Design systems"],
    status: "live",
  },
  {
    id: "govcon-data",
    name: "GovCon Data",
    tagline: "Federal-contractor intelligence: company enrichment, spending, contract expirations and forecasts", // TODO: confirm if this is Fedossier
    stack: ["Postgres", "ETL pipelines", "TypeScript"],
    status: "building",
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
  services: ["EC2", "S3", "SES"],
  buckets: [
    { name: "govcon-logos-****", use: "Organizer and agency logos for GovConferences" },
    { name: "app-uploads-****", use: "User uploads for NotionExperts" },
    { name: "file-storage-****", use: "General file storage" },
  ],
  ses: "Transactional email (sign-ups, claims, notifications)",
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
  project: "umami-analytics",
  services: [
    { name: "Umami", kind: "service", status: "Online", detail: "Self-hosted analytics" },
    { name: "Postiz", kind: "service", status: "Online", detail: "Social scheduler + Temporal" },
    { name: "Postgres", kind: "database", status: "Online", detail: "Analytics data" },
    { name: "Valkey", kind: "database", status: "Online", detail: "Cache" },
  ],
  others: ["Chatwoot support desk", "Formbricks surveys", "Elasticsearch", "Temporal cluster", "Classroom-GPT"],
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

export const linkedin = {
  headline: "Self-taught Full-stack Developer · Lead engineer of The Care Ratings and GovConferences",
  connections: "500+",
  about: profile.summary,
  experience: [
    { role: "Founder and Lead Engineer", org: "The Care Ratings", period: "Feb 2026 – Present", detail: "National care-ratings platform covering 87,000+ providers; 47,000+ visitors in 2026 with zero paid ads. ETL pipelines that ingest and version CMS and state licensing data into a ~110-table Postgres schema; verified owner-claim flow (SMS and postcard) and Stripe-backed premium plans; 594 ranking keywords and Domain Rating 33." },
    { role: "Founder and Lead Engineer", org: "GovConferences (formerly GovBidLab)", period: "Dec 2025 – Present", detail: "GovCon events marketplace with organizer claims, reviews and saved searches. Integrated SAM.gov, USAspending, GSA and SBIR data into one searchable Postgres model, with an AWS EC2 proxy for the SAM.gov API; built self-serve advertising and a referral newsletter." },
    { role: "Co-founder and Lead Engineer", org: "Insight Bible Inc.", period: "Apr 2023 – Jan 2026", detail: "AI/NLP Bible study app: search, study tools and language features built on natural-language processing." },
    { role: "Founder and Lead Engineer", org: "ADZA.io", period: "Oct 2015 – Dec 2018", detail: "Built and ran an ad server: campaign serving, targeting and reporting." },
  ],
  skills: ["TypeScript", "React", "Next.js", "Astro", "Node.js", "PostgreSQL", "ETL pipelines", "Vercel", "Railway", "Cloudflare", "Stripe", "Technical SEO"],
};

export const resume = {
  skills: {
    Languages: ["TypeScript", "JavaScript", "SQL", "HTML/CSS"],
    Frontend: ["React", "Next.js", "Astro", "Vite", "Tailwind CSS", "shadcn/Radix UI", "Framer Motion", "TanStack Query"],
    Backend: ["Node.js", "Express", "REST APIs", "Auth & sessions", "Drizzle ORM", "Stripe webhooks", "SMS & email delivery", "Rate limiting"],
    Data: ["PostgreSQL (Neon, Railway)", "Schema design", "ETL pipelines (CMS, SAM.gov, USAspending, GSA, SBIR)", "Redis/Valkey", "Elasticsearch", "pgvector"],
    "Cloud & DevOps": ["Vercel", "Railway", "Cloudflare", "Docker services", "Temporal", "CI databases", "Dev/prod separation"],
    "AI & Growth": ["Claude Code", "AI content agents", "Umami", "Google Analytics", "Ahrefs", "Technical SEO"],
  } as Record<string, string[]>,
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
