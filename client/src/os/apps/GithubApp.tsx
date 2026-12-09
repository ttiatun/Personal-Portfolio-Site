import { useState } from "react";
import { SiGithub } from "react-icons/si";
import { CheckCircle2, XCircle, Loader2, BookMarked, Star, GitFork, Play } from "lucide-react";
import { github, projects } from "../data/portfolio";
import { DemoBadge } from "./ui";

const statusIcon = {
  success: <CheckCircle2 size={16} className="text-[#3fb950]" />,
  failure: <XCircle size={16} className="text-[#f85149]" />,
  running: <Loader2 size={16} className="text-[#d29922] animate-spin" />,
} as const;

export default function GithubApp() {
  const [tab, setTab] = useState<"repos" | "actions">("actions");
  return (
    <div className="app-scroll bg-[#0d1117] text-[#e6edf3] text-[13px]">
      <header className="flex items-center gap-3 px-4 h-14 bg-[#010409] border-b border-[#30363d]">
        <SiGithub size={28} />
        <span className="font-semibold">{github.username}</span>
        <span className="ml-auto"><DemoBadge /></span>
      </header>
      <nav className="flex gap-1 px-4 border-b border-[#30363d]">
        {(["repos", "actions"] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`flex items-center gap-2 px-3 py-2.5 ${tab === t ? "border-b-2 border-[#f78166] font-semibold" : "opacity-70"}`}>
            {t === "repos" ? <BookMarked size={15} /> : <Play size={15} />}
            {t === "repos" ? "Repositories" : "Actions"}
          </button>
        ))}
      </nav>
      {tab === "actions" ? (
        <div className="p-4">
          <div className="flex items-baseline gap-3 mb-3">
            <h2 className="text-[18px] font-semibold" style={{ fontFamily: "inherit" }}>All workflows</h2>
            <span className="opacity-60">Showing runs from all workflows</span>
          </div>
          <div className="border border-[#30363d] rounded-md overflow-hidden">
            <div className="px-4 py-2.5 bg-[#161b22] border-b border-[#30363d] font-semibold">{github.workflows.length} workflow runs</div>
            {github.workflows.map((w, i) => (
              <div key={i} className="flex items-start gap-3 px-4 py-3 border-b border-[#30363d] last:border-0 hover:bg-[#161b22]">
                <span className="mt-0.5">{statusIcon[w.status as keyof typeof statusIcon]}</span>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold truncate">{w.name}</div>
                  <div className="opacity-60 text-[12px] mt-0.5">
                    {w.repo} · <span className="px-1.5 py-0.5 rounded-full bg-[#388bfd26] text-[#58a6ff]">{w.branch}</span>
                  </div>
                </div>
                <div className="text-right text-[12px] opacity-60 flex-none">
                  <div>{w.when}</div>
                  <div>{w.duration}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 border border-[#30363d] rounded-md p-4 bg-[#161b22]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            <div className="opacity-60 text-[12px] mb-2">.github/workflows/ci.yml</div>
            <pre className="text-[12px] leading-5 overflow-x-auto">{`on: [push, pull_request]
jobs:
  ci:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci
      - run: npm run lint && npm run typecheck
      - run: npm test`}</pre>
          </div>
        </div>
      ) : (
        <div className="p-4 grid gap-3 sm:grid-cols-2">
          {projects.filter((p) => p.repo).map((p) => (
            <div key={p.id} className="border border-[#30363d] rounded-md p-4">
              <div className="flex items-center gap-2">
                <BookMarked size={15} className="opacity-60" />
                <span className="text-[#58a6ff] font-semibold truncate">{p.repo!.split("/")[1]}</span>
                <span className="ml-auto text-[11px] px-2 rounded-full border border-[#30363d] opacity-70">Private</span>
              </div>
              <p className="opacity-70 mt-2 text-[12.5px]">{p.tagline}</p>
              <div className="flex items-center gap-4 mt-3 text-[12px] opacity-70">
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-[#3178c6]" />TypeScript</span>
                {p.prs ? <span className="flex items-center gap-1"><GitFork size={12} />{p.prs}+ PRs</span> : <span className="flex items-center gap-1"><Star size={12} />—</span>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
