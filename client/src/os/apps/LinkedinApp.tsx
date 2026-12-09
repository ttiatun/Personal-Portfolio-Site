import { SiLinkedin } from "react-icons/si";
import { Briefcase, ExternalLink, Search, Home, Users, MessageSquare, Bell, GraduationCap } from "lucide-react";
import { linkedin, profile } from "../data/portfolio";

export default function LinkedinApp() {
  return (
    <div className="app-scroll bg-[#f4f2ee] text-[rgba(0,0,0,0.9)] text-[14px]">
      <header className="sticky top-0 z-10 flex items-center gap-3 px-4 h-12 bg-white border-b border-black/10">
        <SiLinkedin size={30} color="#0a66c2" />
        <div className="hidden sm:flex items-center gap-2 h-8 px-3 rounded bg-[#edf3f8] w-56 text-[13px] opacity-70"><Search size={14} /> Search</div>
        <div className="ml-auto flex gap-5 opacity-60">
          <Home size={20} /><Users size={20} /><Briefcase size={20} /><MessageSquare size={20} /><Bell size={20} />
        </div>
      </header>
      <div className="max-w-[720px] mx-auto py-4 px-2 space-y-2">
        <section className="bg-white rounded-lg overflow-hidden border border-black/10">
          <div className="h-28 bg-gradient-to-r from-[#0a66c2] via-[#5a8fd8] to-[#a0b4e6]" />
          <div className="px-6 pb-5">
            <div className="-mt-12 w-28 h-28 rounded-full border-4 border-white bg-gradient-to-br from-blue-500 to-violet-500 grid place-items-center text-4xl font-semibold text-white overflow-hidden">
              {profile.avatar ? <img src={profile.avatar} alt="" className="w-full h-full object-cover" /> : profile.name[0]}
            </div>
            <h1 className="text-[24px] font-semibold mt-3" style={{ fontFamily: "inherit" }}>{profile.name}</h1>
            <p className="text-[15px]">{linkedin.headline}</p>
            <p className="text-[13px] opacity-60 mt-1">{profile.location} · <span className="text-[#0a66c2] font-semibold">{linkedin.connections} connections</span></p>
            <div className="flex gap-2 mt-3 flex-wrap">
              <span className="px-3 py-1 rounded-full bg-[#e8f3ea] text-[#057642] text-[13px] font-semibold">#OpenToWork</span>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="px-4 py-1.5 rounded-full bg-[#0a66c2] text-white font-semibold text-[14px] flex items-center gap-1.5">
                View on LinkedIn <ExternalLink size={13} />
              </a>
            </div>
          </div>
        </section>
        <section className="bg-white rounded-lg border border-black/10 p-6">
          <h2 className="text-[18px] font-semibold" style={{ fontFamily: "inherit" }}>About</h2>
          <p className="mt-2 text-[14px] leading-relaxed">{linkedin.about}</p>
        </section>
        <section className="bg-white rounded-lg border border-black/10 p-6">
          <h2 className="text-[18px] font-semibold" style={{ fontFamily: "inherit" }}>Experience</h2>
          {linkedin.experience.map((e) => (
            <div key={e.role} className="flex gap-3 mt-4">
              <div className="w-12 h-12 rounded bg-[#eef3f8] grid place-items-center flex-none"><Briefcase size={20} className="opacity-60" /></div>
              <div>
                <div className="font-semibold">{e.role}</div>
                <div className="text-[13px]">{e.org}</div>
                <div className="text-[13px] opacity-60">{e.period}</div>
                <p className="text-[13.5px] mt-1">{e.detail}</p>
              </div>
            </div>
          ))}
        </section>
        <section className="bg-white rounded-lg border border-black/10 p-6">
          <h2 className="text-[18px] font-semibold" style={{ fontFamily: "inherit" }}>Education</h2>
          {profile.education.map((ed) => (
            <div key={ed.school} className="flex gap-3 mt-4">
              <div className="w-12 h-12 rounded bg-[#eef3f8] grid place-items-center flex-none"><GraduationCap size={20} className="opacity-60" /></div>
              <div>
                <div className="font-semibold">{ed.school}</div>
                {ed.detail && <div className="text-[13px] opacity-70">{ed.detail}</div>}
              </div>
            </div>
          ))}
        </section>
        <section className="bg-white rounded-lg border border-black/10 p-6">
          <h2 className="text-[18px] font-semibold" style={{ fontFamily: "inherit" }}>Skills</h2>
          <div className="flex flex-wrap gap-2 mt-3">
            {linkedin.skills.map((s) => (
              <span key={s} className="px-3 py-1 rounded-full border border-black/20 text-[13px] font-semibold opacity-80">{s}</span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
