import { useEffect, useRef, useState } from "react";
import { claudeCode, projects } from "../data/portfolio";

/** A terminal that replays a scripted Claude Code session. */
export default function ClaudeApp() {
  const lines = claudeCode.session;
  const [shown, setShown] = useState(0);
  const [typed, setTyped] = useState("");
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (shown >= lines.length) return;
    const line = lines[shown];
    if (line.kind === "prompt") {
      if (typed.length < line.text.length) {
        const t = setTimeout(() => setTyped(line.text.slice(0, typed.length + 1)), 28);
        return () => clearTimeout(t);
      }
      const t = setTimeout(() => {
        setShown((n) => n + 1);
        setTyped("");
      }, 450);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setShown((n) => n + 1), line.kind === "tool" ? 650 : 900);
    return () => clearTimeout(t);
  }, [shown, typed, lines]);

  useEffect(() => {
    box.current?.scrollTo({ top: box.current.scrollHeight });
  }, [shown, typed]);

  const current = lines[shown];
  const repo = projects[0]?.repo?.split("/")[1] ?? "app";

  return (
    <div ref={box} className="app-scroll bg-[#1a1a1a] text-[#e6e6e6] p-4 text-[13px] leading-relaxed" style={{ fontFamily: "'JetBrains Mono', 'Cascadia Code', Consolas, monospace" }}>
      <div className="border border-[#d97757] rounded-md px-4 py-3 mb-4 inline-block">
        <div><span className="text-[#d97757]">✻</span> Welcome to <b>Claude Code</b></div>
        <div className="opacity-60 text-[12px] mt-1">cwd: ~/code/{repo}</div>
      </div>
      {lines.slice(0, shown).map((l, i) => (
        <Line key={i} kind={l.kind} text={l.text} />
      ))}
      {current?.kind === "prompt" && (
        <div className="mt-3">
          <span className="text-[#d97757]">&gt; </span>
          {typed}
          <span className="inline-block w-2 h-4 bg-[#e6e6e6] align-middle animate-pulse ml-0.5" />
        </div>
      )}
      {current && current.kind !== "prompt" && (
        <div className="mt-2 text-[#d97757] animate-pulse">✻ Working…</div>
      )}
      {!current && (
        <div className="mt-4 flex items-center gap-2">
          <span className="text-[#d97757]">&gt;</span>
          <span className="inline-block w-2 h-4 bg-[#e6e6e6] animate-pulse" />
          <button className="ml-auto text-[12px] opacity-60 hover:opacity-100 underline" onClick={() => { setShown(0); setTyped(""); }}>
            replay
          </button>
        </div>
      )}
    </div>
  );
}

function Line({ kind, text }: { kind: string; text: string }) {
  if (kind === "prompt")
    return (
      <div className="mt-3 bg-white/[0.05] rounded px-2 py-1">
        <span className="text-[#d97757]">&gt; </span>
        {text}
      </div>
    );
  if (kind === "tool")
    return (
      <div className="mt-1.5">
        <span className="text-[#4ade80]">⏺ </span>
        <span className="font-semibold">{text.split("  ")[0]}</span>
        <span className="opacity-70">({text.split("  ").slice(1).join("  ")})</span>
      </div>
    );
  if (kind === "out") return <div className="pl-5 opacity-70">⎿ {text}</div>;
  return (
    <div className="mt-2">
      <span className="opacity-90">⏺ </span>
      {text}
    </div>
  );
}
