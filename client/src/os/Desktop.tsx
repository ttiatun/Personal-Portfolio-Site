import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { APPS, AppIcon } from "./apps";
import { OSProvider, useOS } from "./store";
import Window from "./Window";
import Taskbar from "./Taskbar";
import { StartMark } from "./icons";
import StartMenu from "./StartMenu";
import { profile, wallpaper } from "./data/portfolio";
import "./os.css";

function Wallpaper() {
  const { wallpaper: wp, theme } = useOS();
  if (wp) return <div className="os-wallpaper" style={{ backgroundImage: `url(${wp})` }} />;
  return <div className={`os-wallpaper os-wallpaper-default ${theme}`} />;
}

function DesktopIcons() {
  const os = useOS();
  const [sel, setSel] = useState<string | null>(null);
  const isTouch = typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;
  return (
    <div className="os-desktop-icons" onClick={() => setSel(null)}>
      {APPS.filter((a) => a.desktop).map((a) => (
        <button
          key={a.id}
          className={`os-desktop-icon ${sel === a.id ? "is-selected" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            if (isTouch) os.open(a.id);
            else setSel(a.id);
          }}
          onDoubleClick={() => os.open(a.id)}
          onKeyDown={(e) => e.key === "Enter" && os.open(a.id)}
        >
          <AppIcon app={a} size={44} />
          <span>{a.name}</span>
        </button>
      ))}
    </div>
  );
}

function Welcome() {
  const os = useOS();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShow(true), 900);
    return () => clearTimeout(t);
  }, []);
  if (!show || os.windows.length > 0) return null;
  return (
    <div className="os-toast" role="status">
      <button className="os-toast-x" aria-label="Dismiss" onClick={() => setShow(false)}>
        <X size={14} />
      </button>
      <div className="flex items-center gap-3">
        <span className="os-avatar !w-10 !h-10 !text-base">{profile.avatar ? <img src={profile.avatar} alt="" /> : profile.name[0]}</span>
        <div>
          <div className="text-[13px] font-semibold">Hi, I'm {profile.name}</div>
          <div className="text-[12px] opacity-75">{profile.title}</div>
        </div>
      </div>
      <p className="text-[12px] opacity-80 mt-3 leading-relaxed">
        This desktop is my portfolio. Every app in the taskbar is a tool I use to build and ship products.
      </p>
      <div className="flex gap-2 mt-3">
        <button
          className="os-btn-primary"
          onClick={() => {
            os.open("about");
            setShow(false);
          }}
        >
          Open my resume
        </button>
        <button
          className="os-btn"
          onClick={() => {
            os.open("projects");
            setShow(false);
          }}
        >
          See projects
        </button>
      </div>
    </div>
  );
}

function Boot({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 1300);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <div className="os-boot" onClick={onDone}>
      <StartMark size={64} />
      <div className="os-spinner" />
    </div>
  );
}

function Shell() {
  const os = useOS();
  const [booted, setBooted] = useState(() => sessionStorage.getItem("os-booted") === "1");

  useEffect(() => {
    // The Windows/Cmd key toggles Start only when tapped alone, so shortcuts
    // like Cmd+C or Win+Tab are left alone. Typing in inputs is ignored.
    let metaAlone = false;
    const typing = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      return !!t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
    };
    const onDown = (e: KeyboardEvent) => {
      if (e.key === "Meta") { metaAlone = !e.repeat || metaAlone; return; }
      metaAlone = false;
      if (e.key !== "Escape") return;
      if (e.ctrlKey) { if (!typing(e)) os.setStart(); }
      else os.setStart(false);
    };
    const onUp = (e: KeyboardEvent) => {
      if (e.key === "Meta" && metaAlone && !typing(e)) os.setStart();
      if (e.key === "Meta") metaAlone = false;
    };
    // Cmd+click (open in new tab) or Cmd+scroll is a chord too.
    const onPointer = () => { metaAlone = false; };
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    window.addEventListener("pointerdown", onPointer, true);
    window.addEventListener("wheel", onPointer, true);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
      window.removeEventListener("pointerdown", onPointer, true);
      window.removeEventListener("wheel", onPointer, true);
    };
  }, [os]);

  return (
    <div className={`os-root ${os.theme}`} onClick={() => os.startOpen && os.setStart(false)}>
      {!booted && (
        <Boot
          onDone={() => {
            sessionStorage.setItem("os-booted", "1");
            setBooted(true);
          }}
        />
      )}
      <Wallpaper />
      <DesktopIcons />
      <div className="os-windows">
        {os.windows.map((w) => (
          <Window key={w.id} win={w} />
        ))}
      </div>
      <StartMenu />
      {booted && <Welcome />}
      <Taskbar />
    </div>
  );
}

export default function Desktop() {
  return (
    <OSProvider initialWallpaper={wallpaper.image}>
      <Shell />
    </OSProvider>
  );
}
