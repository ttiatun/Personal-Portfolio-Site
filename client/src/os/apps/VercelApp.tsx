import { SiVercel, SiGithub } from "react-icons/si";
import { GitBranch, Search, MoreHorizontal, Activity } from "lucide-react";
import { projects, profile } from "../data/portfolio";
import { useOS } from "../store";
import { DemoBadge } from "./ui";

export default function VercelApp() {
  const os = useOS();
  // Every project deployed on Vercel; ones not yet launched are labeled instead of hidden.
  const list = projects.filter((p) => p.framework);
  return (
    <div className="app-scroll bg-black text-[#ededed] text-[13px]">
      <header className="flex items-center gap-3 px-5 h-14 border-b border-white/10">
        <SiVercel size={18} />
        <span className="opacity-30">/</span>
        <span className="flex items-center gap-2">
          <span className="w-5 h-5 rounded-full bg-gradient-to-br from-fuchsia-500 to-cyan-400" />
          {profile.name.toLowerCase()}'s projects
          <span className="text-[11px] px-1.5 rounded-full border border-white/20 opacity-70">Hobby</span>
        </span>
        <span className="ml-auto"><DemoBadge /></span>
      </header>
      <nav className="flex gap-5 px-5 h-11 items-end border-b border-white/10 text-[13px] overflow-x-auto">
        {["Overview", "Integrations", "Deployments", "Activity", "Domains", "Usage", "Observability", "Storage", "Settings"].map((t, i) => (
          <span key={t} className={`pb-2.5 whitespace-nowrap ${i === 0 ? "border-b-2 border-white" : "opacity-60"}`}>{t}</span>
        ))}
      </nav>
      <div className="p-5">
        <div className="flex gap-3 mb-5">
          <div className="flex-1 flex items-center gap-2 h-10 px-3 rounded-md border border-white/15 bg-[#0a0a0a] opacity-80">
            <Search size={15} /> Search Projects…
          </div>
          <button className="h-10 px-4 rounded-md bg-white text-black font-medium">Add New…</button>
        </div>
        <div className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(280px,1fr))]">
          {list.map((p) => {
            const host = p.url ? p.url.replace(/^https?:\/\//, "") : p.status === "live" ? "Private deployment" : "No public URL yet";
            // Live projects and anything with a public URL are deployed, even if the product is still being built.
            const deploy = p.url || p.status === "live" ? "ready" : p.status === "building" ? "building" : "soon";
            return (
              <div key={p.id} className="rounded-lg border border-white/12 bg-[#0a0a0a] p-4 hover:border-white/30 transition-colors">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full grid place-items-center bg-white/10 text-[13px] font-semibold">{p.name[0]}</div>
                  <div className="min-w-0 flex-1">
                    <div className="font-medium truncate">{p.name}</div>
                    <div className="opacity-60 truncate">{host}</div>
                  </div>
                  <Activity size={16} className="opacity-50" />
                  <MoreHorizontal size={16} className="opacity-50" />
                </div>
                {p.repo && (
                  <div className="inline-flex items-center gap-1.5 mt-4 px-2 py-1 rounded-full bg-white/[0.06] text-[12px]">
                    <SiGithub size={12} /> {p.repo}
                  </div>
                )}
                <div className="mt-3 text-[12.5px] opacity-80">{p.tagline}</div>
                <div className="flex items-center gap-2 mt-2 text-[12px] opacity-60">
                  {p.lastDeploy && <span>{p.lastDeploy} on</span>}
                  <GitBranch size={12} />
                  <span>{p.branch ?? "main"}</span>
                </div>
                <div className="flex items-center justify-between mt-4">
                  <span className="flex items-center gap-1.5 text-[12px]">
                    <span className={`w-2 h-2 rounded-full ${deploy === "ready" ? "bg-[#50e3c2]" : deploy === "building" ? "bg-[#f5a623]" : "bg-white/40"}`} />{" "}
                    {deploy === "ready" ? "Ready" : deploy === "building" ? "Building" : "Coming soon"} · {p.framework}
                  </span>
                  <button
                    disabled={!p.url}
                    onClick={() => p.url && os.open("browser", { url: p.url }, p.name)}
                    className="h-8 px-3 rounded-md bg-white text-black text-[12.5px] font-medium disabled:opacity-30"
                  >
                    {p.url ? "Visit" : p.status === "soon" ? "Coming soon" : "URL soon"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
