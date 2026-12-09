import type { ReactNode } from "react";
import { SiClaude, SiOpenai, SiGooglegemini, SiElevenlabs } from "react-icons/si";
import { MousePointer2, Sparkles } from "lucide-react";
import { aiTools } from "../data/portfolio";

const ICONS: Record<string, ReactNode> = {
  claude: <SiClaude color="#d97757" />,
  codex: <SiOpenai />,
  chatgpt: <SiOpenai color="#10a37f" />,
  antigravity: <SiGooglegemini color="#4285f4" />,
  cursor: <MousePointer2 size={18} />,
  elevenlabs: <SiElevenlabs />,
};

export default function AiToolsApp() {
  return (
    <div className="app-scroll bg-[#0f1115] text-[#e8e8ea] text-[13px] p-5 sm:p-6">
      <div className="flex items-center gap-2 text-[18px] font-semibold">
        <Sparkles size={18} className="text-[#a78bfa]" /> AI tools
      </div>
      <p className="mt-2 opacity-75 max-w-2xl leading-relaxed">{aiTools.intro}</p>
      <div className="grid gap-3 mt-5 grid-cols-[repeat(auto-fill,minmax(230px,1fr))]">
        {aiTools.tools.map((t) => (
          <div key={t.id} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-lg bg-white/[0.06] grid place-items-center text-[18px]">{ICONS[t.id]}</span>
              <div>
                <div className="font-semibold text-[14px]">{t.name}</div>
                <div className="text-[11.5px] opacity-55">{t.maker}</div>
              </div>
            </div>
            <p className="mt-3 opacity-80 leading-relaxed">{t.use}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 text-[11px] uppercase tracking-wider opacity-50">How I work</div>
      <ol className="mt-2 flex flex-wrap gap-2">
        {aiTools.workflow.map((w, i) => (
          <li key={w} className="px-3 py-1.5 rounded-full border border-white/12 text-[12.5px]">
            <span className="opacity-50 mr-1.5">{i + 1}</span>{w}
          </li>
        ))}
      </ol>
    </div>
  );
}
