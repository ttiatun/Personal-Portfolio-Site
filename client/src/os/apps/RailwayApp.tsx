import { useState } from "react";
import { SiRailway, SiPostgresql, SiRedis, SiNodedotjs } from "react-icons/si";
import { railway } from "../data/portfolio";
import { DemoBadge } from "./ui";

const iconFor = (name: string) =>
  name === "Postgres" ? <SiPostgresql color="#4169e1" /> : name === "Valkey" ? <SiRedis color="#dc382d" /> : <SiNodedotjs color="#5fa04e" />;

export default function RailwayApp() {
  const [sel, setSel] = useState<string | null>(null);
  const services = railway.services.filter((s) => s.kind === "service");
  const dbs = railway.services.filter((s) => s.kind === "database");
  const active = railway.services.find((s) => s.name === sel);
  return (
    <div className="h-full flex flex-col bg-[#13111c] text-[#e5e3ee] text-[13px]">
      <header className="flex items-center gap-3 px-4 h-12 border-b border-white/10 flex-none">
        <SiRailway size={18} />
        <span className="opacity-40">/</span>
        <span className="font-medium">{railway.project}</span>
        <span className="text-[11px] px-2 py-0.5 rounded bg-[#853bce]/30 text-[#c69bf2]">production</span>
        <span className="ml-auto"><DemoBadge /></span>
      </header>
      <div className="flex-1 relative overflow-auto" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.09) 1px, transparent 1px)", backgroundSize: "18px 18px" }}>
        <div className="relative grid grid-cols-2 gap-x-8 gap-y-16 p-8 sm:px-16 max-w-[700px] mx-auto pt-12">
          {[...services, ...dbs].map((s) => (
            <button
              key={s.name}
              onClick={() => setSel(s.name)}
              className={`text-left rounded-xl border bg-[#1c1a27] p-4 shadow-lg transition-colors ${sel === s.name ? "border-[#853bce]" : "border-white/10 hover:border-white/25"}`}
            >
              <div className="flex items-center gap-2 text-[15px] font-semibold">
                {iconFor(s.name)} {s.name}
              </div>
              <div className="opacity-60 text-[12px] mt-1">{s.detail}</div>
              <div className="flex items-center gap-1.5 mt-3 text-[12px] text-[#4ade80]">
                <span className="w-2 h-2 rounded-full bg-[#4ade80]" /> {s.status}
              </div>
            </button>
          ))}
        </div>
        {active && (
          <aside className="absolute top-0 right-0 bottom-0 w-full sm:w-80 bg-[#1c1a27] border-l border-white/10 p-4 overflow-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-semibold text-[15px]">{iconFor(active.name)} {active.name}</div>
              <button onClick={() => setSel(null)} className="opacity-60 hover:opacity-100">✕</button>
            </div>
            <div className="flex gap-4 mt-3 border-b border-white/10 text-[12.5px]">
              {["Deployments", "Variables", "Metrics", "Settings"].map((t, i) => (
                <span key={t} className={`pb-2 ${i === 0 ? "border-b-2 border-white" : "opacity-60"}`}>{t}</span>
              ))}
            </div>
            {["Active", "Removed", "Removed"].map((st, i) => (
              <div key={i} className="mt-3 rounded-lg border border-white/10 p-3">
                <div className="flex items-center justify-between text-[12px]">
                  <span className={st === "Active" ? "text-[#4ade80]" : "opacity-50"}>{st}</span>
                  <span className="opacity-50">{i === 0 ? "12 min ago" : `${i * 2} days ago`}</span>
                </div>
                <div className="mt-1 text-[12.5px]">{["feat: background jobs", "fix: retry policy", "chore: bump deps"][i]}</div>
              </div>
            ))}
          </aside>
        )}
        <div className="relative px-8 pb-8 max-w-[700px] mx-auto">
          <div className="text-[12px] opacity-50 mb-2">Other self-hosted projects</div>
          <div className="flex flex-wrap gap-2">
            {railway.others.map((o) => (
              <span key={o} className="px-2.5 py-1 rounded-full border border-white/15 text-[12px]">{o}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
