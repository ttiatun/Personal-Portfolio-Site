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
  stack: string[];
  status: ProjectStatus;
  framework?: string; // shown in the Vercel view
  lastDeploy?: string;
  branch?: string;
}

export const profile = {
  name: "Tiatun",
  title: "Software Engineer · Full-stack & Mobile App Developer",
  location: "United States", // DEMO
  email: "hello@tiatun.com", // DEMO
  website: "https://tiatun.com",
  linkedin: "https://www.linkedin.com/in/", // DEMO: add your profile slug
  github: "https://github.com/ttiatun",
  avatar: "", // e.g. "/me.jpg" in client/public
  resumePdf: "", // e.g. "/Tiatun-Resume.pdf" in client/public
  summary:
    "I design, build and ship production web and mobile apps end to end: Next.js and React front ends, Postgres and Redis back ends, CI/CD on GitHub Actions, and infrastructure on Vercel, AWS, Railway and Cloudflare. I run my own products, so I own everything from schema design to analytics and SEO.",
  openTo: ["Software Engineer", "Application Developer", "Mobile App Developer", "Full-stack Engineer"],
};

/** Desktop wallpaper. Leave empty to use the built-in gradient. */
export const wallpaper = {
  image: "", // e.g. "/wallpaper.jpg" in client/public
};

