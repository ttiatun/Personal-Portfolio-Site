import type { ComponentType, ReactNode } from "react";
import {
  SiAmazonwebservices,
  SiVercel,
  SiClaude,
  SiGithub,
  SiUpstash,
  SiRailway,
  SiCloudflare,
  SiLinkedin,
  SiGoogleanalytics,
} from "react-icons/si";
import { FileUser, Palette, Globe, FolderOpen, Settings2 } from "lucide-react";

import AboutApp from "./apps/AboutApp";
import VercelApp from "./apps/VercelApp";
import AwsApp from "./apps/AwsApp";
import ClaudeApp from "./apps/ClaudeApp";
import GithubApp from "./apps/GithubApp";
import NeonApp from "./apps/NeonApp";
import UpstashApp from "./apps/UpstashApp";
import RailwayApp from "./apps/RailwayApp";
import AnalyticsApp from "./apps/AnalyticsApp";
import CloudflareApp from "./apps/CloudflareApp";
import AhrefsApp from "./apps/AhrefsApp";
import DesignApp from "./apps/DesignApp";
import LinkedinApp from "./apps/LinkedinApp";
import BrowserApp from "./apps/BrowserApp";
import ProjectsApp from "./apps/ProjectsApp";
import SettingsApp from "./apps/SettingsApp";

export type AppId =
  | "about"
  | "projects"
  | "vercel"
  | "aws"
  | "claude"
  | "github"
  | "neon"
  | "upstash"
  | "railway"
  | "analytics"
  | "cloudflare"
  | "ahrefs"
  | "design"
  | "linkedin"
  | "browser"
  | "settings";

export interface AppProps {
  /** Free-form launch arguments, e.g. a URL for the browser. */
  args?: Record<string, string>;
}

export interface AppDef {
  id: AppId;
  name: string;
  /** Tile background behind the glyph. */
  tile: string;
  glyph: ReactNode;
  component: ComponentType<AppProps>;
  /** Default window size. */
  size: { w: number; h: number };
  /** Title-bar theme for the window chrome. */
  chrome?: "dark" | "light";
  pinned?: boolean; // show on taskbar
  desktop?: boolean; // show on desktop
  description: string;
}

/* Small original marks for tools without a bundled icon. */
const NeonGlyph = () => (
  <svg viewBox="0 0 24 24" width="62%" height="62%" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round">
    <path d="M5 19V5h14v9.5a2.5 2.5 0 0 1-4.3 1.7L9 10v9z" />
  </svg>
);
const AhrefsGlyph = () => (
  <span style={{ fontWeight: 800, fontSize: "0.95em", letterSpacing: "-0.04em", fontFamily: "Inter, system-ui" }}>ah</span>
);

