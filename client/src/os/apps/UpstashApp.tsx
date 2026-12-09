import { SiUpstash } from "react-icons/si";
import { upstash } from "../data/portfolio";
import { DemoBadge, Sparkline } from "./ui";

const series = (seed: number) => Array.from({ length: 24 }, (_, i) => 40 + Math.round(30 * Math.sin(i / 3 + seed) + 20 * Math.cos(i / 5 + seed * 2)));

export default function UpstashApp() {
  return (
    <div className="app-scroll bg-[#0f0f0f] text-[#eaeaea] text-[13px]">
      <header className="flex items-center gap-3 px-5 h-14 border-b border-white/10">
        <SiUpstash size={20} color="#00e9a3" />
        <span className="font-semibold">Upstash</span>
        <nav className="flex gap-4 ml-6 opacity-70 text-[13px]">
          <span className="text-white opacity-100">Redis</span>
          <span>QStash</span>
          <span>Vector</span>
          <span className="hidden sm:inline">Workflow</span>
        </nav>
        <span className="ml-auto"><DemoBadge /></span>
      </header>
      <div className="p-5 grid gap-4 grid-cols-[repeat(auto-fill,minmax(260px,1fr))]">
        {upstash.databases.map((d, i) => (
          <div key={d.name} className="rounded-lg border border-white/10 bg-[#161616] p-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00e9a3]" />
              <span className="font-semibold">{d.name}</span>
              <span className="ml-auto text-[11px] px-2 py-0.5 rounded bg-white/10">{d.type}</span>
            </div>
            <div className="text-[12px] opacity-60 mt-1">{d.region}</div>
            <div className="mt-3 text-[#00e9a3]">
              <Sparkline data={series(i + 1)} color="#00e9a3" height={44} />
            </div>
            <div className="grid grid-cols-3 gap-2 mt-3 text-[12px]">
              <div><div className="opacity-50">Commands</div><div className="font-medium">{d.commands}</div></div>
              <div><div className="opacity-50">Latency</div><div className="font-medium">{d.latency}</div></div>
              <div><div className="opacity-50">Keys</div><div className="font-medium">{d.keys ? d.keys.toLocaleString() : "—"}</div></div>
            </div>
          </div>
        ))}
      </div>
      <div className="mx-5 mb-5 rounded-lg border border-white/10 bg-[#161616] p-4" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
        <div className="opacity-50 text-[12px] mb-2">CLI · rate-limit</div>
        <div className="text-[12.5px] leading-6">
          <div><span className="text-[#00e9a3]">&gt;</span> GET ratelimit:search:203.0.113.7</div>
          <div className="opacity-70">"14"</div>
          <div><span className="text-[#00e9a3]">&gt;</span> TTL ratelimit:search:203.0.113.7</div>
          <div className="opacity-70">(integer) 7</div>
        </div>
      </div>
    </div>
  );
}
