import { useEffect, useState } from "react";
import { Search, Wifi, Volume2, ChevronUp, Moon, Sun, Cloud, Network, Sparkles, BriefcaseBusiness } from "lucide-react";
import { APPS, AppIcon } from "./apps";
import { StartMark } from "./icons";
import { useOS } from "./store";
import { profile, projects } from "./data/portfolio";

function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="os-tray-btn os-clock tabular-nums" aria-label="Clock">
      <div>{now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}</div>
      <div className="hidden sm:block">{now.toLocaleDateString([], { month: "numeric", day: "numeric", year: "numeric" })}</div>
    </div>
  );
}

// Small count badges on taskbar icons, like unread counts. Only real numbers from the portfolio data.
const BADGES: Partial<Record<string, number>> = {
  projects: projects.filter((p) => p.status === "live").length,
};

export default function Taskbar() {
  const os = useOS();
  const pinned = APPS.filter((a) => a.pinned);
  const extra = APPS.filter((a) => !a.pinned && os.windows.some((w) => w.appId === a.id));
  const items = [...pinned, ...extra];
  const activeWin = os.windows.find((w) => w.id === os.activeId);
  const activeApp = activeWin && !activeWin.minimized ? activeWin.appId : undefined;

  return (
    <nav className="os-taskbar" aria-label="Taskbar">
      <div className="os-tb-left">
        <button
          className="os-widget hidden md:flex"
          title="About me"
          onClick={(e) => {
            e.stopPropagation();
            os.open("about");
          }}
        >
          <span className="os-widget-icon">
            <BriefcaseBusiness size={18} />
          </span>
          <span className="os-widget-text hidden xl:flex">
            <span>Open to work</span>
            <span>{profile.openTo[0]}</span>
          </span>
        </button>
      </div>

      <div className="os-taskbar-center">
        <button
          className={`os-tb-btn ${os.startOpen ? "is-pressed" : ""}`}
          aria-label="Start"
          onClick={(e) => {
            e.stopPropagation();
            os.setStart();
          }}
        >
          <StartMark />
        </button>
        <button
          className="os-tb-search hidden lg:flex"
          onClick={(e) => {
            e.stopPropagation();
            os.setStart(true);
            setTimeout(() => document.getElementById("os-start-search")?.focus(), 30);
          }}
        >
          <Search size={15} />
          <span className="flex-1 text-left">Search</span>
          <span className="os-tb-search-art" aria-hidden>
            <Sparkles size={11} />
          </span>
        </button>
        {items.map((app) => {
          const open = os.windows.some((w) => w.appId === app.id);
          const active = activeApp === app.id;
          const badge = BADGES[app.id];
          return (
            <button
              key={app.id}
              className={`os-tb-btn ${active ? "is-active" : ""}`}
              title={app.name}
              aria-label={badge ? `${app.name} (${badge})` : app.name}
              onClick={() => os.taskbarClick(app.id)}
            >
              <AppIcon app={app} size={24} radius={6} />
              {badge ? <span className="os-tb-badge">{badge}</span> : null}
              {open && <span className={`os-tb-dot ${active ? "wide" : ""}`} />}
            </button>
          );
        })}
      </div>

      <div className="os-tray">
        <button className="os-tray-btn hidden sm:flex" aria-label="Show hidden icons">
          <ChevronUp size={15} />
        </button>
        <button
          className="os-tray-btn"
          aria-label="Toggle theme"
          title="Toggle light / dark"
          onClick={() => os.setTheme(os.theme === "dark" ? "light" : "dark")}
        >
          {os.theme === "dark" ? <Moon size={15} /> : <Sun size={15} />}
        </button>
        <div className="os-tray-btn hidden sm:flex gap-[10px]" aria-hidden>
          <Cloud size={15} />
          <Network size={15} />
          <Wifi size={15} />
          <Volume2 size={15} />
        </div>
        <Clock />
      </div>
    </nav>
  );
}
