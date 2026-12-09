import { useEffect, useState } from "react";
import { ChevronRight, Folder, ArrowLeft, ArrowRight, ArrowUp, RotateCw, Search, Home, Star, HardDrive, ExternalLink } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { projects, type ProjectStatus } from "../data/portfolio";
import { useOS } from "../store";
import type { AppProps } from "../apps";

const statusColor: Record<ProjectStatus, string> = { live: "#16a34a", building: "#d97706", planned: "#6b7280" };

export default function ProjectsApp({ args }: AppProps) {
  const os = useOS();
  const [sel, setSel] = useState<string>(args?.focus ?? projects[0].id);
  // The window is single-instance; each open passes a new args object, so re-picking the same project re-selects it.
  useEffect(() => {
    if (args?.focus) setSel(args.focus);
  }, [args]);
  const p = projects.find((x) => x.id === sel) ?? projects[0];

  return (
    <div className="h-full flex flex-col text-[13px] bg-[#f9f9fb]">
      <div className="flex items-center gap-1 px-2 py-1.5 border-b border-black/5">
        {[ArrowLeft, ArrowRight, ArrowUp, RotateCw].map((I, i) => (
          <button key={i} className="w-8 h-8 grid place-items-center rounded hover:bg-black/5 opacity-70"><I size={15} /></button>
        ))}
        <div className="flex-1 flex items-center gap-1 h-8 px-3 rounded bg-white border border-black/10 min-w-0">
          <HardDrive size={14} className="opacity-60" />
          <ChevronRight size={12} className="opacity-40" />
          <span>Projects</span>
          <ChevronRight size={12} className="opacity-40" />
          <span className="truncate">{p.name}</span>
        </div>
        <div className="hidden sm:flex items-center gap-2 h-8 px-3 rounded bg-white border border-black/10 w-48 opacity-70">
          <Search size={14} /> Search Projects
        </div>
      </div>
      <div className="flex-1 flex min-h-0">
        <aside className="hidden sm:block w-44 border-r border-black/5 p-2 space-y-0.5">
          {[
            [Home, "Home"],
            [Star, "Favorites"],
            [Folder, "Projects"],
          ].map(([I, l]: any) => (
            <div key={l} className={`flex items-center gap-2 px-2 py-1.5 rounded ${l === "Projects" ? "bg-black/5" : ""}`}>
              <I size={15} className="text-amber-500" /> {l}
            </div>
          ))}
        </aside>
        <main className="flex-1 overflow-auto p-3 grid content-start gap-1 grid-cols-[repeat(auto-fill,minmax(110px,1fr))]">
          {projects.map((x) => (
            <button
              key={x.id}
              onClick={() => setSel(x.id)}
              onDoubleClick={() => x.url && os.open("browser", { url: x.url }, x.name)}
              className={`flex flex-col items-center gap-1 p-2 rounded border ${sel === x.id ? "bg-blue-100/70 border-blue-200" : "border-transparent hover:bg-black/5"}`}
            >
              <Folder size={52} className="text-amber-400" fill="currentColor" strokeWidth={1} />
              <span className="text-center leading-tight line-clamp-2">{x.name}</span>
            </button>
          ))}
        </main>
        <aside className="hidden md:flex w-64 border-l border-black/5 p-4 flex-col gap-3 overflow-auto">
          <Folder size={64} className="text-amber-400 mx-auto" fill="currentColor" strokeWidth={1} />
          <div>
            <div className="text-[15px] font-semibold">{p.name}</div>
            <div className="opacity-70 mt-0.5">{p.tagline}</div>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full" style={{ background: statusColor[p.status] }} />
            <span className="capitalize">{p.status}</span>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-wide opacity-50">Stack</div>
            <div className="flex flex-wrap gap-1 mt-1">
              {p.stack.map((s) => (
                <span key={s} className="px-1.5 py-0.5 rounded bg-black/5 text-[12px]">{s}</span>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2 mt-auto">
            {p.url ? (
              <button className="os-btn-primary inline-flex items-center justify-center gap-2" onClick={() => os.open("browser", { url: p.url! }, p.name)}>
                Open live site <ExternalLink size={13} />
              </button>
            ) : (
              <div className="text-[12px] opacity-60">Live URL coming soon.</div>
            )}
            {p.repo && (
              <button className="os-btn inline-flex items-center justify-center gap-2" onClick={() => os.open("github")}>
                <SiGithub /> {p.repo}
              </button>
            )}
          </div>
        </aside>
      </div>
      {/* Below md the details pane is hidden, so give touch users a one-tap way to open the selected project. */}
      <div className="md:hidden flex items-center gap-2 px-3 py-2 border-t border-black/5 bg-white">
        <span className="w-2 h-2 rounded-full flex-none" style={{ background: statusColor[p.status] }} />
        <div className="min-w-0 flex-1">
          <div className="font-semibold truncate">{p.name}</div>
          <div className="text-[12px] opacity-60 truncate">{p.tagline}</div>
        </div>
        {p.url ? (
          <button className="os-btn-primary inline-flex items-center gap-1.5 flex-none" onClick={() => os.open("browser", { url: p.url! }, p.name)}>
            Open <ExternalLink size={13} />
          </button>
        ) : (
          <span className="text-[12px] opacity-60 flex-none">Coming soon</span>
        )}
      </div>
      <div className="h-6 px-3 hidden md:flex items-center text-[11.5px] opacity-60 border-t border-black/5">{projects.length} items · 1 selected</div>
    </div>
  );
}
