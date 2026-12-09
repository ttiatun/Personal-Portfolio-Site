import { useState } from "react";
import { SiAmazonwebservices } from "react-icons/si";
import { Search, Bell, HelpCircle, Settings, RefreshCw, ChevronDown } from "lucide-react";
import { aws } from "../data/portfolio";

const NAV = ["EC2 Dashboard", "Instances", "Images", "Elastic Block Store", "Security Groups", "Load Balancers", "Auto Scaling"];

export default function AwsApp() {
  const [sel, setSel] = useState(aws.instances[0].id);
  const inst = aws.instances.find((i) => i.id === sel)!;
  return (
    <div style={{ colorScheme: "light" }} className="h-full flex flex-col bg-[#f2f3f3] text-[#16191f] text-[13px]">
      <header className="flex items-center gap-3 px-4 h-11 bg-[#232f3e] text-white flex-none">
        <SiAmazonwebservices size={28} color="#ff9900" />
        <span className="hidden sm:inline opacity-90">Services</span>
        <div className="flex-1 max-w-md flex items-center gap-2 h-7 px-2 rounded bg-[#0f1b2a] border border-white/20 text-white/60">
          <Search size={13} /> Search <span className="ml-auto text-[11px] border border-white/20 rounded px-1">Alt+S</span>
        </div>
        <div className="ml-auto flex items-center gap-4 opacity-90">
          <Bell size={15} />
          <HelpCircle size={15} className="hidden sm:block" />
          <Settings size={15} className="hidden sm:block" />
          <span className="hidden sm:flex items-center gap-1">N. Virginia <ChevronDown size={12} /></span>
        </div>
      </header>
      <div className="flex items-center gap-1 px-3 h-8 bg-[#161e2d] text-white/80 text-[12px] flex-none overflow-x-auto">
        {aws.services.map((s) => (
          <span key={s} className="px-2 py-0.5 rounded hover:bg-white/10 whitespace-nowrap">{s}</span>
        ))}
      </div>
      <div className="flex-1 flex min-h-0">
        <aside className="hidden md:block w-52 bg-white border-r border-black/10 py-3 overflow-auto">
          <div className="px-4 font-bold text-[15px] mb-2">EC2</div>
          {NAV.map((n) => (
            <div key={n} className={`px-4 py-1.5 ${n === "Instances" ? "text-[#0972d3] font-bold border-l-4 border-[#0972d3] pl-3" : "hover:text-[#0972d3]"}`}>{n}</div>
          ))}
          <div className="px-4 font-bold text-[14px] mt-4 mb-1">S3 buckets</div>
          {aws.buckets.map((b) => (
            <div key={b.name} className="px-4 py-1 text-[#0972d3] truncate">{b.name}</div>
          ))}
        </aside>
        <main className="flex-1 overflow-auto p-4 space-y-4">
          <div className="bg-white rounded-xl shadow-sm border border-black/10">
            <div className="flex items-center gap-2 px-4 py-3">
              <h2 className="text-[17px] font-bold" style={{ fontFamily: "inherit" }}>Instances <span className="font-normal opacity-60">({aws.instances.length})</span></h2>
              <span className="text-[11px] px-1.5 py-0.5 rounded border border-current opacity-50 uppercase tracking-wider">live account · read-only</span>
              <div className="ml-auto flex gap-2">
                <button className="h-8 px-3 rounded-full border-2 border-[#0972d3] text-[#0972d3] font-bold"><RefreshCw size={13} /></button>
                <button className="h-8 px-3 rounded-full border-2 border-[#0972d3] text-[#0972d3] font-bold hidden sm:block">Instance state</button>
                <button className="h-8 px-4 rounded-full bg-[#ff9900] text-[#16191f] font-bold">Launch instances</button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="app-table">
                <thead>
                  <tr className="bg-[#fafafa]">
                    <th></th><th>Name</th><th>State</th><th>Type</th><th>Platform</th><th>Region</th><th>Running since</th>
                  </tr>
                </thead>
                <tbody>
                  {aws.instances.map((i) => (
                    <tr key={i.id} onClick={() => setSel(i.id)} className={`cursor-pointer ${sel === i.id ? "bg-[#f2f8fd]" : "hover:bg-black/[0.02]"}`}>
                      <td><input type="radio" readOnly checked={sel === i.id} /></td>
                      <td className="text-[#0972d3]">{i.name}</td>
                      <td>
                        <span className={`flex items-center gap-1.5 ${i.state === "running" ? "text-[#037f0c]" : "text-[#5f6b7a]"}`}>
                          <span className={`w-2 h-2 rounded-full ${i.state === "running" ? "bg-[#037f0c]" : "bg-[#8d99a8]"}`} /> {i.state === "running" ? "Running" : "Stopped"}
                        </span>
                      </td>
                      <td>{i.type}</td>
                      <td>{i.platform}</td>
                      <td>{i.region}</td>
                      <td>{i.since}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-black/10 p-4">
            <div className="font-bold text-[15px]">Instance: {inst.name}</div>
            <p className="mt-1 text-[13px] text-[#414d5c]">{inst.role}</p>
            <div className="flex gap-5 mt-3 border-b border-black/10 text-[13px] overflow-x-auto">
              {["Details", "Status and alarms", "Monitoring", "Security", "Networking", "Storage", "Tags"].map((t, i) => (
                <span key={t} className={`pb-2 whitespace-nowrap ${i === 0 ? "border-b-2 border-[#0972d3] text-[#0972d3] font-bold" : ""}`}>{t}</span>
              ))}
            </div>
            <div className="grid sm:grid-cols-3 gap-4 mt-4">
              {[
                ["Instance type", inst.type],
                ["Region", inst.region],
                ["Platform", inst.platform],
                ["Running since", inst.since],
                ["Used by", "GovConferences · GovBidLab"],
                ["Email", "Amazon SES · SNS events"],
              ].map(([k, v]) => (
                <div key={k}>
                  <div className="text-[12px] text-[#5f6b7a]">{k}</div>
                  <div className="mt-0.5">{v}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl shadow-sm border border-black/10 p-4">
              <div className="font-bold text-[15px]">S3 buckets <span className="font-normal opacity-60">({aws.buckets.length})</span></div>
              {aws.buckets.map((b) => (
                <div key={b.name} className="mt-3">
                  <div className="text-[#0972d3]">{b.name}</div>
                  <div className="text-[12px] text-[#5f6b7a]">{b.use}</div>
                </div>
              ))}
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-black/10 p-4">
              <div className="font-bold text-[15px]">Amazon SES</div>
              <p className="mt-2 text-[#414d5c]">{aws.ses.use}</p>
              <div className="grid grid-cols-2 gap-3 mt-3">
                <div>
                  <div className="text-[12px] text-[#5f6b7a]">Verified domains</div>
                  <div className="mt-0.5 font-bold">{aws.ses.domains}</div>
                </div>
                <div>
                  <div className="text-[12px] text-[#5f6b7a]">Account</div>
                  <div className="mt-0.5 text-[#037f0c]">{aws.ses.production ? "Production access" : "Sandbox"}</div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-black/10 p-4 md:col-span-2">
              <div className="font-bold text-[15px]">Amazon SNS</div>
              <p className="mt-2 text-[#414d5c]">{aws.sns.use}</p>
              <div className="mt-3">
                <div className="text-[12px] text-[#5f6b7a]">Topics</div>
                <div className="mt-0.5 font-bold">{aws.sns.topics}</div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
