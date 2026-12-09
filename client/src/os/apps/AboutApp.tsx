import { Download, Mail, Globe, MapPin, ExternalLink } from "lucide-react";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { profile, projects, resume, linkedin } from "../data/portfolio";
import { useOS } from "../store";

export default function AboutApp() {
  const os = useOS();
  return (
    <div className="app-scroll resume-print bg-[#f3f4f7]">
      <div className="max-w-[780px] mx-auto my-6 bg-white text-[#1b1b1f] rounded-md shadow-sm border border-black/5 px-6 sm:px-10 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <div className="w-20 h-20 rounded-full overflow-hidden grid place-items-center text-3xl font-semibold text-white bg-gradient-to-br from-blue-500 to-violet-500 flex-none">
            {profile.avatar ? <img src={profile.avatar} alt={profile.name} className="w-full h-full object-cover" /> : profile.name[0]}
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-semibold tracking-tight" style={{ fontFamily: "inherit" }}>
              {profile.name}
            </h1>
            <p className="text-[15px] text-black/70 mt-1">{profile.title}</p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-[13px] text-black/60">
              <span className="flex items-center gap-1"><MapPin size={13} />{profile.location}</span>
              <a className="flex items-center gap-1 hover:text-blue-600" href={`mailto:${profile.email}`}><Mail size={13} />{profile.email}</a>
              <a className="flex items-center gap-1 hover:text-blue-600" href={profile.website} target="_blank" rel="noreferrer"><Globe size={13} />tiatun.com</a>
            </div>
          </div>
          <div className="flex sm:flex-col gap-2 no-print">
            {profile.resumePdf ? (
              <a className="os-btn-primary inline-flex items-center gap-2" href={profile.resumePdf} download>
                <Download size={14} /> PDF
              </a>
            ) : (
              <button className="os-btn-primary inline-flex items-center gap-2" onClick={() => window.print()}>
                <Download size={14} /> Print / PDF
              </button>
            )}
            <div className="flex gap-2 justify-center">
              <a className="os-btn inline-grid place-items-center !px-2.5" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><SiGithub /></a>
              <button className="os-btn inline-grid place-items-center !px-2.5" onClick={() => os.open("linkedin")} aria-label="LinkedIn"><SiLinkedin color="#0a66c2" /></button>
            </div>
          </div>
        </div>

        <Section title="Summary">
          <p className="text-[14px] leading-relaxed text-black/80">{profile.summary}</p>
          <div className="flex flex-wrap gap-2 mt-3">
            <span className="text-[12px] text-black/60">Open to:</span>
            {profile.openTo.map((r) => (
              <span key={r} className="text-[12px] px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">{r}</span>
            ))}
          </div>
        </Section>

        <Section title="Skills">
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
            {Object.entries(resume.skills).map(([group, items]) => (
              <div key={group}>
                <div className="text-[12px] font-semibold text-black/50 uppercase tracking-wide">{group}</div>
                <div className="text-[13.5px] mt-1">{items.join(" · ")}</div>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Selected projects">
          <div className="flex flex-col gap-3">
            {projects.map((p) => (
              <div key={p.id} className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-[14px] font-semibold">{p.name}</div>
                  <div className="text-[13px] text-black/70">{p.tagline}</div>
                  <div className="text-[12px] text-black/50 mt-0.5">{p.stack.join(" · ")}</div>
                </div>
                {p.url && (
                  <button className="text-[12px] text-blue-600 flex items-center gap-1 flex-none" onClick={() => os.open("browser", { url: p.url! }, p.name)}>
                    Open <ExternalLink size={12} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </Section>

        <Section title="Experience">
          <div className="flex flex-col gap-4">
            {linkedin.experience.map((e) => (
              <div key={e.role + e.org}>
                <div className="flex justify-between gap-4 text-[14px]">
                  <span className="font-semibold">{e.role}<span className="font-normal text-black/60"> · {e.org}</span></span>
                  <span className="text-[12px] text-black/50 flex-none">{e.period}</span>
                </div>
                <p className="text-[13px] text-black/75 mt-1">{e.detail}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Education">
          {profile.education.map((ed) => (
            <div key={ed.school} className="text-[14px]">
              <span className="font-semibold">{ed.school}</span>
              {ed.detail && <span className="text-black/60"> · {ed.detail}</span>}
            </div>
          ))}
        </Section>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-7">
      <h2 className="text-[13px] font-semibold uppercase tracking-wider text-blue-700 border-b border-black/10 pb-1.5 mb-3" style={{ fontFamily: "inherit" }}>
        {title}
      </h2>
      {children}
    </section>
  );
}
