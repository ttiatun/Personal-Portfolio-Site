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
  location: "United States", // DEMO
  email: "hello@tiatun.com", // DEMO
  website: "https://tiatun.com",
  linkedin: "https://www.linkedin.com/in/", // TODO: add your profile slug
  github: "https://github.com/ttiatun",
  avatar: "", // e.g. "/me.jpg" in client/public
  resumePdf: "", // e.g. "/Tiatun-Resume.pdf" in client/public
  summary:
    "Full-stack product engineer who has launched more than 60 web products. I build and run data-heavy TypeScript apps end to end: React, Next.js and Astro on the frontend; Node and Postgres on the backend; Vercel, Railway, Neon and Cloudflare in production. My current platform, The Care Ratings, turns federal and state inspection data on 87,000+ care providers into ratings families can use, and reached 47,000+ visitors in 2026 through organic search alone. I ship fast with AI-assisted development (Claude Code) and care about clean data models, reliable pipelines and products people actually use.",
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
  region: "us-east-1",
  instances: [
    { id: "i-0a1b2c3d4e5f", name: "api-prod", type: "t3.medium", state: "running", az: "us-east-1a", ip: "10.0.1.24", checks: "2/2" }, // DEMO
    { id: "i-0f9e8d7c6b5a", name: "worker-queue", type: "t3.small", state: "running", az: "us-east-1b", ip: "10.0.2.11", checks: "2/2" }, // DEMO
    { id: "i-0123abcd4567", name: "staging", type: "t3.micro", state: "stopped", az: "us-east-1a", ip: "-", checks: "-" }, // DEMO
  ],
  services: ["EC2", "S3", "Lambda", "RDS", "CloudFront", "Route 53", "IAM", "CloudWatch", "SES"],
  buckets: ["assets-prod", "user-uploads", "db-backups"], // DEMO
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
  headline: "Full-stack Product Engineer · Founder of The Care Ratings",
  connections: "500+", // DEMO
  about: profile.summary,
  experience: [
    { role: "Founder & Engineer", org: "The Care Ratings", period: "Present", detail: "National care-ratings platform covering 87,000+ providers; 47,000+ visitors in 2026 with zero paid ads. ETL pipelines that ingest and version CMS and state licensing data into a ~110-table Postgres schema; verified owner-claim flow (SMS and postcard) and Stripe-backed premium plans; 594 ranking keywords and Domain Rating 33." },
    { role: "Founder & Engineer", org: "GovConferences + GovBidLab", period: "Present", detail: "GovCon events marketplace with organizer claims, reviews and saved searches. Integrated SAM.gov, USAspending, GSA and SBIR data into one searchable Postgres model; built self-serve advertising and a referral newsletter." },
    { role: "Independent product builder", org: "60+ launched web products", period: "Earlier", detail: "Marketplaces, SaaS and design tools including NotionExperts.com, Karma.design and MVPrecipes.com." },
  ], // TODO: dates from LinkedIn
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
