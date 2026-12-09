import { useMemo, useState } from "react";
import { Search, Power, FileText, Sparkles } from "lucide-react";
import { APPS, AppIcon } from "./apps";
import { useOS } from "./store";
import { profile, projects, resume, linkedin } from "./data/portfolio";

// Favorites first, then other live work.
const RECOMMENDED = [...projects.filter((p) => p.favorite), ...projects.filter((p) => !p.favorite && p.status !== "soon")].slice(0, 4);
const RESUME_SKILLS = Object.entries(resume.skills).flatMap(([group, list]) => list.map((name) => ({ name, group })));
const SKILLS = [
  ...RESUME_SKILLS,
  ...linkedin.skills
    .filter((n) => !RESUME_SKILLS.some((k) => k.name.toLowerCase() === n.toLowerCase()))
    .map((name) => ({ name, group: "LinkedIn" })),
];

export default function StartMenu() {
  const os = useOS();
  const [q, setQ] = useState("");

  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return null;
    const apps = APPS.filter((a) => (a.name + " " + a.description).toLowerCase().includes(s));
    const projs = projects.filter((p) => (p.name + " " + p.tagline + " " + p.stack.join(" ")).toLowerCase().includes(s));
    const skills = SKILLS.filter((k) => k.name.toLowerCase().includes(s)).slice(0, 6);
    return { apps, projs, skills };
  }, [q]);

  if (!os.startOpen) return null;

  const openProject = (id: string) => {
    const p = projects.find((x) => x.id === id);
    if (p?.url) os.open("browser", { url: p.url }, p.name);
    else os.open("projects", { focus: id });
  };

  return (
    <div className="os-start" onClick={(e) => e.stopPropagation()} role="menu">
      <div className="os-start-search">
        <Search size={16} className="opacity-70" />
        <input
          id="os-start-search"
          placeholder="Search apps, projects and skills"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && results) {
              if (results.apps[0]) os.open(results.apps[0].id);
              else if (results.projs[0]) openProject(results.projs[0].id);
              else if (results.skills[0]) os.open("about");
            }
            if (e.key === "Escape") os.setStart(false);
          }}
          autoComplete="off"
        />
      </div>

      {results ? (
        <div className="px-6 py-4 flex-1 overflow-auto">
          <div className="os-start-label">Best match</div>
          {results.apps.length === 0 && results.projs.length === 0 && results.skills.length === 0 && <p className="text-sm opacity-70 mt-2">No results for “{q}”.</p>}
          <div className="flex flex-col gap-1 mt-2">
            {results.apps.map((a) => (
              <button key={a.id} className="os-start-row" onClick={() => os.open(a.id)}>
                <AppIcon app={a} size={30} />
                <span className="text-left">
                  <span className="block text-[13px]">{a.name}</span>
                  <span className="block text-[11px] opacity-60">App · {a.description}</span>
                </span>
              </button>
            ))}
            {results.projs.map((p) => (
              <button key={p.id} className="os-start-row" onClick={() => openProject(p.id)}>
                <span className="os-appicon" style={{ width: 30, height: 30, borderRadius: 7, background: "linear-gradient(135deg,#f59e0b,#f97316)" }}>
                  <FileText size={16} />
                </span>
                <span className="text-left">
                  <span className="block text-[13px]">{p.name}</span>
                  <span className="block text-[11px] opacity-60">Project · {p.tagline}</span>
                </span>
              </button>
            ))}
            {results.skills.map((k) => (
              <button key={k.group + k.name} className="os-start-row" onClick={() => os.open("about")}>
                <span className="os-appicon" style={{ width: 30, height: 30, borderRadius: 7, background: "linear-gradient(135deg,#6366f1,#8b5cf6)" }}>
                  <Sparkles size={16} />
                </span>
                <span className="text-left">
                  <span className="block text-[13px]">{k.name}</span>
                  <span className="block text-[11px] opacity-60">Skill · {k.group} · see resume</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="px-6 sm:px-8 py-4 flex-1 overflow-auto">
          <div className="flex items-center justify-between">
            <div className="os-start-label">Pinned</div>
          </div>
          <div className="grid grid-cols-4 sm:grid-cols-6 gap-1 mt-3">
            {APPS.map((a) => (
              <button key={a.id} className="os-start-tile" onClick={() => os.open(a.id)}>
                <AppIcon app={a} size={36} />
                <span className="truncate w-full">{a.name}</span>
              </button>
            ))}
          </div>
          <div className="os-start-label mt-6">Recommended</div>
          <div className="grid sm:grid-cols-2 gap-1 mt-2">
            {RECOMMENDED.map((p) => (
              <button key={p.id} className="os-start-row" onClick={() => openProject(p.id)}>
                <span className="os-appicon" style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg,#f59e0b,#f97316)" }}>
                  <FileText size={16} />
                </span>
                <span className="text-left min-w-0">
                  <span className="block text-[13px] truncate">{p.name}</span>
                  <span className="block text-[11px] opacity-60 truncate">{p.tagline}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="os-start-footer">
        <button className="os-start-row !py-1.5" onClick={() => os.open("about")}>
          <span className="os-avatar">{profile.avatar ? <img src={profile.avatar} alt="" /> : profile.name[0]}</span>
          <span className="text-[13px]">{profile.name}</span>
        </button>
        <a className="os-tray-btn" href="/classic" title="Classic site" aria-label="Open classic site">
          <Power size={16} />
        </a>
      </div>
    </div>
  );
}
