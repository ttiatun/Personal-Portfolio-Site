import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, RotateCw, Lock, ExternalLink, Star } from "lucide-react";
import type { AppProps } from "../apps";
import { projects } from "../data/portfolio";

export default function BrowserApp({ args }: AppProps) {
  const start = args?.url || projects.find((p) => p.url)?.url || "https://tiatun.com";
  const [url, setUrl] = useState(start);
  const [input, setInput] = useState(start);
  const [nonce, setNonce] = useState(0);

  useEffect(() => {
    if (args?.url) {
      setUrl(args.url);
      setInput(args.url);
    }
  }, [args?.url]);

  const go = (v: string) => {
    const next = /^https?:\/\//.test(v) ? v : `https://${v}`;
    setUrl(next);
    setInput(next);
  };

  return (
    <div className="h-full flex flex-col bg-white text-[13px]">
      <div className="flex items-center gap-1 px-2 h-11 border-b border-black/10 bg-[#f7f7f9]">
        <button className="w-8 h-8 grid place-items-center rounded hover:bg-black/5 opacity-50"><ArrowLeft size={16} /></button>
        <button className="w-8 h-8 grid place-items-center rounded hover:bg-black/5 opacity-50"><ArrowRight size={16} /></button>
        <button className="w-8 h-8 grid place-items-center rounded hover:bg-black/5" onClick={() => setNonce((n) => n + 1)} aria-label="Reload"><RotateCw size={15} /></button>
        <form
          className="flex-1 flex items-center gap-2 h-8 px-3 rounded-full bg-white border border-black/10 focus-within:border-blue-500"
          onSubmit={(e) => {
            e.preventDefault();
            go(input);
          }}
        >
          <Lock size={13} className="opacity-60" />
          <input className="flex-1 outline-none bg-transparent" value={input} onChange={(e) => setInput(e.target.value)} aria-label="Address" />
          <Star size={14} className="opacity-40" />
        </form>
        <a className="w-8 h-8 grid place-items-center rounded hover:bg-black/5" href={url} target="_blank" rel="noreferrer" title="Open in new tab" aria-label="Open in new tab">
          <ExternalLink size={15} />
        </a>
      </div>
      <div className="flex gap-1 px-2 py-1 border-b border-black/5 bg-[#f7f7f9] overflow-x-auto">
        {projects.filter((p) => p.url).map((p) => (
          <button key={p.id} onClick={() => go(p.url!)} className="px-2.5 py-1 rounded hover:bg-black/5 whitespace-nowrap text-[12px]">
            {p.name}
          </button>
        ))}
      </div>
      <div className="flex-1 relative bg-white">
        <iframe key={url + nonce} src={url} title="Live site" className="absolute inset-0 w-full h-full border-0" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" />
        <div className="absolute bottom-3 right-3 text-[11.5px] bg-black/75 text-white px-3 py-1.5 rounded-full pointer-events-none">
          Blank page? Some sites block embedding. Use ↗ to open in a new tab.
        </div>
      </div>
    </div>
  );
}
