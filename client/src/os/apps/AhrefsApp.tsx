import { Search } from "lucide-react";
import { ahrefs } from "../data/portfolio";
import { DemoBadge, fmt, Sparkline } from "./ui";

const growth = [5, 6, 6, 8, 9, 11, 12, 14, 15, 17, 18, 20, 23, 25, 27, 30, 31, 34];

export default function AhrefsApp() {
  return (
    <div className="app-scroll bg-white text-[#1d1d1f] text-[13px]">
      <header className="flex items-center gap-3 px-4 h-12 bg-[#054ada] text-white">
        <span className="font-extrabold text-[18px] tracking-tight"><span className="text-[#ff8800]">a</span>hrefs</span>
        <nav className="hidden sm:flex gap-4 ml-4 text-[13px] opacity-90">
          <span className="font-semibold">Site Explorer</span>
          <span>Keywords Explorer</span>
          <span>Site Audit</span>
          <span>Rank Tracker</span>
        </nav>
      </header>
      <div className="p-4 sm:p-6 space-y-5">
        <div className="flex gap-2 items-center">
          <div className="flex-1 flex items-center gap-2 h-10 px-3 rounded border border-black/20">
            <Search size={15} className="opacity-50" /> {ahrefs.target}
          </div>
          <button className="h-10 px-4 rounded bg-[#ff8800] text-white font-semibold">Search</button>
          <span className="text-[11px] opacity-60 whitespace-nowrap">keyword table: <DemoBadge /></span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 border border-black/10 rounded p-4">
          {[
            ["DR", ahrefs.dr],
            ["Organic keywords", fmt(ahrefs.organicKeywords)],
            ["Top 3 positions", ahrefs.top3],
            ["Organic traffic / mo", fmt(ahrefs.organicTraffic)],
            ["Traffic value / mo", ahrefs.trafficValue],
          ].map(([k, v]) => (
            <div key={k as string}>
              <div className="text-[12px] text-black/55">{k}</div>
              <div className="text-[24px] font-bold text-[#054ada] mt-0.5">{v}</div>
            </div>
          ))}
        </div>
        <div className="border border-black/10 rounded p-4">
          <div className="font-semibold mb-2">Domain Rating trend <span className="font-normal text-[12px] opacity-50">(illustrative)</span></div>
          <div className="text-[#ff8800]"><Sparkline data={growth} color="#ff8800" height={80} /></div>
        </div>
        <div className="border border-black/10 rounded overflow-x-auto">
          <div className="px-4 py-3 font-semibold border-b border-black/10">Top organic keywords</div>
          <table className="app-table">
            <thead><tr><th>Keyword</th><th>Volume</th><th>KD</th><th>Position</th></tr></thead>
            <tbody>
              {ahrefs.keywords.map((k) => (
                <tr key={k.keyword}>
                  <td className="text-[#054ada]">{k.keyword}</td>
                  <td>{k.volume.toLocaleString()}</td>
                  <td>
                    <span className="inline-block px-1.5 rounded text-white text-[11px]" style={{ background: k.kd < 15 ? "#1fa45a" : k.kd < 30 ? "#f3b300" : "#e5532b" }}>{k.kd}</span>
                  </td>
                  <td className="font-semibold">{k.position}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
