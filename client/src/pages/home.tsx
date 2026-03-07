import { useEffect, useRef } from "react";
import { motion, useInView, useAnimation } from "framer-motion";
import { ChevronDown, ExternalLink, Wrench, Gift, BookOpen, Sparkles, Briefcase, Church, Gamepad2, Plane, Sun, Moon } from "lucide-react";
import { SiGithub, SiX, SiLinkedin } from "react-icons/si";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/theme-provider";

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

function SlideInSection({ children, className = "", direction = "left", delay = 0 }: { children: React.ReactNode; className?: string; direction?: "left" | "right"; delay?: number }) {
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
        hidden: { opacity: 0, x: direction === "left" ? -60 : 60 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay } },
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
    name: "GovCon Navigator",
    description: "A comprehensive tool to help small businesses find and win government contracts. Search, filter, and track opportunities across federal agencies.",
    link: "#",
    tags: ["SaaS", "Government"],
  },
  {
    name: "Proposal Builder",
    description: "AI-powered proposal writing assistant designed specifically for government contract responses. Generate compliant, compelling proposals in hours, not weeks.",
    link: "#",
    tags: ["AI", "Writing"],
  },
  {
    name: "SAM.gov Tracker",
    description: "Real-time monitoring and alerts for System for Award Management registrations. Stay on top of certifications and renewals.",
    link: "#",
    tags: ["Monitoring", "Compliance"],
  },
];

