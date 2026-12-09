import { useEffect, useState } from "react";
import { Search, Wifi, Volume2, BatteryFull, ChevronUp, Moon, Sun } from "lucide-react";
import { APPS, AppIcon } from "./apps";
import { StartMark } from "./icons";
import { useOS } from "./store";

function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="text-right leading-tight text-[11.5px] px-2 tabular-nums">
      <div>{now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}</div>
      <div className="hidden sm:block">{now.toLocaleDateString([], { month: "numeric", day: "numeric", year: "numeric" })}</div>
    </div>
  );
}

export default function Taskbar() {
  const os = useOS();
  const pinned = APPS.filter((a) => a.pinned);
  const extra = APPS.filter((a) => !a.pinned && os.windows.some((w) => w.appId === a.id));
  const items = [...pinned, ...extra];
  const activeApp = os.windows.find((w) => w.id === os.activeId)?.appId;

  return (
    <nav className="os-taskbar" aria-label="Taskbar">
      <div className="hidden md:block w-[180px]" />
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
          <span>Search</span>
        </button>
        {items.map((app) => {
          const open = os.windows.some((w) => w.appId === app.id);
          const active = activeApp === app.id && !os.windows.find((w) => w.id === os.activeId)?.minimized;
          return (
            <button
              key={app.id}
              className={`os-tb-btn ${active ? "is-active" : ""}`}
              title={app.name}
              aria-label={app.name}
              onClick={() => os.taskbarClick(app.id)}
            >
              <AppIcon app={app} size={26} radius={7} />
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
        <div className="os-tray-btn hidden sm:flex gap-2" aria-hidden>
          <Wifi size={15} />
          <Volume2 size={15} />
          <BatteryFull size={15} />
        </div>
        <Clock />
      </div>
    </nav>
  );
}
