import { SiLinkedin } from "react-icons/si";
import { Briefcase, ExternalLink, Search, Home, Users, MessageSquare, Bell, GraduationCap, Award, ShieldCheck } from "lucide-react";
import { linkedin, profile } from "../data/portfolio";

/**
 * LinkedIn refuses to load inside a frame, so this window mirrors the public
 * profile from portfolio.ts and links out to the real page.
 */
export default function LinkedinApp() {
  const card = "bg-white rounded-lg border border-black/10";
  const h2 = "text-[20px] font-semibold";
  return (
    <div className="app-scroll bg-[#f4f2ee] text-[rgba(0,0,0,0.9)] text-[14px]">
      <header className="sticky top-0 z-10 flex items-center gap-3 px-4 h-12 bg-white border-b border-black/10">
        <SiLinkedin size={30} color="#0a66c2" />
        <div className="hidden sm:flex items-center gap-2 h-8 px-3 rounded bg-[#edf3f8] w-56 text-[13px] opacity-70"><Search size={14} /> Search</div>
        <div className="ml-auto hidden sm:flex gap-5 opacity-60">
          <Home size={20} /><Users size={20} /><Briefcase size={20} /><MessageSquare size={20} /><Bell size={20} />
        </div>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" className="ml-auto sm:ml-2 px-3 py-1.5 rounded-full bg-[#0a66c2] text-white font-semibold text-[13px] flex items-center gap-1.5">
          Open on LinkedIn <ExternalLink size={13} />
        </a>
      </header>
      <div className="max-w-[760px] mx-auto py-4 px-2 space-y-2">
        <section className={`${card} overflow-hidden`}>
          <div className="relative aspect-[4/1] bg-gradient-to-r from-[#0a66c2] to-[#a0b4e6]">
            {linkedin.banner && <img src={linkedin.banner} alt="" className="absolute inset-0 w-full h-full object-cover" />}
          </div>
          <div className="px-6 pb-5">
            <div className="-mt-14 sm:-mt-16 w-28 h-28 sm:w-36 sm:h-36 rounded-full border-4 border-white bg-gradient-to-br from-blue-500 to-violet-500 grid place-items-center text-4xl font-semibold text-white overflow-hidden relative">
              {profile.avatar ? <img src={profile.avatar} alt={linkedin.name} className="w-full h-full object-cover" /> : profile.name[0]}
            </div>
            <div className="flex flex-wrap items-baseline gap-x-2 mt-3">
              <h1 className="text-[24px] font-semibold" style={{ fontFamily: "inherit" }}>{linkedin.name}</h1>
              <ShieldCheck size={18} className="opacity-60 self-center" aria-label="Verified" />
              <span className="text-[14px] opacity-60">{linkedin.pronouns}</span>
            </div>
            <p className="text-[15px] mt-0.5">{linkedin.headline}</p>
            <p className="text-[13px] opacity-60 mt-1">{linkedin.location}</p>
            <p className="text-[13px] mt-1 text-[#0a66c2] font-semibold">
              {linkedin.followers} followers · {linkedin.connections} connections
            </p>
            <div className="flex gap-2 mt-3 flex-wrap">
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="px-4 py-1.5 rounded-full bg-[#0a66c2] text-white font-semibold flex items-center gap-1.5">
                View full profile <ExternalLink size={13} />
              </a>
              <a href={`mailto:${profile.email}`} className="px-4 py-1.5 rounded-full border border-[#0a66c2] text-[#0a66c2] font-semibold">
                Message
              </a>
            </div>
            <div className="mt-4 rounded-lg bg-[#edf3f8] px-4 py-3 max-w-sm">
              <div className="font-semibold text-[13.5px]">Open to work</div>
              <div className="text-[13px] opacity-80">{linkedin.openToWork}</div>
            </div>
          </div>
        </section>

        <section className={`${card} p-6`}>
          <h2 className={h2} style={{ fontFamily: "inherit" }}>About</h2>
          <div className="mt-2 space-y-2 leading-relaxed">
            {linkedin.about.map((para) => <p key={para}>{para}</p>)}
          </div>
        </section>

        <section className={`${card} p-6`}>
          <h2 className={h2} style={{ fontFamily: "inherit" }}>Experience</h2>
          {linkedin.experience.map((e, i) => (
            <div key={e.org} className={`flex gap-3 pt-4 ${i ? "mt-4 border-t border-black/10" : ""}`}>
              <div className="w-12 h-12 rounded bg-[#eef3f8] grid place-items-center flex-none"><Briefcase size={20} className="opacity-60" /></div>
              <div>
                <div className="font-semibold">{e.role}</div>
                <div className="text-[13.5px]">{e.org}</div>
                <div className="text-[13px] opacity-60">{e.period} · {e.place}</div>
                <p className="text-[13.5px] mt-1.5">{e.detail}</p>
              </div>
            </div>
          ))}
        </section>

        <section className={`${card} p-6`}>
          <h2 className={h2} style={{ fontFamily: "inherit" }}>Education</h2>
          {linkedin.education.map((ed) => (
            <div key={ed.school} className="flex gap-3 mt-4">
              <div className="w-12 h-12 rounded bg-[#eef3f8] grid place-items-center flex-none"><GraduationCap size={20} className="opacity-60" /></div>
              <div>
                <div className="font-semibold">{ed.school}</div>
                <div className="text-[13px] opacity-70">{ed.detail}</div>
              </div>
            </div>
          ))}
        </section>

        <section className={`${card} p-6`}>
          <h2 className={h2} style={{ fontFamily: "inherit" }}>Licenses &amp; certifications</h2>
          {linkedin.certifications.map((c) => (
            <div key={c} className="flex gap-3 mt-4 items-center">
              <div className="w-12 h-12 rounded bg-[#eef3f8] grid place-items-center flex-none"><Award size={20} className="opacity-60" /></div>
              <div className="font-semibold">{c}</div>
            </div>
          ))}
        </section>

        <section className={`${card} p-6`}>
          <h2 className={h2} style={{ fontFamily: "inherit" }}>Top skills</h2>
          <div className="flex flex-wrap gap-2 mt-3">
            {linkedin.skills.map((s) => (
              <span key={s} className="px-3 py-1 rounded-full border border-black/20 text-[13px] font-semibold opacity-80">{s}</span>
            ))}
          </div>
        </section>

        <a href={profile.linkedin} target="_blank" rel="noreferrer" className="block text-center py-3 text-[#0a66c2] font-semibold hover:underline">
          See posts, activity and recommendations on LinkedIn →
        </a>
      </div>
    </div>
  );
}
