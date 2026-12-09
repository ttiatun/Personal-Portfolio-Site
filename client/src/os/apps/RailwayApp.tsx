import { useState } from "react";
import { SiRailway, SiPostgresql, SiRedis, SiElasticsearch } from "react-icons/si";
import { Workflow } from "lucide-react";
import { railway } from "../data/portfolio";

type Service = (typeof railway.projects)[number]["services"][number];

const iconFor = (s: Service) =>
  /postgres/i.test(s.name) ? <SiPostgresql color="#4169e1" /> :
  /redis|valkey/i.test(s.name) ? <SiRedis color="#dc382d" /> :
  /elastic/i.test(s.name) ? <SiElasticsearch color="#00bfb3" /> :
  <Workflow size={15} className="text-[#c69bf2]" />;

export default function RailwayApp() {
  const [pi, setPi] = useState(0);
  const proj = railway.projects[pi];
  const apps = proj.services.filter((s) => s.kind === "app");
  const dbs = proj.services.filter((s) => s.kind === "db");
  return (
    <div className="h-full flex flex-col bg-[#13111c] text-[#e5e3ee] text-[13px]">
      <header className="flex items-center gap-3 px-4 h-12 border-b border-white/10 flex-none">
        <SiRailway size={18} />
        <span className="opacity-40">/</span>
        <span className="font-medium truncate">{proj.name}</span>
        <span className="text-[11px] px-2 py-0.5 rounded bg-[#853bce]/30 text-[#c69bf2]">production</span>
        <span className="ml-auto text-[11px] px-1.5 py-0.5 rounded border border-current opacity-50 uppercase tracking-wider hidden sm:inline">live workspace · read-only</span>
      </header>
      <nav aria-label="Railway projects" className="flex gap-1 px-3 py-2 border-b border-white/10 overflow-x-auto flex-none">
        {railway.projects.map((p, i) => (
          <button
            key={p.name}
            onClick={() => setPi(i)}
            className={`px-3 py-1 rounded-md whitespace-nowrap ${i === pi ? "bg-white/10 text-white" : "opacity-60 hover:opacity-100"}`}
          >
            {p.name}
          </button>
        ))}
      </nav>
      <div className="flex-1 overflow-auto" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.09) 1px, transparent 1px)", backgroundSize: "18px 18px" }}>
        <div className="max-w-[760px] mx-auto p-6 sm:p-8">
          <p className="opacity-80 max-w-xl">{proj.purpose}</p>
          <div className="text-[11px] uppercase tracking-wider opacity-50 mt-6 mb-2">Services</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {apps.map((s) => (
              <ServiceCard key={s.name} s={s} />
            ))}
          </div>
          {dbs.length > 0 && (
            <>
              <div className="text-[11px] uppercase tracking-wider opacity-50 mt-6 mb-2">Data stores</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {dbs.map((s) => (
                  <ServiceCard key={s.name} s={s} />
                ))}
              </div>
            </>
          )}
          <p className="mt-8 text-[12px] opacity-50">
            {railway.projects.length} self-hosted projects · {railway.projects.reduce((n, p) => n + p.services.length, 0)} services
          </p>
        </div>
      </div>
    </div>
  );
}

function ServiceCard({ s }: { s: Service }) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#1c1a27] p-4 shadow-lg">
      <div className="flex items-center gap-2 text-[15px] font-semibold">
        {iconFor(s)} {s.name}
      </div>
      <div className="opacity-60 text-[12px] mt-1">{s.detail}</div>
    </div>
  );
}
