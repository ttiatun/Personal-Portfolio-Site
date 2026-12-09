import { useState } from "react";
import { GitBranch, Database, Play, Table2, LayoutDashboard, Settings } from "lucide-react";
import { neon } from "../data/portfolio";
import { DemoBadge } from "./ui";

export default function NeonApp() {
  const [pi, setPi] = useState(0);
  const [ran, setRan] = useState(false);
  const p = neon.projects[pi];
  return (
    <div className="h-full flex bg-[#0c0d0d] text-[#e4e5e7] text-[13px]">
      <aside className="hidden sm:flex w-52 flex-col border-r border-white/10 p-3 gap-1">
        <div className="flex items-center gap-2 mb-3 px-1">
          <span className="w-6 h-6 rounded bg-[#34d59a] text-black grid place-items-center font-bold text-[13px]">N</span>
          <span className="font-semibold">Projects</span>
        </div>
        {neon.projects.map((x, i) => (
          <button key={x.name} onClick={() => setPi(i)} className={`text-left px-2 py-1.5 rounded ${pi === i ? "bg-white/10" : "hover:bg-white/5 opacity-75"}`}>
            {x.name}
          </button>
        ))}
        <div className="mt-4 text-[11px] uppercase tracking-wide opacity-40 px-2">Project</div>
        {[
          [LayoutDashboard, "Dashboard"],
          [GitBranch, "Branches"],
          [Table2, "Tables"],
          [Play, "SQL Editor"],
          [Settings, "Settings"],
        ].map(([I, l]: any) => (
          <div key={l} className={`flex items-center gap-2 px-2 py-1.5 rounded ${l === "SQL Editor" ? "text-[#34d59a]" : "opacity-70"}`}>
            <I size={14} /> {l}
          </div>
        ))}
      </aside>
      <main className="flex-1 overflow-auto p-4 space-y-4">
        <div className="flex items-center gap-3 flex-wrap">
          <h2 className="text-[18px] font-semibold" style={{ fontFamily: "inherit" }}>{p.name}</h2>
          <span className="text-[12px] px-2 py-0.5 rounded bg-white/10">Postgres {p.pg}</span>
          <span className="text-[12px] opacity-60">{p.region}</span>
          <span className="ml-auto"><DemoBadge /></span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[
            ["Branches", p.branches.length],
            ["Storage", p.storage],
            ["Compute hrs (mo)", p.computeHours],
          ].map(([k, v]) => (
            <div key={k as string} className="rounded-lg border border-white/10 p-3">
              <div className="text-[12px] opacity-60">{k}</div>
              <div className="text-[20px] font-semibold mt-1">{v}</div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {p.branches.map((b, i) => (
            <span key={b} className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-white/15 text-[12px]">
              <GitBranch size={12} className={i === 0 ? "text-[#34d59a]" : "opacity-60"} /> {b}
              {i === 0 && <span className="text-[10px] opacity-60">default</span>}
            </span>
          ))}
        </div>
        <div className="rounded-lg border border-white/10 overflow-hidden">
          <div className="flex items-center gap-2 px-3 py-2 border-b border-white/10 bg-white/[0.03]">
            <Database size={14} className="opacity-60" />
            <span className="opacity-70">SQL Editor · branch main</span>
            <button onClick={() => setRan(true)} className="ml-auto h-7 px-3 rounded bg-[#34d59a] text-black font-medium flex items-center gap-1.5">
              <Play size={12} /> Run
            </button>
          </div>
          <pre className="p-3 text-[12.5px] leading-6 text-[#9fe6c8]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{neon.sampleQuery}</pre>
          {ran && (
            <div className="border-t border-white/10">
              <table className="app-table">
                <thead><tr>{Object.keys(neon.sampleRows[0]).map((k) => <th key={k}>{k}</th>)}</tr></thead>
                <tbody>
                  {neon.sampleRows.map((r, i) => (
                    <tr key={i}>{Object.values(r).map((v, j) => <td key={j}>{String(v)}</td>)}</tr>
                  ))}
                </tbody>
              </table>
              <div className="px-3 py-2 text-[12px] opacity-50">{neon.sampleRows.length} rows · 18 ms</div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
