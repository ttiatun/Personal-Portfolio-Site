import { useEffect, useMemo, useState } from "react";
import { ChevronRight, ArrowLeft, ArrowRight, ArrowUp, RotateCw, Search, Home, Star, HardDrive, ExternalLink, Rocket, Palette, Clock } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { projects, type Project, type ProjectStatus } from "../data/portfolio";
import { useOS } from "../store";
import type { AppProps } from "../apps";
import { FolderIcon } from "../icons";

const statusColor: Record<ProjectStatus, string> = { live: "#16a34a", building: "#d97706", soon: "#6366f1" };
const statusLabel: Record<ProjectStatus, string> = { live: "Live", building: "In development", soon: "Coming soon" };

type View = "all" | "favorites" | "live" | "design" | "soon";
const VIEWS: { id: View; label: string; icon: typeof Home; filter: (p: Project) => boolean }[] = [
  { id: "all", label: "Home", icon: Home, filter: () => true },
  { id: "favorites", label: "Favorites", icon: Star, filter: (p) => !!p.favorite },
  { id: "live", label: "Live & building", icon: Rocket, filter: (p) => p.status !== "soon" && p.kind !== "design" },
  { id: "design", label: "Design", icon: Palette, filter: (p) => p.kind === "design" },
  { id: "soon", label: "Coming soon", icon: Clock, filter: (p) => p.status === "soon" },
];

