import { useState } from "react";
import { SiCloudflare } from "react-icons/si";
import { Cloud, ChevronLeft, Search } from "lucide-react";
import { cloudflare } from "../data/portfolio";
import { DemoBadge } from "./ui";

export default function CloudflareApp() {
  const [zone, setZone] = useState<string | null>(null);
  return (
    <div className="h-full flex bg-[#f2f2f2] text-[#313131] text-[13px]">
      <aside className="hidden sm:block w-52 bg-white border-r border-black/10 p-3">
        <div className="flex items-center gap-2 mb-4 px-1">
          <SiCloudflare size={26} color="#f38020" />
        </div>
        {["Account home", "Websites", "Domain registration", "Analytics", "Workers & Pages", "R2", "Zero Trust"].map((n) => (
          <div key={n} className={`px-2 py-1.5 rounded ${n === "Websites" ? "bg-[#f38020]/10 text-[#c25e00] font-medium" : "opacity-80"}`}>{n}</div>
        ))}
      </aside>
      <main className="flex-1 overflow-auto p-5">
        {!zone ? (
          <>
            <div className="flex items-center gap-3">
              <h2 className="text-[22px] font-semibold" style={{ fontFamily: "inherit" }}>Websites</h2>
              <DemoBadge />
              <button className="ml-auto h-8 px-3 rounded bg-[#0051c3] text-white">+ Add a domain</button>
            </div>
            <div className="flex items-center gap-2 h-9 px-3 rounded border border-black/15 bg-white mt-4 max-w-sm opacity-70">
              <Search size={14} /> Search websites
            </div>
            <div className="bg-white rounded border border-black/10 mt-4 divide-y divide-black/10">
              {cloudflare.domains.map((d) => (
                <button key={d.name} onClick={() => setZone(d.name)} className="w-full flex items-center gap-4 px-4 py-3 text-left hover:bg-black/[0.02]">
                  <Cloud size={18} className="text-[#f38020]" />
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-[#0051c3]">{d.name}</div>
                    <div className="text-[12px] opacity-60">{d.plan} plan · SSL {d.ssl}</div>
                  </div>
                  <span className="hidden sm:block text-[12px] opacity-60">{d.requests} req / 30d</span>
                  <span className={`text-[12px] px-2 py-0.5 rounded-full ${d.status === "Active" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>{d.status}</span>
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <button onClick={() => setZone(null)} className="flex items-center gap-1 text-[#0051c3]"><ChevronLeft size={14} /> Websites</button>
            <h2 className="text-[22px] font-semibold mt-2" style={{ fontFamily: "inherit" }}>{zone}</h2>
            <div className="flex gap-4 mt-3 border-b border-black/10 overflow-x-auto">
              {["Overview", "Analytics", "DNS", "SSL/TLS", "Security", "Caching", "Rules"].map((t) => (
                <span key={t} className={`pb-2 whitespace-nowrap ${t === "DNS" ? "border-b-2 border-[#f38020] font-semibold" : "opacity-70"}`}>{t}</span>
              ))}
            </div>
            <div className="bg-white rounded border border-black/10 mt-4 overflow-x-auto">
              <table className="app-table">
                <thead><tr><th>Type</th><th>Name</th><th>Content</th><th>Proxy status</th><th>TTL</th></tr></thead>
                <tbody>
                  {cloudflare.dns.map((r, i) => (
                    <tr key={i}>
                      <td className="font-semibold">{r.type}</td>
                      <td>{r.name === "@" ? zone : `${r.name}.${zone}`}</td>
                      <td className="font-mono text-[12px]">{r.content}</td>
                      <td>
                        <span className="flex items-center gap-1.5">
                          <Cloud size={16} className={r.proxied ? "text-[#f38020]" : "text-gray-400"} fill={r.proxied ? "currentColor" : "none"} />
                          {r.proxied ? "Proxied" : "DNS only"}
                        </span>
                      </td>
                      <td>Auto</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
