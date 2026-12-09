import { useState } from "react";
import { SiAffinity, SiBlender, SiDavinciresolve } from "react-icons/si";
import { ImageIcon } from "lucide-react";
import { design } from "../data/portfolio";

const meta: Record<string, { icon: JSX.Element; color: string; grad: string }> = {
  affinity: { icon: <SiAffinity />, color: "#7e4dd2", grad: "linear-gradient(135deg,#2b1d4a,#7e4dd2)" },
  blender: { icon: <SiBlender />, color: "#e87d0d", grad: "linear-gradient(135deg,#2b1a0a,#e87d0d)" },
  davinci: { icon: <SiDavinciresolve />, color: "#2fb9f7", grad: "linear-gradient(135deg,#0b2233,#2fb9f7)" },
};

export default function DesignApp() {
  const [tool, setTool] = useState<string>("all");
  const items = design.gallery.filter((g) => tool === "all" || g.tool === tool);
  return (
    <div className="h-full flex flex-col bg-[#161618] text-[#eee] text-[13px]">
      <div className="flex gap-1 p-2 border-b border-white/10 overflow-x-auto flex-none">
        <button onClick={() => setTool("all")} className={`px-3 py-1.5 rounded ${tool === "all" ? "bg-white/15" : "hover:bg-white/5"}`}>All work</button>
        {design.tools.map((t) => (
          <button key={t.id} onClick={() => setTool(t.id)} className={`flex items-center gap-2 px-3 py-1.5 rounded whitespace-nowrap ${tool === t.id ? "bg-white/15" : "hover:bg-white/5"}`}>
            <span style={{ color: meta[t.id].color }}>{meta[t.id].icon}</span> {t.name}
          </button>
        ))}
      </div>
      <div className="flex-1 overflow-auto p-4">
        {tool !== "all" && (
          <div className="mb-4 rounded-lg p-4 text-white" style={{ background: meta[tool].grad }}>
            <div className="text-[18px] font-semibold flex items-center gap-2">{meta[tool].icon} {design.tools.find((t) => t.id === tool)?.name}</div>
            <div className="opacity-85 mt-1">{design.tools.find((t) => t.id === tool)?.use}</div>
          </div>
        )}
        <div className="grid gap-3 grid-cols-[repeat(auto-fill,minmax(180px,1fr))]">
          {items.map((g) => (
            <figure key={g.title} className="rounded-lg overflow-hidden border border-white/10 bg-[#1f1f22]">
              <div className="aspect-[4/3] grid place-items-center" style={{ background: g.image ? undefined : meta[g.tool].grad }}>
                {g.image ? <img src={g.image} alt={g.title} className="w-full h-full object-cover" /> : <ImageIcon size={32} className="opacity-50" />}
              </div>
              <figcaption className="px-3 py-2 flex items-center gap-2">
                <span style={{ color: meta[g.tool].color }}>{meta[g.tool].icon}</span>
                {g.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
