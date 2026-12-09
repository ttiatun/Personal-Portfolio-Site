import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, type ReactNode } from "react";
import { APP_MAP, type AppId } from "./apps";

export interface Win {
  id: string;
  appId: AppId;
  title: string;
  args?: Record<string, string>;
  x: number;
  y: number;
  w: number;
  h: number;
  z: number;
  minimized: boolean;
  maximized: boolean;
}

interface State {
  windows: Win[];
  zTop: number;
  activeId: string | null;
  startOpen: boolean;
  theme: "dark" | "light";
  wallpaper: string; // "" = default gradient
}

type Action =
  | { type: "open"; appId: AppId; args?: Record<string, string>; title?: string; vw: number; vh: number }
  | { type: "close"; id: string }
  | { type: "focus"; id: string }
  | { type: "minimize"; id: string }
  | { type: "toggleMax"; id: string }
  | { type: "move"; id: string; x: number; y: number }
  | { type: "resize"; id: string; w: number; h: number }
  | { type: "taskbarClick"; appId: AppId; vw: number; vh: number }
  | { type: "start"; open?: boolean }
  | { type: "theme"; theme: "dark" | "light" }
  | { type: "wallpaper"; value: string };

const TASKBAR_H = 48;
let counter = 0;

function topVisible(windows: Win[]) {
  return windows.filter((w) => !w.minimized).sort((a, b) => b.z - a.z)[0]?.id ?? null;
}

function reducer(s: State, a: Action): State {
  switch (a.type) {
    case "open": {
      const app = APP_MAP[a.appId];
      // Apps other than the browser are single-instance: focus the existing window.
      if (a.appId !== "browser") {
        const existing = s.windows.find((w) => w.appId === a.appId);
        if (existing) {
          const z = s.zTop + 1;
          return {
            ...s,
            zTop: z,
            startOpen: false,
            activeId: existing.id,
            windows: s.windows.map((w) => (w.id === existing.id ? { ...w, minimized: false, z, args: a.args ?? w.args } : w)),
          };
        }
      }
      const mobile = a.vw < 768;
      const availH = a.vh - TASKBAR_H;
      const w = Math.min(app.size.w, a.vw - 32);
      const h = Math.min(app.size.h, availH - 32);
      const offset = (s.windows.length % 6) * 28;
      const x = Math.max(8, Math.round((a.vw - w) / 2) - 84 + offset);
      const y = Math.max(8, Math.round((availH - h) / 2) - 40 + offset);
      const z = s.zTop + 1;
      const win: Win = {
        id: `w${++counter}`,
        appId: a.appId,
        title: a.title ?? app.name,
        args: a.args,
        x,
        y,
        w,
        h,
        z,
        minimized: false,
        maximized: mobile,
      };
      return { ...s, windows: [...s.windows, win], zTop: z, activeId: win.id, startOpen: false };
    }
    case "close": {
      const windows = s.windows.filter((w) => w.id !== a.id);
      return { ...s, windows, activeId: s.activeId === a.id ? topVisible(windows) : s.activeId };
    }
    case "focus": {
      if (s.activeId === a.id) return s;
      const z = s.zTop + 1;
      return { ...s, zTop: z, activeId: a.id, windows: s.windows.map((w) => (w.id === a.id ? { ...w, z } : w)) };
    }
    case "minimize": {
      const windows = s.windows.map((w) => (w.id === a.id ? { ...w, minimized: true } : w));
      return { ...s, windows, activeId: topVisible(windows) };
    }
    case "toggleMax":
      return { ...s, windows: s.windows.map((w) => (w.id === a.id ? { ...w, maximized: !w.maximized } : w)) };
    case "move":
      return { ...s, windows: s.windows.map((w) => (w.id === a.id ? { ...w, x: a.x, y: a.y } : w)) };
    case "resize":
      return { ...s, windows: s.windows.map((w) => (w.id === a.id ? { ...w, w: a.w, h: a.h } : w)) };
    case "taskbarClick": {
      const wins = s.windows.filter((w) => w.appId === a.appId).sort((x, y) => y.z - x.z);
      if (!wins.length) return reducer(s, { type: "open", appId: a.appId, vw: a.vw, vh: a.vh });
      const top = wins[0];
      if (s.activeId === top.id && !top.minimized) return reducer(s, { type: "minimize", id: top.id });
      const z = s.zTop + 1;
      return {
        ...s,
        zTop: z,
        activeId: top.id,
        startOpen: false,
        windows: s.windows.map((w) => (w.id === top.id ? { ...w, minimized: false, z } : w)),
      };
    }
    case "start":
      return { ...s, startOpen: a.open ?? !s.startOpen };
    case "theme":
      return { ...s, theme: a.theme };
    case "wallpaper":
      return { ...s, wallpaper: a.value };
  }
}