export const projects: Project[] = [
  {
    id: "fedossier",
    name: "Fedossier",
    tagline: "Federal contracting intelligence for small businesses", // DEMO
    url: "", // DEMO: add live URL
    repo: "ttiatun/fedossier", // DEMO
    stack: ["Next.js", "TypeScript", "Neon Postgres", "Upstash"],
    status: "building",
    framework: "Next.js",
    lastDeploy: "2h ago",
    branch: "main",
  },
  {
    id: "kratings",
    name: "K Ratings",
    tagline: "Ratings and rankings platform", // DEMO
    url: "", // DEMO
    repo: "ttiatun/kratings", // DEMO
    stack: ["Next.js", "Postgres", "Umami"],
    status: "live",
    framework: "Next.js",
    lastDeploy: "1d ago",
    branch: "main",
  },
  {
    id: "golf-conferences",
    name: "Golf Conferences",
    tagline: "Directory of golf conferences and events", // DEMO
    url: "", // DEMO
    repo: "ttiatun/golf-conferences", // DEMO
    stack: ["Next.js", "Cloudflare", "Google Analytics"],
    status: "live",
    framework: "Next.js",
    lastDeploy: "3d ago",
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
  {
    id: "bible",
    name: "Bible (in development)",
    tagline: "Unreleased project", // DEMO
    stack: ["React Native", "Expo"],
    status: "planned",
    framework: "Expo",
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
    { name: "CI · lint, typecheck, test", repo: "fedossier", status: "success", branch: "main", duration: "2m 14s", when: "12 min ago" },
    { name: "Deploy preview", repo: "kratings", status: "success", branch: "feat/search", duration: "1m 02s", when: "1 h ago" },
    { name: "Nightly data sync", repo: "golf-conferences", status: "running", branch: "main", duration: "—", when: "now" },
    { name: "CI · lint, typecheck, test", repo: "Personal-Portfolio-Site", status: "failure", branch: "fix/layout", duration: "48s", when: "2 d ago" },
  ], // DEMO
};

export const neon = {
  projects: [
    { name: "fedossier-db", region: "aws-us-east-2", pg: 17, branches: ["main", "preview/pr-42", "dev"], storage: "412 MB", computeHours: 38.2 },
    { name: "kratings-db", region: "aws-us-east-1", pg: 16, branches: ["main", "dev"], storage: "1.3 GB", computeHours: 61.5 },
  ], // DEMO
  sampleQuery: "SELECT slug, title, rating\nFROM listings\nORDER BY rating DESC\nLIMIT 5;",
  sampleRows: [
    { slug: "pebble-beach-summit", title: "Pebble Beach Summit", rating: 4.9 },
    { slug: "pga-merch-show", title: "PGA Merchandise Show", rating: 4.8 },
    { slug: "golf-biz-expo", title: "Golf Business Expo", rating: 4.6 },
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
  project: "fedossier-backend", // DEMO
  services: [
    { name: "api", kind: "service", status: "Online", detail: "Node 20 · Express" },
    { name: "worker", kind: "service", status: "Online", detail: "BullMQ consumer" },
    { name: "Postgres", kind: "database", status: "Online", detail: "Volume 5 GB" },
    { name: "Redis", kind: "database", status: "Online", detail: "Volume 1 GB" },
  ], // DEMO
};

export const analytics = {
  // Replace with real numbers (or wire to the Umami API later).
  sites: [
    { name: "K Ratings", visitors: 48200, pageviews: 131000, bounce: 41, avg: "2m 31s" },
    { name: "Golf Conferences", visitors: 22700, pageviews: 64100, bounce: 47, avg: "1m 58s" },
  ], // DEMO
  daily: [320, 410, 380, 520, 610, 580, 740, 690, 820, 910, 870, 1020, 1100, 980, 1210, 1340, 1280, 1450, 1390, 1520, 1610, 1580, 1720, 1810], // DEMO
  sources: [
    { name: "Google", value: 61 },
    { name: "Direct", value: 18 },
    { name: "Reddit", value: 9 },
    { name: "X / Twitter", value: 7 },
    { name: "Other", value: 5 },
  ], // DEMO
};

export const cloudflare = {
  domains: [
    { name: "tiatun.com", status: "Active", plan: "Free", ssl: "Full (strict)", requests: "212K" },
    { name: "kratings.com", status: "Active", plan: "Free", ssl: "Full (strict)", requests: "1.4M" },
    { name: "golfconferences.com", status: "Active", plan: "Free", ssl: "Full", requests: "640K" },
    { name: "fedossier.com", status: "Pending", plan: "Free", ssl: "—", requests: "—" },
  ], // DEMO: replace with your real zones
  dns: [
    { type: "A", name: "@", content: "76.76.21.21", proxied: true },
    { type: "CNAME", name: "www", content: "cname.vercel-dns.com", proxied: false },
    { type: "MX", name: "@", content: "mx.mailprovider.com", proxied: false },
    { type: "TXT", name: "@", content: "v=spf1 include:_spf…", proxied: false },
  ], // DEMO
};

export const ahrefs = {
  target: "kratings.com", // DEMO
  dr: 34,
  backlinks: 2810,
  refDomains: 412,
  organicKeywords: 5130,
  organicTraffic: 18400,
  keywords: [
    { keyword: "best golf conferences 2026", volume: 1900, position: 3, kd: 12 },
    { keyword: "golf industry events", volume: 1300, position: 5, kd: 18 },
    { keyword: "k ratings", volume: 880, position: 1, kd: 4 },
    { keyword: "golf trade shows", volume: 720, position: 7, kd: 21 },
  ], // DEMO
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
  headline: "Software Engineer · Full-stack & Mobile · Founder", // DEMO
  connections: "500+", // DEMO
  about: profile.summary,
  experience: [
    { role: "Founder & Engineer", org: "Independent products", period: "2023 – Present", detail: "Built and shipped Fedossier, K Ratings and Golf Conferences: full-stack web apps on Vercel, Neon, Upstash and Cloudflare." }, // DEMO
    { role: "Government Contract Advisor", org: "—", period: "—", detail: "Advised small businesses on federal contracting." }, // DEMO
  ],
  skills: ["TypeScript", "React", "Next.js", "React Native", "Node.js", "PostgreSQL", "Redis", "AWS", "Vercel", "GitHub Actions", "Cloudflare", "SEO"],
};

export const resume = {
  skills: {
    Languages: ["TypeScript", "JavaScript", "SQL", "Python"],
    Frontend: ["React", "Next.js", "React Native / Expo", "Tailwind CSS"],
    Backend: ["Node.js", "Express", "PostgreSQL (Neon)", "Redis (Upstash)", "REST"],
    "Cloud & DevOps": ["AWS (EC2, S3, Lambda)", "Vercel", "Railway", "Cloudflare", "GitHub Actions"],
    "Growth & Data": ["Google Analytics", "Umami", "Ahrefs", "Technical SEO"],
    "AI tooling": ["Claude Code", "LLM APIs", "Agentic workflows"],
  } as Record<string, string[]>,
};

export const claudeCode = {
  // A scripted session shown in the Claude Code window.
  session: [
    { kind: "prompt", text: "add rate limiting to the /api/search route using Upstash" },
    { kind: "tool", text: "Read  app/api/search/route.ts" },
    { kind: "tool", text: "Edit  app/api/search/route.ts  (+18 −2)" },
    { kind: "tool", text: "Bash  npm run test -- search" },
    { kind: "out", text: "✓ 14 tests passed" },
    { kind: "reply", text: "Added a sliding-window limiter (20 req / 10 s per IP) with @upstash/ratelimit. Requests over the limit now get a 429 with a Retry-After header. Tests pass." },
    { kind: "prompt", text: "open a PR for it" },
    { kind: "tool", text: "Bash  git push -u origin feat/rate-limit" },
    { kind: "reply", text: "Opened PR #57 “Rate-limit search API”. CI is running." },
  ] as { kind: "prompt" | "tool" | "out" | "reply"; text: string }[],
};