export const APPS: AppDef[] = [
  {
    id: "about",
    name: "Resume",
    tile: "linear-gradient(135deg,#3b82f6,#6366f1)",
    glyph: <FileUser size="58%" strokeWidth={1.8} />,
    component: AboutApp,
    size: { w: 860, h: 640 },
    chrome: "light",
    pinned: true,
    desktop: true,
    description: "About me, skills and experience",
  },
  {
    id: "projects",
    name: "Projects",
    tile: "linear-gradient(135deg,#f59e0b,#f97316)",
    glyph: <FolderOpen size="58%" strokeWidth={1.8} />,
    component: ProjectsApp,
    size: { w: 820, h: 560 },
    chrome: "light",
    pinned: true,
    desktop: true,
    description: "Everything I've built",
  },
  {
    id: "vercel",
    name: "Vercel",
    tile: "#000",
    glyph: <SiVercel size="48%" />,
    component: VercelApp,
    size: { w: 980, h: 640 },
    chrome: "dark",
    pinned: true,
    desktop: true,
    description: "Deployed projects; open any live site",
  },
  {
    id: "aws",
    name: "AWS",
    tile: "#232f3e",
    glyph: <SiAmazonwebservices size="66%" color="#ff9900" />,
    component: AwsApp,
    size: { w: 1000, h: 640 },
    chrome: "dark",
    pinned: true,
    desktop: true,
    description: "EC2, S3 and services I run",
  },
  {
    id: "claude",
    name: "Claude Code",
    tile: "#d97757",
    glyph: <SiClaude size="58%" color="#fff" />,
    component: ClaudeApp,
    size: { w: 820, h: 560 },
    chrome: "dark",
    pinned: true,
    desktop: true,
    description: "How I build with an AI pair programmer",
  },
  {
    id: "github",
    name: "GitHub",
    tile: "#0d1117",
    glyph: <SiGithub size="58%" color="#fff" />,
    component: GithubApp,
    size: { w: 960, h: 620 },
    chrome: "dark",
    pinned: true,
    desktop: true,
    description: "Repos and GitHub Actions",
  },
  {
    id: "neon",
    name: "Neon",
    tile: "#0c0d0d",
    glyph: <span style={{ color: "#34d59a", display: "grid", placeItems: "center", width: "100%", height: "100%" }}><NeonGlyph /></span>,
    component: NeonApp,
    size: { w: 960, h: 600 },
    chrome: "dark",
    pinned: true,
    desktop: true,
    description: "Serverless Postgres databases",
  },
  {
    id: "upstash",
    name: "Upstash",
    tile: "#111",
    glyph: <SiUpstash size="56%" color="#00e9a3" />,
    component: UpstashApp,
    size: { w: 900, h: 560 },
    chrome: "dark",
    pinned: true,
    description: "Redis and QStash",
  },
  {
    id: "railway",
    name: "Railway",
    tile: "#13111c",
    glyph: <SiRailway size="54%" color="#fff" />,
    component: RailwayApp,
    size: { w: 960, h: 600 },
    chrome: "dark",
    pinned: true,
    description: "Backend services and databases",
  },
  {
    id: "analytics",
    name: "Analytics",
    tile: "linear-gradient(135deg,#f9ab00,#e37400)",
    glyph: <SiGoogleanalytics size="54%" color="#fff" />,
    component: AnalyticsApp,
    size: { w: 980, h: 640 },
    chrome: "light",
    pinned: true,
    desktop: true,
    description: "Traffic from Google Analytics and Umami",
  },
  {
    id: "cloudflare",
    name: "Cloudflare",
    tile: "#fff",
    glyph: <SiCloudflare size="64%" color="#f38020" />,
    component: CloudflareApp,
    size: { w: 960, h: 600 },
    chrome: "light",
    pinned: true,
    description: "Domains, DNS and edge",
  },
  {
    id: "ahrefs",
    name: "Ahrefs",
    tile: "#054ada",
    glyph: <span style={{ color: "#fff", fontSize: 20 }}><AhrefsGlyph /></span>,
    component: AhrefsApp,
    size: { w: 960, h: 600 },
    chrome: "light",
    pinned: true,
    description: "SEO research and rankings",
  },
  {
    id: "design",
    name: "Design",
    tile: "linear-gradient(135deg,#ec4899,#8b5cf6)",
    glyph: <Palette size="56%" strokeWidth={1.8} />,
    component: DesignApp,
    size: { w: 900, h: 600 },
    chrome: "dark",
    pinned: true,
    desktop: true,
    description: "Affinity, Blender and DaVinci Resolve",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    tile: "#0a66c2",
    glyph: <SiLinkedin size="52%" color="#fff" />,
    component: LinkedinApp,
    size: { w: 880, h: 640 },
    chrome: "light",
    pinned: true,
    desktop: true,
    description: "My professional profile",
  },
  {
    id: "browser",
    name: "Browser",
    tile: "linear-gradient(135deg,#06b6d4,#2563eb)",
    glyph: <Globe size="56%" strokeWidth={1.8} />,
    component: BrowserApp,
    size: { w: 1080, h: 700 },
    chrome: "light",
    description: "Open live projects",
  },
  {
    id: "settings",
    name: "Settings",
    tile: "linear-gradient(135deg,#64748b,#334155)",
    glyph: <Settings2 size="56%" strokeWidth={1.8} />,
    component: SettingsApp,
    size: { w: 720, h: 520 },
    chrome: "light",
    description: "Theme and wallpaper",
  },
];

export const APP_MAP = Object.fromEntries(APPS.map((a) => [a.id, a])) as Record<AppId, AppDef>;

export function AppIcon({ app, size = 40, radius }: { app: AppDef; size?: number; radius?: number }) {
  return (
    <span
      className="os-appicon"
      style={{
        width: size,
        height: size,
        borderRadius: radius ?? Math.round(size * 0.24),
        background: app.tile,
        fontSize: size * 0.5,
        color: "#fff",
      }}
      aria-hidden
    >
      {app.glyph}
    </span>
  );
}
