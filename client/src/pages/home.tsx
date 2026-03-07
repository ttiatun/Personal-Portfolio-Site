import { useEffect, useRef, useState } from "react";
import { motion, useInView, useAnimation } from "framer-motion";
import { ChevronDown, ExternalLink, Wrench, BookOpen, Sparkles, Church, Plane, Sun, Moon, Globe, Rocket, Landmark, ArrowRight, Mail, ChevronDownIcon, Send } from "lucide-react";
import { SiGithub, SiX, SiLinkedin } from "react-icons/si";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/theme-provider";
import logoPath from "@assets/tiatun-final-hand-light_1772874567927.png";
import AuroraCanvas from "@/components/aurora-canvas";

function FadeInSection({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  return (
    <motion.div
      ref={ref}
      animate={controls}
      initial="hidden"
      variants={{
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}


function ScaleInSection({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  return (
    <motion.div
      ref={ref}
      animate={controls}
      initial="hidden"
      variants={{
        hidden: { opacity: 0, scale: 0.9 },
        visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const tools = [
  {
    name: "GovBidLab",
    description: "An all-in-one platform to help small businesses find, track, and win government contracts — with SAM.gov sync, bid alerts, and proposal templates.",
    link: "#",
    icon: Landmark,
    status: "LIVE" as const,
  },
  {
    name: "ContractIQ",
    description: "AI-powered contract analysis that reviews government solicitations and highlights key requirements, deadlines, and compliance checkpoints.",
    link: "#",
    icon: Sparkles,
    status: "BUILDING" as const,
  },
  {
    name: "ProposalForge",
    description: "A structured proposal builder tailored for federal contracting — from capability statements to full technical volumes.",
    link: "#",
    icon: BookOpen,
    status: "BUILDING" as const,
  },
];

const freeTools = [
  {
    name: "SAM.gov Search Guide",
    description: "A step-by-step walkthrough for navigating the System for Award Management and finding relevant contract opportunities.",
    link: "#",
    icon: Globe,
  },
  {
    name: "Capability Statement Template",
    description: "A professionally designed capability statement template you can customize and submit with your next government bid.",
    link: "#",
    icon: BookOpen,
  },
  {
    name: "NAICS Code Finder",
    description: "Quickly identify the right NAICS codes for your business — essential for getting matched with the right contracts.",
    link: "#",
    icon: Wrench,
  },
  {
    name: "Contract Readiness Checklist",
    description: "Assess whether your business is truly ready to pursue federal contracts with this comprehensive self-evaluation.",
    link: "#",
    icon: Rocket,
  },
];

const books = [
  {
    title: "The GovCon Playbook",
    description: "A step-by-step guide to winning your first government contract. From registration to proposal submission.",
    type: "eBook",
    link: "#",
  },
  {
    title: "Small Business Set-Aside Guide",
    description: "Everything you need to know about small business set-aside programs and how to leverage them.",
    type: "Guide",
    link: "#",
  },
  {
    title: "Indie Hacker's Toolkit",
    description: "My curated list of tools, frameworks, and strategies for building profitable side projects.",
    type: "Resource",
    link: "#",
  },
];

const skills = [
  "Government Contracting",
  "Federal Procurement",
  "SAM.gov",
  "Proposal Writing",
  "Small Business Development",
  "Web Development",
  "SaaS Building",
  "Product Strategy",
  "FPV Drone Racing",
  "Drone Cinematography",
  "Youth Leadership",
  "Public Speaking",
  "Community Building",
  "AI & Automation",
  "Business Strategy",
];


const budgetOptions = [
  { value: "", label: "Select..." },
  { value: "under-5k", label: "Under $5,000" },
  { value: "5k-10k", label: "$5,000 – $10,000" },
  { value: "10k-25k", label: "$10,000 – $25,000" },
  { value: "25k-50k", label: "$25,000 – $50,000" },
  { value: "50k-plus", label: "$50,000+" },
  { value: "not-sure", label: "Not sure yet" },
];

export default function Home() {
  const { theme, toggleTheme } = useTheme();
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: "", email: "", budget: "", message: "" });

  const contactMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      await apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      toast({ title: "Message sent", description: "Thanks for reaching out — I'll get back to you soon." });
      setFormData({ name: "", email: "", budget: "", message: "" });
    },
    onError: () => {
      toast({ title: "Something went wrong", description: "Please try again or email me directly.", variant: "destructive" });
    },
  });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    contactMutation.mutate(formData);
  };

  return (
    <div className="min-h-screen bg-background" data-testid="home-page">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden" data-testid="hero-section">
        <nav className="absolute top-0 left-0 right-0 z-20 w-full" data-testid="nav-bar">
          <div className="w-full px-6 py-4 flex items-center justify-between gap-4">
            <a href="#" data-testid="nav-logo">
              <img src={logoPath} alt="tiatun - personal website" className="h-8 brightness-0 invert" />
            </a>
            <Button
              size="icon"
              variant="ghost"
              onClick={toggleTheme}
              className="text-white/80 no-default-hover-elevate no-default-active-elevate"
              data-testid="button-theme-toggle"
              aria-label="Toggle dark mode"
            >
              {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </Button>
          </div>
        </nav>

        <AuroraCanvas />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight tracking-tight mb-8" data-testid="hero-title">
              Build. <em className="font-normal">Advise.</em>
              <br />
              <em className="font-normal">Inspire.</em> Fly.
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto font-light leading-relaxed"
            data-testid="hero-subtitle"
          >
            Government contract advisor by day, indie hacker by passion, youth leader by calling, FPV pilot by heart.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10"
          >
            <a
              href="#"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-md bg-white/15 backdrop-blur-sm border border-white/20 text-white font-medium text-base transition-opacity duration-300 hover:opacity-80"
              data-testid="button-subscribe"
            >
              Subscribe
            </a>
          </motion.div>

        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-8 left-0 right-0 z-10 flex justify-center"
        >
          <a href="#about" className="inline-flex flex-col items-center gap-2 text-black/50 dark:text-white/60 transition-opacity duration-300" data-testid="scroll-indicator">
            <span className="text-xs uppercase tracking-[0.2em]">Scroll to explore</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            >
              <ChevronDown className="w-5 h-5" />
            </motion.div>
          </a>
        </motion.div>
      </section>

      <section id="about" className="py-24 md:py-32 px-6" data-testid="about-section">
        <div className="max-w-3xl mx-auto">
          <FadeInSection>
            <span className="text-xs uppercase tracking-[0.25em] text-primary font-semibold mb-5 block" data-testid="about-label">About Me</span>
            <h2 className="font-serif text-3xl md:text-4xl font-normal mb-10 tracking-tight leading-snug" data-testid="about-title">
              A few hats I wear.
            </h2>
          </FadeInSection>

          <div className="space-y-6">
            <FadeInSection delay={0.1}>
              <p className="text-base md:text-lg leading-relaxed text-muted-foreground" data-testid="about-govcon-text">
                Hey — glad you're here. I'm a <strong className="text-foreground font-semibold">government contract advisor</strong> who helps small businesses navigate the complex world of federal procurement. I've spent years learning the ins and outs of SAM.gov, NAICS codes, capability statements, and proposal writing — and now I help others shortcut that learning curve.
              </p>
            </FadeInSection>

            <FadeInSection delay={0.15}>
              <p className="text-base md:text-lg leading-relaxed text-muted-foreground" data-testid="about-indie-text">
                Outside of contracting, I'm an <strong className="text-foreground font-semibold">indie hacker</strong> — I build tools and products that solve real problems, mostly in the govtech and small business space. I believe the best way to learn is to ship.
              </p>
            </FadeInSection>

            <FadeInSection delay={0.2}>
              <p className="text-base md:text-lg leading-relaxed text-muted-foreground" data-testid="about-church-text">
                On Sundays (and most weeknights), you'll find me serving as a <strong className="text-foreground font-semibold">church youth leader</strong>. Pouring into the next generation is one of the most meaningful things I do. It keeps me grounded and reminds me why I build.
              </p>
            </FadeInSection>

            <FadeInSection delay={0.25}>
              <p className="text-base md:text-lg leading-relaxed text-muted-foreground" data-testid="about-fpv-text">
                And when I need to clear my head? I grab my FPV drone and go flying. Being an <strong className="text-primary font-semibold">FPV drone pilot</strong> is part hobby, part obsession — there's nothing quite like the rush of first-person flight at 80mph.
              </p>
            </FadeInSection>
          </div>

          <FadeInSection delay={0.3}>
            <div className="mt-10 flex flex-wrap gap-3" data-testid="identity-tags">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border/60 text-sm text-muted-foreground" data-testid="tag-govcon">
                <Landmark className="w-3.5 h-3.5 text-primary/70" /> Gov Contract Advisor
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border/60 text-sm text-muted-foreground" data-testid="tag-indie">
                <Sparkles className="w-3.5 h-3.5 text-primary/70" /> Indie Hacker
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border/60 text-sm text-muted-foreground" data-testid="tag-youth">
                <Church className="w-3.5 h-3.5 text-primary/70" /> Youth Leader
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border/60 text-sm text-muted-foreground" data-testid="tag-fpv">
                <Plane className="w-3.5 h-3.5 text-primary/70" /> FPV Pilot
              </span>
            </div>
          </FadeInSection>
        </div>
      </section>

      <section className="py-24 md:py-32 px-6" id="tools" data-testid="tools-section">
        <div className="max-w-5xl mx-auto">
          <FadeInSection>
            <span className="text-xs uppercase tracking-[0.25em] text-primary font-semibold mb-5 block" data-testid="tools-label">My Tools</span>
            <h2 className="font-serif text-3xl md:text-4xl font-normal mb-16 tracking-tight leading-snug" data-testid="tools-title">
              What I'm building.
            </h2>
          </FadeInSection>

          <div className="grid md:grid-cols-3 gap-6">
            {tools.map((tool, index) => {
              const IconComponent = tool.icon;
              return (
                <ScaleInSection key={tool.name} delay={index * 0.1}>
                  <a
                    href={tool.link}
                    className="group block rounded-xl border border-border/40 bg-card/50 dark:bg-card/30 p-6 transition-opacity duration-300 hover-elevate h-full"
                    data-testid={`tool-card-${index}`}
                  >
                    <div className="flex items-start justify-between mb-8">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                        <IconComponent className="w-5 h-5 text-primary" />
                      </div>
                      <ExternalLink className="w-4 h-4 text-muted-foreground/40 group-hover:text-muted-foreground transition-colors duration-300 mt-1" />
                    </div>
                    <h3 className="font-bold text-lg mb-3" data-testid={`tool-name-${index}`}>
                      {tool.name}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6" data-testid={`tool-description-${index}`}>
                      {tool.description}
                    </p>
                    <div className="mt-auto">
                      <span className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider ${tool.status === "LIVE" ? "text-emerald-500" : "text-amber-500"}`} data-testid={`tool-status-${index}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${tool.status === "LIVE" ? "bg-emerald-500" : "bg-amber-500"}`} />
                        {tool.status}
                      </span>
                    </div>
                  </a>
                </ScaleInSection>
              );
            })}
          </div>
        </div>
      </section>

      <section id="free-tools" className="py-24 md:py-32 px-6" data-testid="free-tools-section">
        <div className="max-w-5xl mx-auto">
          <FadeInSection>
            <span className="text-xs uppercase tracking-[0.25em] text-primary font-semibold mb-5 block" data-testid="free-tools-label">Free Tools</span>
            <h2 className="font-serif text-3xl md:text-4xl font-normal mb-16 tracking-tight leading-snug" data-testid="free-tools-title">
              Free resources for you.
            </h2>
          </FadeInSection>

          <div className="grid md:grid-cols-2 gap-5">
            {freeTools.map((tool, index) => {
              const IconComponent = tool.icon;
              return (
                <ScaleInSection key={tool.name} delay={index * 0.08}>
                  <a
                    href={tool.link}
                    className="group flex items-start gap-4 rounded-xl border border-border/40 bg-card/50 dark:bg-card/30 p-5 transition-opacity duration-300 hover-elevate"
                    data-testid={`free-tool-${index}`}
                  >
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mt-0.5">
                      <IconComponent className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2.5 mb-1.5">
                        <h3 className="font-semibold text-sm" data-testid={`free-tool-name-${index}`}>
                          {tool.name}
                        </h3>
                        <span className="inline-flex px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-500" data-testid={`free-tool-badge-${index}`}>
                          Free
                        </span>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed" data-testid={`free-tool-description-${index}`}>
                        {tool.description}
                      </p>
                    </div>
                  </a>
                </ScaleInSection>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 px-6" id="books" data-testid="books-section">
        <div className="max-w-5xl mx-auto">
          <FadeInSection>
            <span className="text-xs uppercase tracking-[0.25em] text-primary font-semibold mb-5 block" data-testid="books-label">Knowledge Base</span>
            <h2 className="font-serif text-3xl md:text-4xl font-normal mb-16 tracking-tight leading-snug" data-testid="books-title">
              Books & resources.
            </h2>
          </FadeInSection>

          <div className="grid md:grid-cols-3 gap-6">
            {books.map((book, index) => (
              <ScaleInSection key={book.title} delay={index * 0.1}>
                <a
                  href={book.link}
                  className="group block rounded-xl border border-border/40 bg-card/50 dark:bg-card/30 p-6 transition-opacity duration-300 hover-elevate h-full"
                  data-testid={`book-card-${index}`}
                >
                  <span className="inline-flex px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider bg-primary/10 text-primary mb-5" data-testid={`book-type-${index}`}>
                    {book.type}
                  </span>
                  <h3 className="font-bold text-lg mb-3" data-testid={`book-title-${index}`}>
                    {book.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed" data-testid={`book-description-${index}`}>
                    {book.description}
                  </p>
                  <div className="mt-5 flex items-center gap-1.5 text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300" data-testid={`book-link-${index}`}>
                    <span>Read more</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </a>
              </ScaleInSection>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="py-24 md:py-32 px-6" data-testid="skills-section">
        <div className="max-w-3xl mx-auto text-center">
          <FadeInSection>
            <span className="text-xs uppercase tracking-[0.25em] text-primary font-semibold mb-5 block" data-testid="skills-label">What I Do</span>
            <h2 className="font-serif text-3xl md:text-4xl font-normal mb-16 tracking-tight leading-snug" data-testid="skills-title">
              Skills & interests.
            </h2>
          </FadeInSection>

          <FadeInSection delay={0.15}>
            <div className="flex flex-wrap justify-center gap-3" data-testid="skills-list">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.03, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span
                    className="inline-flex px-4 py-2 rounded-full border border-border/60 text-sm text-muted-foreground cursor-default"
                    data-testid={`skill-tag-${index}`}
                  >
                    {skill}
                  </span>
                </motion.div>
              ))}
            </div>
          </FadeInSection>
        </div>
      </section>

      <section className="relative py-24 md:py-32 px-6 overflow-hidden" data-testid="cta-section">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-[#0d0d14] to-[#0a0a0a]" />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <FadeInSection>
            <span className="text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold mb-5 block" data-testid="cta-label">Let's Work Together</span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-normal text-white mb-6 tracking-tight leading-snug" data-testid="cta-title">
              Ready to win your first government contract?
            </h2>
            <p className="text-white/50 text-base md:text-lg mb-10 max-w-xl mx-auto" data-testid="cta-subtitle">
              Whether you're just starting out or looking to scale your contracting business, I'm here to help.
            </p>
          </FadeInSection>
          <FadeInSection delay={0.15}>
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold px-8 py-3.5 rounded-full transition-opacity duration-300 hover:opacity-90"
              data-testid="button-cta-contact"
            >
              <Mail className="w-4 h-4" />
              Get in Touch
            </a>
          </FadeInSection>
        </div>
      </section>

      <footer className="bg-[#0a0a0a] text-white" data-testid="footer">
        <div id="contact" className="px-6 pt-20 md:pt-28 pb-20" data-testid="contact-form-section">
          <div className="max-w-3xl mx-auto">
            <FadeInSection>
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight leading-none mb-14" data-testid="contact-heading">
                <span className="text-white block">Let's Work</span>
                <span className="text-white/30 block">Together</span>
              </h2>
            </FadeInSection>

            <FadeInSection delay={0.1}>
              <form onSubmit={handleContactSubmit} className="space-y-6" data-testid="contact-form">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-white/70 text-sm font-medium mb-2 italic" data-testid="label-name">Name</label>
                    <input
                      type="text"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 text-sm focus:outline-none focus:border-white/25 transition-colors"
                      data-testid="input-name"
                    />
                  </div>
                  <div>
                    <label className="block text-white/70 text-sm font-medium mb-2 italic" data-testid="label-email">Email</label>
                    <input
                      type="email"
                      placeholder="Your@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 text-sm focus:outline-none focus:border-white/25 transition-colors"
                      data-testid="input-email"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-white/70 text-sm font-medium mb-2 italic" data-testid="label-budget">Budget</label>
                  <div className="relative">
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData(prev => ({ ...prev, budget: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-white/25 transition-colors appearance-none cursor-pointer"
                      data-testid="select-budget"
                    >
                      {budgetOptions.map(opt => (
                        <option key={opt.value} value={opt.value} className="bg-[#1a1a1a] text-white">
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDownIcon className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-white/70 text-sm font-medium mb-2 italic" data-testid="label-message">Message</label>
                  <textarea
                    placeholder="Message"
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 text-sm focus:outline-none focus:border-white/25 transition-colors resize-y"
                    data-testid="input-message"
                  />
                </div>

                <button
                  type="submit"
                  disabled={contactMutation.isPending}
                  className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold py-3.5 rounded-lg transition-opacity duration-300 hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-2"
                  data-testid="button-submit-contact"
                >
                  {contactMutation.isPending ? "Sending..." : "Submit"}
                </button>
              </form>
            </FadeInSection>
          </div>
        </div>

        <div className="border-t border-white/10 px-6 py-10">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
            <div data-testid="footer-about">
              <p className="text-white/60 text-sm leading-relaxed mb-4">
                Entrepreneur, government contract advisor, and builder connecting the dots between tech, business, and community.
              </p>
              <a href="mailto:hello@tiatun.com" className="text-white/40 text-sm transition-opacity duration-300 hover:opacity-70" data-testid="footer-email">
                hello@tiatun.com
              </a>
              <p className="text-white/30 text-xs mt-4" data-testid="footer-copyright">
                &copy; {new Date().getFullYear()} tiatun.com. All rights reserved.
              </p>
            </div>

            <div data-testid="footer-nav">
              <nav className="flex flex-col gap-3">
                <a href="#about" className="text-white/60 text-sm transition-opacity duration-300 hover:opacity-70" data-testid="footer-link-about">About</a>
                <a href="#tools" className="text-white/60 text-sm transition-opacity duration-300 hover:opacity-70" data-testid="footer-link-tools">Tools</a>
                <a href="#free-tools" className="text-white/60 text-sm transition-opacity duration-300 hover:opacity-70" data-testid="footer-link-resources">Resources</a>
                <a href="#skills" className="text-white/60 text-sm transition-opacity duration-300 hover:opacity-70" data-testid="footer-link-skills">Skills</a>
              </nav>
            </div>

            <div data-testid="footer-social">
              <nav className="flex flex-col gap-3">
                <a href="#" className="text-white/60 text-sm transition-opacity duration-300 hover:opacity-70" data-testid="social-linkedin">LinkedIn</a>
                <a href="#" className="text-white/60 text-sm transition-opacity duration-300 hover:opacity-70" data-testid="social-github">GitHub</a>
                <a href="#" className="text-white/60 text-sm transition-opacity duration-300 hover:opacity-70" data-testid="social-x">X</a>
              </nav>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
