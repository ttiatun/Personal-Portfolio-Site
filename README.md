<div align="center">

# Tiatun OS

**My portfolio, built as a Windows 11 style desktop that runs in the browser.**

Every app in the taskbar is a tool I use to build and ship products. Open one to see the real work behind it.

[**Open the live site →**](https://tiatun.com) &nbsp;·&nbsp; [LinkedIn](https://www.linkedin.com/in/tiatun/) &nbsp;·&nbsp; [Classic one-page version](https://tiatun.com/classic)

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React_18-20232A?logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite_7-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?logo=framer&logoColor=white)
![Express](https://img.shields.io/badge/Express_5-000000?logo=express&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on_Vercel-000000?logo=vercel&logoColor=white)
![Claude Code](https://img.shields.io/badge/Reviewed_by-Claude_Code-D97757?logo=anthropic&logoColor=white)

<br/>

![Tiatun OS demo: boot, open Projects, Vercel, Resume, the Start menu and Claude Code](docs/screenshots/demo.webp)

</div>

## Who I am

I'm Tiatun, a **founder and solution architect** based in Atlanta. I start with the business problem, design the system that solves it, then build and run it end to end. I've launched more than 60 web products. I architect data pipelines and cloud infrastructure on Vercel, AWS, Cloudflare, Railway and Neon, automate business processes with self-hosted workflow, support and analytics stacks, and design the brand and interface myself. I direct AI coding agents (Claude Code, OpenAI Codex, Cursor, Google Antigravity) to ship production code fast.

My current platform, [The Care Ratings](https://thecareratings.com), turns federal and state inspection data on 87,000+ care providers into ratings families can use. It reached 47,000+ visitors in 2026 through organic search alone.

I'm looking for a solutions architect, founding engineer, automation or product engineering role, hybrid or remote.

## Why a desktop?

A resume lists tools. This site lets you open them. Each window is a faithful, read-only take on the dashboard I actually use (Vercel, AWS, Neon, GitHub Actions, analytics), filled with my real projects instead of screenshots on a page. It also shows I can build a non-trivial UI: a window manager, a taskbar, a Start menu with search, and a layout that works on a phone.

## Screenshots

| Desktop | Start menu |
| --- | --- |
| ![Desktop with app icons, taskbar and welcome card](docs/screenshots/desktop.webp) | ![Start menu with pinned apps, search and recommended projects](docs/screenshots/start-menu.webp) |
| **Resume** | **Projects** (File Explorer) |
| ![Resume window with summary, skills and experience](docs/screenshots/resume.webp) | ![Projects window listing each product with stack and status](docs/screenshots/projects.webp) |
| **Vercel** | **AWS console** |
| ![Vercel-style dashboard of live projects](docs/screenshots/vercel.webp) | ![AWS-style console with EC2, S3 and SES](docs/screenshots/aws.webp) |
| **Claude Code** | **GitHub Actions** |
| ![Scripted Claude Code session building a feature](docs/screenshots/claude-code.webp) | ![GitHub Actions workflow runs](docs/screenshots/github.webp) |
| **Neon** | **Analytics** |
| ![Neon Postgres projects and SQL editor](docs/screenshots/neon.webp) | ![Umami and Google Analytics traffic for The Care Ratings](docs/screenshots/analytics.webp) |

<p align="center"><img src="docs/screenshots/mobile.webp" alt="The desktop on a phone" width="300"/></p>

## Features

- **Window manager.** Open, focus, drag, resize, minimize, maximize and close windows, each with its own z-order and taskbar button.
- **Start menu and search.** Pinned apps, recommended projects and search across apps, projects and skills.
- **17 apps.** Resume, Projects, Vercel, AWS, Claude Code, GitHub, Neon, Upstash, Railway, Analytics, Cloudflare, Ahrefs, Design, LinkedIn, a Browser that opens live sites in a window, and Settings.
- **Light and dark themes** and a Windows 11 boot screen, quick settings and notification toast.
- **Responsive.** On touch screens icons open with one tap and windows fill the screen.
- **One data file.** Every profile detail, project and dashboard number lives in [`client/src/os/data/portfolio.ts`](client/src/os/data/portfolio.ts).
- **Classic fallback.** The previous one-page site still lives at [`/classic`](https://tiatun.com/classic).

## Tech stack

| Layer | Tools |
| --- | --- |
| UI | React 18, TypeScript, Tailwind CSS, Framer Motion, Radix UI and shadcn/ui, lucide-react, Recharts |
| Routing and data | wouter, TanStack Query, zod |
| Build | Vite 7, esbuild via `tsx` |
| Server | Express 5 for local development, a Vercel serverless function for `/api/contact` |
| Hosting | Vercel (static build plus `api/` functions) |
| CI | Claude Code review on Blacksmith runners, required before merge |

## Architecture

```mermaid
flowchart LR
  data["portfolio.ts<br/>(all content)"] --> apps
  subgraph Browser["Browser (React SPA)"]
    store["OS store<br/>useReducer: windows, focus, theme, Start"]
    desktop["Desktop + Taskbar + Start menu"]
    apps["App windows<br/>Resume, Projects, Vercel, AWS, ..."]
    desktop -- "open(appId)" --> store
    store --> win["Window frame<br/>drag, resize, min/max"]
    win --> apps
  end
  subgraph Vercel
    static["Static build<br/>dist/public"]
    fn["api/contact.ts<br/>serverless function"]
  end
  static --> Browser
  Browser -- "POST /api/contact" --> fn
```

```
client/src/
  os/
    Desktop.tsx      boot screen, desktop icons, welcome toast
    Taskbar.tsx      taskbar, clock, quick settings
    StartMenu.tsx    pinned apps, search, recommended
    Window.tsx       window frame: drag, focus, minimize, maximize
    store.tsx        reducer for windows, focus order and theme
    apps.tsx         app registry (id, name, icon, default size)
    apps/            one component per app window
    data/portfolio.ts  the only file you edit for content
  pages/classic.tsx  the previous one-page site
api/contact.ts       contact form endpoint on Vercel
```

## CI: every pull request gets a Claude security review

Pull requests are reviewed by Claude Code in [`.github/workflows/claude-review.yml`](.github/workflows/claude-review.yml) on Blacksmith runners. The **Review** check fails on serious findings, and it is meant to be required before anything merges to `main`.

The workflow is built to be safe on a public repository:

- Only people with write access can trigger a review, never a bot and never a fork. That check runs before the code is checked out or the token is touched.
- Claude has no shell. It can read the checkout and a few prepared files, and it can only post comments on code lines. It never approves, merges or pushes.
- Nothing from the pull request is installed or run, and the reviewer's instructions come from the base branch, so a pull request can't rewrite its own reviewer.
- It signs in with a Claude subscription token stored as a repository secret, not a pay-per-call API key.

## Run it locally

Requires Node.js 20 or newer.

```bash
git clone https://github.com/ttiatun/Personal-Portfolio-Site.git
cd Personal-Portfolio-Site
npm ci
npm run dev          # http://localhost:5000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Express + Vite dev server with hot reload (set `PORT` to change the port) |
| `npm run build` | Builds the client to `dist/public` and the server to `dist/index.cjs` |
| `npm start` | Runs the production build |
| `npm run check` | Type-checks the project |

No environment variables or database are needed to run the site.

## Make it yours: edit `portfolio.ts`

All content is in [`client/src/os/data/portfolio.ts`](client/src/os/data/portfolio.ts). You never need to touch the components to change what the desktop says.

```ts
export const profile = {
  name: "Tiatun",
  title: "Founder · Solution Architect · Automation Expert · Full-stack Developer & Designer",
  website: "https://tiatun.com",
  avatar: "/me.jpg",          // files in client/public
  resumePdf: "/Tiatun-Resume.pdf", // regenerate with npm run resume:pdf
  // ...
};

export const projects: Project[] = [
  {
    id: "careratings",
    name: "The Care Ratings",
    url: "https://thecareratings.com",   // opens in the Browser window
    repo: "Watch-Digital/careratings",   // shown in GitHub
    stack: ["Astro", "TypeScript", "Neon Postgres"],
    status: "live",                      // "live" | "building" | "planned"
  },
];
```

- **Profile and resume:** `profile` (summary, education) and `resume.skills`; work history is in `linkedin`.
- **Projects:** `projects` feeds the Projects, Vercel, GitHub and Browser windows.
- **Dashboards:** `aws`, `neon`, `railway`, `analytics`, `cloudflare` and the rest each feed one window.
- Values marked `// DEMO` are placeholders. Replace them with real numbers or remove them.
- Keep secrets out: show names and usage, never account IDs, IP addresses, keys or connection strings.

## License

The source code is released under the [MIT License](LICENSE). My name, photos, logos, project descriptions and other personal content are not covered by it: please don't reuse them as your own.