export default function ProjectsApp({ args }: AppProps) {
  const os = useOS();
  const [view, setView] = useState<View>((args?.view as View) || "all");
  const [sel, setSel] = useState<string>(args?.focus ?? projects[0].id);
  const [q, setQ] = useState("");
  // The window is single-instance; each open passes a new args object, so re-picking the same project re-selects it.
  useEffect(() => {
    if (args?.focus) {
      setSel(args.focus);
      setView("all");
      setQ(""); // a leftover search could hide the project that was asked for
    }
    if (args?.view) setView(args.view as View);
  }, [args]);

  const current = VIEWS.find((v) => v.id === view) ?? VIEWS[0];
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return projects.filter(current.filter).filter((p) => !s || (p.name + " " + p.tagline + " " + p.stack.join(" ")).toLowerCase().includes(s));
  }, [current, q]);
  // Follow the filter: if the selected project is hidden, show the first visible one instead.
  const p = list.find((x) => x.id === sel) ?? list[0];
  const open = (x: Project) => x.url && os.open("browser", { url: x.url }, x.name);

  return (
    <div className="h-full flex flex-col text-[13px] bg-[#f9f9fb]">
      <div className="flex items-center gap-1 px-2 py-1.5 border-b border-black/5">
        {[ArrowLeft, ArrowRight, ArrowUp, RotateCw].map((I, i) => (
          <button key={i} className="w-8 h-8 hidden sm:grid place-items-center rounded hover:bg-black/5 opacity-70" aria-hidden tabIndex={-1}><I size={15} /></button>
        ))}
        <div className="flex-1 flex items-center gap-1 h-8 px-3 rounded bg-white border border-black/10 min-w-0">
          <HardDrive size={14} className="opacity-60 flex-none" />
          <ChevronRight size={12} className="opacity-40 flex-none" />
          <span className="truncate">Projects</span>
          <ChevronRight size={12} className="opacity-40 flex-none" />
          <span className="truncate">{current.label}</span>
        </div>
        <label className="hidden sm:flex items-center gap-2 h-8 px-3 rounded bg-white border border-black/10 w-48">
          <Search size={14} className="opacity-60" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search Projects" className="bg-transparent outline-none w-full" />
        </label>
      </div>
      {/* View tabs on small screens, where the sidebar is hidden */}
      <div className="sm:hidden flex gap-1 px-2 py-1.5 overflow-x-auto border-b border-black/5">
        {VIEWS.map((v) => (
          <button key={v.id} onClick={() => setView(v.id)} className={`flex-none px-3 py-1 rounded-full text-[12px] ${view === v.id ? "bg-blue-600 text-white" : "bg-black/5"}`}>
            {v.label}
          </button>
        ))}
      </div>
      <div className="flex-1 flex min-h-0">
        <aside className="hidden sm:block w-44 border-r border-black/5 p-2 space-y-0.5">
          {VIEWS.map((v) => (
            <button
              key={v.id}
              onClick={() => setView(v.id)}
              className={`w-full flex items-center gap-2 px-2 py-1.5 rounded text-left ${view === v.id ? "bg-black/[0.07] font-medium" : "hover:bg-black/5"}`}
            >
              <v.icon size={15} className={v.id === "favorites" ? "text-amber-500 fill-amber-400" : "text-blue-600"} />
              <span className="flex-1">{v.label}</span>
              <span className="text-[11px] opacity-50">{projects.filter(v.filter).length}</span>
            </button>
          ))}
        </aside>
        <main className="flex-1 overflow-auto p-3 grid content-start gap-1 grid-cols-[repeat(auto-fill,minmax(110px,1fr))]">
          {list.length === 0 && <p className="col-span-full opacity-60 p-4">Nothing here yet.</p>}
          {list.map((x) => (
            <button
              key={x.id}
              onClick={() => setSel(x.id)}
              onDoubleClick={() => open(x)}
              className={`relative flex flex-col items-center gap-1 p-2 rounded border ${p?.id === x.id ? "bg-blue-100/70 border-blue-200" : "border-transparent hover:bg-black/5"}`}
            >
              <FolderIcon size={56} muted={x.status === "soon"} />
              {x.favorite && <Star size={14} className="absolute top-2 right-3 text-amber-500 fill-amber-400" />}
              <span className="text-center leading-tight line-clamp-2">{x.name}</span>
              {x.status === "soon" && <span className="text-[10.5px] text-indigo-600">Coming soon</span>}
            </button>
          ))}
        </main>
        {p && (
        <aside className="hidden md:flex w-64 border-l border-black/5 p-4 flex-col gap-3 overflow-auto">
          <div className="mx-auto"><FolderIcon size={72} muted={p.status === "soon"} /></div>
          <div>
            <div className="text-[15px] font-semibold flex items-center gap-1.5">
              {p.name} {p.favorite && <Star size={14} className="text-amber-500 fill-amber-400" />}
            </div>
            <div className="opacity-70 mt-0.5">{p.tagline}</div>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full" style={{ background: statusColor[p.status] }} />
            <span>{statusLabel[p.status]}</span>
          </div>
          {p.stack.length > 0 && (
            <div>
              <div className="text-[11px] uppercase tracking-wide opacity-50">Stack</div>
              <div className="flex flex-wrap gap-1 mt-1">
                {p.stack.map((s) => (
                  <span key={s} className="px-1.5 py-0.5 rounded bg-black/5 text-[12px]">{s}</span>
                ))}
              </div>
            </div>
          )}
          <div className="flex flex-col gap-2 mt-auto">
            {p.url ? (
              <button className="os-btn-primary inline-flex items-center justify-center gap-2" onClick={() => open(p)}>
                Open live site <ExternalLink size={13} />
              </button>
            ) : (
              <div className="text-[12px] opacity-60">{p.status === "soon" ? "Launching soon." : "Live URL coming soon."}</div>
            )}
            {p.repo && (
              <button className="os-btn inline-flex items-center justify-center gap-2" onClick={() => os.open("github")}>
                <SiGithub /> {p.repo}
              </button>
            )}
          </div>
        </aside>
        )}
      </div>
      {/* Below md the details pane is hidden, so give touch users a one-tap way to open the selected project. */}
      {p && (
      <div className="md:hidden flex items-center gap-2 px-3 py-2 border-t border-black/5 bg-white">
        <span className="w-2 h-2 rounded-full flex-none" style={{ background: statusColor[p.status] }} />
        <div className="min-w-0 flex-1">
          <div className="font-semibold truncate">{p.name}</div>
          <div className="text-[12px] opacity-60 truncate">{p.tagline}</div>
        </div>
        {p.url ? (
          <button className="os-btn-primary inline-flex items-center gap-1.5 flex-none" onClick={() => open(p)}>
            Open <ExternalLink size={13} />
          </button>
        ) : (
          <span className="text-[12px] opacity-60 flex-none">{statusLabel[p.status]}</span>
        )}
      </div>
      )}
      <div className="h-6 px-3 hidden md:flex items-center text-[11.5px] opacity-60 border-t border-black/5">{list.length} items · {current.label}</div>
    </div>
  );
}