const freeTools = [
  {
    name: "Contract Readiness Checklist",
    description: "A free comprehensive checklist to assess if your business is ready to pursue government contracts.",
    link: "#",
  },
  {
    name: "NAICS Code Finder",
    description: "Quickly find the right NAICS codes for your business. Essential for government contracting.",
    link: "#",
  },
  {
    name: "Capability Statement Template",
    description: "A professionally designed capability statement template that you can customize for your business.",
    link: "#",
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

const navItems = [
  { label: "About", href: "#about" },
  { label: "Tools", href: "#tools" },
  { label: "Free Resources", href: "#free-tools" },
  { label: "Books", href: "#books" },
  { label: "Skills", href: "#skills" },
];

export default function Home() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-background" data-testid="home-page">
      <nav className="fixed top-0 left-0 right-0 z-50 glass-card" data-testid="nav-bar">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <a href="#" className="font-serif text-xl font-bold tracking-tight" data-testid="nav-logo">
            tiatun<span className="text-primary">.com</span>
          </a>
          <div className="hidden md:flex items-center gap-8 flex-1 justify-center">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-muted-foreground transition-colors duration-300"
                data-testid={`nav-link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {item.label}
              </a>
            ))}
          </div>
          <Button
            size="icon"
            variant="ghost"
            onClick={toggleTheme}
            data-testid="button-theme-toggle"
            aria-label="Toggle dark mode"
          >
            {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </Button>
        </div>
      </nav>

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden" data-testid="hero-section">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          data-testid="hero-video"
        >
          <source src="https://cdn.coverr.co/videos/coverr-purple-clouds-in-the-sky-4806/1080p.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 gradient-hero" />
        <div className="absolute inset-0 gradient-mesh animate-gradient" />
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
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="mt-16"
          >
            <a href="#about" className="inline-flex flex-col items-center gap-2 text-white/60 transition-opacity duration-300" data-testid="scroll-indicator">
              <span className="text-xs uppercase tracking-[0.2em]">Scroll to explore</span>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              >
                <ChevronDown className="w-5 h-5" />
              </motion.div>
            </a>
          </motion.div>
        </div>
      </section>

      <section id="about" className="py-24 md:py-32 px-6" data-testid="about-section">
        <div className="max-w-3xl mx-auto">
          <FadeInSection>
            <h2 className="font-serif text-3xl md:text-5xl font-bold mb-12 tracking-tight" data-testid="about-title">
              About <em className="font-normal text-primary">Me</em>
            </h2>
          </FadeInSection>

          <FadeInSection delay={0.15}>
            <div className="border-l-2 border-primary/30 pl-6 md:pl-8 mb-12" data-testid="about-quote">
              <p className="font-serif text-lg md:text-xl italic text-muted-foreground leading-relaxed">
                "I believe in building things that matter — whether it's helping small businesses win contracts, crafting digital tools, investing in the next generation, or capturing the world from a drone's perspective."
              </p>
            </div>
          </FadeInSection>

          <div className="space-y-8">
            <FadeInSection delay={0.2}>
              <div className="flex items-start gap-4" data-testid="about-govcon">
                <div className="flex-shrink-0 w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center mt-1">
                  <Briefcase className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1" data-testid="about-govcon-title">Government Contract Advisor</h3>
                  <p className="text-muted-foreground leading-relaxed" data-testid="about-govcon-text">
                    I help small businesses navigate the complex world of federal procurement. From SAM.gov registration to proposal writing, I guide entrepreneurs toward their first — and next — government contract win.
                  </p>
                </div>
              </div>
            </FadeInSection>

            <FadeInSection delay={0.3}>
              <div className="flex items-start gap-4" data-testid="about-indie">
                <div className="flex-shrink-0 w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center mt-1">
                  <Sparkles className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1" data-testid="about-indie-title">Indie Hacker</h3>
                  <p className="text-muted-foreground leading-relaxed" data-testid="about-indie-text">
                    I build software tools and digital products as a solo entrepreneur. My focus is on creating practical solutions that solve real problems for real people — especially in the government contracting space.
                  </p>
                </div>
              </div>
            </FadeInSection>

            <FadeInSection delay={0.4}>
              <div className="flex items-start gap-4" data-testid="about-church">
                <div className="flex-shrink-0 w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center mt-1">
                  <Church className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1" data-testid="about-church-title">Church Youth Leader</h3>
                  <p className="text-muted-foreground leading-relaxed" data-testid="about-church-text">
                    Outside of business, I invest my time in mentoring young people. As a church youth leader, I help teenagers develop confidence, leadership skills, and a strong moral foundation for their futures.
                  </p>
                </div>
              </div>
            </FadeInSection>

            <FadeInSection delay={0.5}>
              <div className="flex items-start gap-4" data-testid="about-fpv">
                <div className="flex-shrink-0 w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center mt-1">
                  <Plane className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1" data-testid="about-fpv-title">FPV Drone Pilot</h3>
                  <p className="text-muted-foreground leading-relaxed" data-testid="about-fpv-text">
                    When I need to clear my head, I take to the skies. FPV drone flying is my creative outlet — a thrilling blend of technology, skill, and artistic expression. There's nothing quite like seeing the world from a new perspective.
                  </p>
                </div>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
        <div className="relative z-10 px-6" id="tools" data-testid="tools-section">
          <div className="max-w-5xl mx-auto">
            <FadeInSection>
              <div className="flex items-center gap-3 mb-4">
                <Wrench className="w-5 h-5 text-primary" />
                <span className="text-sm uppercase tracking-[0.2em] text-primary font-medium" data-testid="tools-label">What I'm Building</span>
              </div>
              <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4 tracking-tight" data-testid="tools-title">
                My <em className="font-normal text-primary">Tools</em>
              </h2>
              <p className="text-muted-foreground text-lg mb-16 max-w-2xl" data-testid="tools-description">
                Products I'm actively building to help entrepreneurs and small businesses succeed in government contracting.
              </p>
            </FadeInSection>

            <div className="grid md:grid-cols-3 gap-6">
              {tools.map((tool, index) => (
                <ScaleInSection key={tool.name} delay={index * 0.12}>
                  <a
                    href={tool.link}
                    className="group block glass-card rounded-md p-6 transition-opacity duration-300 hover-elevate"
                    data-testid={`tool-card-${index}`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-4">
                      <h3 className="font-semibold text-lg" data-testid={`tool-name-${index}`}>
                        {tool.name}
                      </h3>
                      <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex-shrink-0 mt-1" />
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-5" data-testid={`tool-description-${index}`}>
                      {tool.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {tool.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs font-normal" data-testid={`tool-tag-${tag.toLowerCase()}`}>
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </a>
                </ScaleInSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="free-tools" className="py-24 md:py-32 px-6" data-testid="free-tools-section">
        <div className="max-w-5xl mx-auto">
          <FadeInSection>
            <div className="flex items-center gap-3 mb-4">
              <Gift className="w-5 h-5 text-primary" />
              <span className="text-sm uppercase tracking-[0.2em] text-primary font-medium" data-testid="free-tools-label">Completely Free</span>
            </div>
            <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4 tracking-tight" data-testid="free-tools-title">
              Free <em className="font-normal text-primary">Resources</em>
            </h2>
            <p className="text-muted-foreground text-lg mb-16 max-w-2xl" data-testid="free-tools-description">
              Tools and templates I've created to help you get started — no strings attached.
            </p>
          </FadeInSection>

          <div className="space-y-4">
            {freeTools.map((tool, index) => (
              <SlideInSection key={tool.name} direction={index % 2 === 0 ? "left" : "right"} delay={index * 0.1}>
                <a
                  href={tool.link}
                  className="group flex items-center justify-between gap-6 glass-card rounded-md p-6 transition-opacity duration-300 hover-elevate"
                  data-testid={`free-tool-${index}`}
                >
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-lg mb-1" data-testid={`free-tool-name-${index}`}>
                      {tool.name}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed" data-testid={`free-tool-description-${index}`}>
                      {tool.description}
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <Badge variant="outline" className="text-xs" data-testid={`free-tool-badge-${index}`}>
                      Free
                    </Badge>
                  </div>
                </a>
              </SlideInSection>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
        <div className="relative z-10 px-6" id="books" data-testid="books-section">
          <div className="max-w-5xl mx-auto">
            <FadeInSection>
              <div className="flex items-center gap-3 mb-4">
                <BookOpen className="w-5 h-5 text-primary" />
                <span className="text-sm uppercase tracking-[0.2em] text-primary font-medium" data-testid="books-label">Knowledge Base</span>
              </div>
              <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4 tracking-tight" data-testid="books-title">
                Books & <em className="font-normal text-primary">Resources</em>
              </h2>
              <p className="text-muted-foreground text-lg mb-16 max-w-2xl" data-testid="books-description">
                Guides, books, and curated resources to accelerate your journey.
              </p>
            </FadeInSection>

            <div className="grid md:grid-cols-3 gap-6">
              {books.map((book, index) => (
                <ScaleInSection key={book.title} delay={index * 0.12}>
                  <a
                    href={book.link}
                    className="group block glass-card rounded-md p-6 transition-opacity duration-300 hover-elevate"
                    data-testid={`book-card-${index}`}
                  >
                    <div className="mb-4">
                      <Badge variant="secondary" className="text-xs font-normal mb-3" data-testid={`book-type-${index}`}>
                        {book.type}
                      </Badge>
                      <h3 className="font-serif font-semibold text-xl" data-testid={`book-title-${index}`}>
                        {book.title}
                      </h3>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed" data-testid={`book-description-${index}`}>
                      {book.description}
                    </p>
                    <div className="mt-5 flex items-center gap-2 text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300" data-testid={`book-link-${index}`}>
                      <span>Learn more</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </div>
                  </a>
                </ScaleInSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="py-24 md:py-32 px-6" data-testid="skills-section">
        <div className="max-w-3xl mx-auto text-center">
          <FadeInSection>
            <div className="flex items-center justify-center gap-3 mb-4">
              <Gamepad2 className="w-5 h-5 text-primary" />
              <span className="text-sm uppercase tracking-[0.2em] text-primary font-medium" data-testid="skills-label">What I Do</span>
            </div>
            <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4 tracking-tight" data-testid="skills-title">
              Skills & <em className="font-normal text-primary">Interests</em>
            </h2>
            <p className="text-muted-foreground text-lg mb-16 max-w-xl mx-auto" data-testid="skills-description">
              The intersection of my professional expertise and personal passions.
            </p>
          </FadeInSection>

          <FadeInSection delay={0.2}>
            <div className="flex flex-wrap justify-center gap-3" data-testid="skills-list">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Badge
                    variant="outline"
                    className="px-4 py-2 text-sm font-normal cursor-default"
                    data-testid={`skill-tag-${index}`}
                  >
                    {skill}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </FadeInSection>
        </div>
      </section>

      <section className="relative py-24 md:py-32 overflow-hidden" data-testid="cta-section">
        <div className="absolute inset-0 gradient-hero animate-gradient opacity-90" />
        <div className="absolute inset-0 gradient-mesh" />
        <div className="relative z-10 px-6 text-center">
          <FadeInSection>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight" data-testid="cta-title">
              Let's <em className="font-normal">Connect</em>
            </h2>
            <p className="text-white/70 text-lg mb-10 max-w-lg mx-auto" data-testid="cta-description">
              Whether you're looking for government contracting guidance, want to collaborate on a project, or just want to talk drones.
            </p>
          </FadeInSection>

          <FadeInSection delay={0.2}>
            <div className="flex items-center justify-center gap-6" data-testid="social-links">
              <a
                href="#"
                className="w-11 h-11 rounded-md bg-white/10 backdrop-blur-sm flex items-center justify-center text-white transition-opacity duration-300 hover:opacity-80"
                data-testid="social-github"
                aria-label="GitHub"
              >
                <SiGithub className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-11 h-11 rounded-md bg-white/10 backdrop-blur-sm flex items-center justify-center text-white transition-opacity duration-300 hover:opacity-80"
                data-testid="social-x"
                aria-label="X"
              >
                <SiX className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-11 h-11 rounded-md bg-white/10 backdrop-blur-sm flex items-center justify-center text-white transition-opacity duration-300 hover:opacity-80"
                data-testid="social-linkedin"
                aria-label="LinkedIn"
              >
                <SiLinkedin className="w-5 h-5" />
              </a>
            </div>
          </FadeInSection>
        </div>
      </section>

      <footer className="py-8 px-6 border-t border-border/50" data-testid="footer">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground" data-testid="footer-copyright">
            tiatun.com
          </p>
          <p className="text-xs text-muted-foreground/60" data-testid="footer-tagline">
            Built with purpose. Designed with care.
          </p>
        </div>
      </footer>
    </div>
  );
}
