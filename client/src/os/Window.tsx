import { useRef, type PointerEvent as RPointerEvent } from "react";
import { APP_MAP, AppIcon } from "./apps";
import { TASKBAR_H, useOS, type Win } from "./store";

const MIN_W = 340;
const MIN_H = 240;

export default function Window({ win }: { win: Win }) {
  const os = useOS();
  const app = APP_MAP[win.appId];
  const App = app.component;
  const active = os.activeId === win.id;
  const drag = useRef<{ sx: number; sy: number; ox: number; oy: number; mode: "move" | "resize" } | null>(null);
  const chrome = app.chrome ?? (os.theme === "dark" ? "dark" : "light");

  const begin = (e: RPointerEvent, mode: "move" | "resize") => {
    if (win.maximized && mode === "resize") return;
    if ((e.target as HTMLElement).closest("button")) return;
    os.focus(win.id);
    if (window.innerWidth < 768) return; // mobile windows are always full screen
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    drag.current = {
      sx: e.clientX,
      sy: e.clientY,
      ox: mode === "move" ? win.x : win.w,
      oy: mode === "move" ? win.y : win.h,
      mode,
    };
  };

  const onMove = (e: RPointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.sx;
    const dy = e.clientY - d.sy;
    if (d.mode === "move") {
      if (win.maximized) {
        // Dragging a maximized window restores it under the cursor.
        if (Math.abs(dx) + Math.abs(dy) < 6) return;
        os.toggleMax(win.id);
        const nx = e.clientX - win.w / 2;
        os.move(win.id, nx, 0);
        drag.current = { ...d, sx: e.clientX, sy: e.clientY, ox: nx, oy: 0 };
        return;
      }
      const maxX = window.innerWidth - 80;
      const maxY = window.innerHeight - TASKBAR_H - 32;
      os.move(win.id, Math.min(maxX, Math.max(-win.w + 120, d.ox + dx)), Math.min(maxY, Math.max(0, d.oy + dy)));
    } else {
      os.resize(win.id, Math.max(MIN_W, d.ox + dx), Math.max(MIN_H, d.oy + dy));
    }
  };

  const end = (e: RPointerEvent) => {
    const d = drag.current;
    drag.current = null;
    // Snap to maximize when dropped against the top edge.
    if (d?.mode === "move" && e.clientY <= 2 && !win.maximized) os.toggleMax(win.id);
  };

  const style = win.maximized
    ? { left: 0, top: 0, width: "100%", height: `calc(100% - ${TASKBAR_H}px)`, zIndex: win.z }
    : { left: win.x, top: win.y, width: win.w, height: win.h, zIndex: win.z };

  return (
    <section
      role="dialog"
      aria-label={win.title}
      className={`os-window ${chrome === "dark" ? "chrome-dark" : "chrome-light"} ${active ? "is-active" : ""} ${
        win.maximized ? "is-max" : ""
      } ${win.minimized ? "is-min" : ""}`}
      style={style}
      onPointerDown={() => os.focus(win.id)}
    >
      <header
        className="os-titlebar"
        onPointerDown={(e) => begin(e, "move")}
        onPointerMove={onMove}
        onPointerUp={end}
        onDoubleClick={() => os.toggleMax(win.id)}
      >
        <div className="flex items-center gap-2 min-w-0 pl-3">
          <AppIcon app={app} size={16} radius={4} />
          <span className="truncate text-[12px]">{win.title}</span>
        </div>
        <div className="os-caption">
          <button aria-label="Minimize" onClick={() => os.minimize(win.id)}>
            <svg width="10" height="10" viewBox="0 0 10 10"><path d="M0 5h10" stroke="currentColor" /></svg>
          </button>
          <button aria-label={win.maximized ? "Restore" : "Maximize"} onClick={() => os.toggleMax(win.id)} className="max-btn">
            {win.maximized ? (
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor">
                <rect x="0.5" y="2.5" width="7" height="7" rx="1" />
                <path d="M2.5 2.5V1.5a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-1" />
              </svg>
            ) : (
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor"><rect x="0.5" y="0.5" width="9" height="9" rx="1.5" /></svg>
            )}
          </button>
          <button aria-label="Close" className="close" onClick={() => os.close(win.id)}>
            <svg width="10" height="10" viewBox="0 0 10 10" stroke="currentColor"><path d="M0 0l10 10M10 0L0 10" /></svg>
          </button>
        </div>
      </header>
      <div className="os-window-body">
        <App args={win.args} />
      </div>
      {!win.maximized && (
        <div className="os-resize" onPointerDown={(e) => begin(e, "resize")} onPointerMove={onMove} onPointerUp={end} />
      )}
    </section>
  );
}
