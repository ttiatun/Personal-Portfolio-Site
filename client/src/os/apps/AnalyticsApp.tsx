import { useState } from "react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";
import { SiGoogleanalytics, SiUmami } from "react-icons/si";
import { analytics } from "../data/portfolio";
import { DemoBadge, fmt } from "./ui";

export default function AnalyticsApp() {
  const [tool, setTool] = useState<"ga" | "umami">("umami");
  const [site, setSite] = useState(0);
  const s = analytics.sites[site];
  const data = analytics.daily.map((v, i) => ({ day: `D${i + 1}`, visitors: Math.round(v * (site === 0 ? 1 : 0.48)) }));
  const ga = tool === "ga";
  const accent = ga ? "#1a73e8" : "#2680eb";

  return (
    <div className={`app-scroll text-[13px] ${ga ? "bg-[#f8f9fa] text-[#202124]" : "bg-white text-[#1f1f1f]"}`}>
      <header className={`flex items-center gap-3 px-4 h-14 border-b ${ga ? "bg-white border-black/10" : "border-black/10"}`}>
        {ga ? <SiGoogleanalytics size={20} color="#e37400" /> : <SiUmami size={20} />}
        <span className="font-medium text-[15px]">{ga ? "Analytics" : "umami"}</span>
        <div className="flex rounded-full border border-black/15 p-0.5 ml-3">
          {(["umami", "ga"] as const).map((t) => (
            <button key={t} onClick={() => setTool(t)} className={`px-3 py-1 rounded-full text-[12px] ${tool === t ? "bg-black text-white" : ""}`}>
              {t === "ga" ? "Google Analytics" : "Umami"}
            </button>
          ))}
        </div>
        <span className="ml-auto text-[11px] opacity-60">chart & referrers: <DemoBadge /></span>
      </header>
      <div className="p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          {analytics.sites.map((x, i) => (
            <button
              key={x.name}
              onClick={() => setSite(i)}
              className={`px-3 py-1.5 rounded-md border text-[13px] ${site === i ? "border-current font-semibold" : "border-black/10 opacity-70"}`}
              style={site === i ? { color: accent } : undefined}
            >
              {x.name}
            </button>
          ))}
          <span className="ml-auto opacity-60 text-[12px]">Source: {analytics.source}</span>
        </div>
        <div className={`grid grid-cols-2 sm:grid-cols-4 gap-3 ${ga ? "" : ""}`}>
          {[
            [ga ? "Users (2026)" : "Visitors (2026)", s.visitors.toLocaleString(), ""],
            ["Pageviews (2026)", s.pageviews.toLocaleString(), ""],
            ["Last 30 days", s.last30.toLocaleString(), "visitors"],
            [ga ? "Avg. engagement" : "Visit duration", s.avg, ""],
          ].map(([k, v, d]) => (
            <div key={k} className={`rounded-lg p-4 ${ga ? "bg-white border border-black/10" : "border border-black/10"}`}>
              <div className="text-[12px] opacity-60">{k}</div>
              <div className="text-[26px] font-semibold mt-1 tabular-nums">{v}</div>
              <div className="text-[12px] mt-0.5 opacity-60">{d}</div>
            </div>
          ))}
        </div>
        <div className={`rounded-lg p-4 h-64 ${ga ? "bg-white border border-black/10" : "border border-black/10"}`}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ left: -10, right: 8, top: 8 }}>
              <defs>
                <linearGradient id="an-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor={accent} stopOpacity={0.3} />
                  <stop offset="1" stopColor={accent} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.08)" />
              <XAxis dataKey="day" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} interval={3} />
              <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
              <Tooltip />
              <Area type="monotone" dataKey="visitors" stroke={accent} strokeWidth={2} fill="url(#an-fill)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className={`rounded-lg p-4 ${ga ? "bg-white border border-black/10" : "border border-black/10"}`}>
          <div className="font-semibold mb-3">{ga ? "Session source" : "Referrers"}</div>
          {analytics.sources.map((r) => (
            <div key={r.name} className="flex items-center gap-3 py-1.5">
              <span className="w-28 truncate">{r.name}</span>
              <div className="flex-1 h-2 rounded bg-black/5 overflow-hidden">
                <div className="h-full rounded" style={{ width: `${r.value}%`, background: accent }} />
              </div>
              <span className="w-10 text-right tabular-nums opacity-70">{r.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
