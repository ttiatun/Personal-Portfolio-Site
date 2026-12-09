import { Download, Mail, Globe, MapPin, ExternalLink, Printer, Quote } from "lucide-react";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { profile, projects, resume } from "../data/portfolio";
import { useOS } from "../store";

export default function AboutApp() {
  const os = useOS();
  const featured = projects.filter((p) => p.status !== "soon" && p.id !== "tiatun");
  const soon = projects.filter((p) => p.status === "soon");
  return (
    <div className="app-scroll resume-print bg-[#f3f4f7]">
      <div className="resume-page max-w-[800px] mx-auto my-6 bg-white text-[#1b1b1f] rounded-md shadow-sm border border-black/5 px-6 sm:px-10 py-8">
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
              <a className="flex items-center gap-1 hover:text-blue-600" href={profile.linkedin} target="_blank" rel="noreferrer"><SiLinkedin size={12} />linkedin.com/in/tiatun</a>
            </div>
          </div>
          <div className="flex sm:flex-col gap-2 no-print">
            {profile.resumePdf && (
              <a className="os-btn-primary inline-flex items-center justify-center gap-2" href={profile.resumePdf} download>
                <Download size={14} /> Download PDF
              </a>
            )}
            <div className="flex gap-2 justify-center">
              <button className="os-btn inline-grid place-items-center !px-2.5" onClick={() => window.print()} aria-label="Print" title="Print"><Printer size={15} /></button>
              <a className="os-btn inline-grid place-items-center !px-2.5" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><SiGithub /></a>
              <button className="os-btn inline-grid place-items-center !px-2.5" onClick={() => os.open("linkedin")} aria-label="LinkedIn" title="LinkedIn"><SiLinkedin color="#0a66c2" /></button>
            </div>
          </div>
        </div>

        <Section title="Summary">
          <p className="text-[14px] leading-relaxed text-black/80">{profile.summary}</p>
          <div className="flex flex-wrap gap-2 mt-3 print:hidden">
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

        <Section title="Experience">
          <div className="flex flex-col gap-4">
            {resume.experience.map((e) => (
              <div key={e.role + e.org} className="avoid-break">
                <div className="flex justify-between gap-4 text-[14px]">
                  <span className="font-semibold">{e.role}<span className="font-normal text-black/60"> · {e.org}</span></span>
                  <span className="text-[12px] text-black/50 flex-none">{e.period}</span>
                </div>
                <ul className="list-disc pl-5 mt-1 space-y-0.5 text-[13px] text-black/75">
                  {e.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Selected projects">
          <div className="flex flex-col gap-2.5">
            {featured.map((p) => (
              <div key={p.id} className="flex items-start justify-between gap-4 avoid-break">
                <div>
                  <div className="text-[14px] font-semibold">
                    {p.name}
                    {p.kind === "design" && <span className="ml-2 text-[11px] font-normal px-1.5 py-0.5 rounded bg-pink-50 text-pink-700">Design</span>}
                  </div>
                  <div className="text-[13px] text-black/70">{p.tagline}</div>
                  <div className="text-[12px] text-black/50 mt-0.5 print:hidden">{p.stack.join(" · ")}</div>
                </div>
                {p.url && (
                  <button className="text-[12px] text-blue-600 flex items-center gap-1 flex-none no-print" onClick={() => os.open("browser", { url: p.url! }, p.name)}>
                    Open <ExternalLink size={12} />
                  </button>
                )}
              </div>
            ))}
            {resume.otherProjects.map((o) => (
              <div key={o.name} className="text-[13px] avoid-break">
                <span className="font-semibold">{o.name}</span>
                <span className="text-black/70"> · {o.detail}</span>
              </div>
            ))}
            <div className="text-[13px] text-black/70">
              <span className="font-semibold text-black">Coming soon:</span> {soon.map((p) => p.name).join(", ")}
            </div>
          </div>
        </Section>

        <Section title="Certifications">
          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-1 text-[13px]">
            {resume.certifications.map((c) => (
              <li key={c.name}>
                <span className="font-semibold">{c.name}</span>
                <span className="text-black/60"> · {c.org}{c.year && ` · ${c.year}`}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Education">
          {profile.education.map((ed) => (
            <div key={ed.school} className="text-[14px]">
              <span className="font-semibold">{ed.school}</span>
              {ed.detail && <span className="text-black/60"> · {ed.detail}</span>}
            </div>
          ))}
        </Section>

        <Section title="Recommendation">
          <figure className="relative pl-7 avoid-break">
            <Quote size={18} className="absolute left-0 top-0.5 text-blue-600/60" />
            <blockquote className="text-[13.5px] italic text-black/80 leading-relaxed">“{resume.recommendation.quote}”</blockquote>
            <figcaption className="text-[12.5px] text-black/60 mt-1.5">
              <span className="font-semibold text-black/80">{resume.recommendation.author}</span> · {resume.recommendation.role}
            </figcaption>
          </figure>
        </Section>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-7 print:mt-4">
      <h2 className="resume-h2 text-[13px] font-semibold uppercase tracking-wider text-blue-700 border-b border-black/10 pb-1.5 mb-3" style={{ fontFamily: "inherit" }}>
        {title}
      </h2>
      {children}
    </section>
  );
}