interface Ctx extends State {
  open: (appId: AppId, args?: Record<string, string>, title?: string) => void;
  close: (id: string) => void;
  focus: (id: string) => void;
  minimize: (id: string) => void;
  toggleMax: (id: string) => void;
  move: (id: string, x: number, y: number) => void;
  resize: (id: string, w: number, h: number) => void;
  taskbarClick: (appId: AppId) => void;
  setStart: (open?: boolean) => void;
  setTheme: (t: "dark" | "light") => void;
  setWallpaper: (v: string) => void;
}

const OSContext = createContext<Ctx | null>(null);

export function OSProvider({ children, initialWallpaper }: { children: ReactNode; initialWallpaper: string }) {
  const [state, dispatch] = useReducer(reducer, undefined, (): State => {
    const saved = typeof localStorage !== "undefined" ? localStorage.getItem("os-theme") : null;
    return {
      windows: [],
      zTop: 10,
      activeId: null,
      startOpen: false,
      theme: saved === "light" ? "light" : "dark",
      wallpaper: (typeof localStorage !== "undefined" && localStorage.getItem("os-wallpaper")) || initialWallpaper,
    };
  });

  useEffect(() => {
    localStorage.setItem("os-theme", state.theme);
  }, [state.theme]);
  useEffect(() => {
    // Only remember a wallpaper the visitor picked, so a later change to the
    // default in portfolio.ts still reaches returning visitors.
    if (state.wallpaper && state.wallpaper !== initialWallpaper) localStorage.setItem("os-wallpaper", state.wallpaper);
    else localStorage.removeItem("os-wallpaper");
  }, [state.wallpaper]);

  const vp = () => ({ vw: window.innerWidth, vh: window.innerHeight });
  const open = useCallback(
    (appId: AppId, args?: Record<string, string>, title?: string) => dispatch({ type: "open", appId, args, title, ...vp() }),
    [],
  );

  const value = useMemo<Ctx>(
    () => ({
      ...state,
      open,
      close: (id) => dispatch({ type: "close", id }),
      focus: (id) => dispatch({ type: "focus", id }),
      minimize: (id) => dispatch({ type: "minimize", id }),
      toggleMax: (id) => dispatch({ type: "toggleMax", id }),
      move: (id, x, y) => dispatch({ type: "move", id, x, y }),
      resize: (id, w, h) => dispatch({ type: "resize", id, w, h }),
      taskbarClick: (appId) => dispatch({ type: "taskbarClick", appId, ...vp() }),
      setStart: (o) => dispatch({ type: "start", open: o }),
      setTheme: (theme) => dispatch({ type: "theme", theme }),
      setWallpaper: (value) => dispatch({ type: "wallpaper", value }),
    }),
    [state, open],
  );

  return <OSContext.Provider value={value}>{children}</OSContext.Provider>;
}

export function useOS() {
  const ctx = useContext(OSContext);
  if (!ctx) throw new Error("useOS must be used inside OSProvider");
  return ctx;
}

export { TASKBAR_H };
