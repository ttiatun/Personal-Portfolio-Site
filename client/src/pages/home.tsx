import { useEffect, useRef } from "react";
import { motion, useInView, useAnimation } from "framer-motion";
import { ChevronDown, ExternalLink, Wrench, Gift, BookOpen, Sparkles, Briefcase, Church, Gamepad2, Plane, Sun, Moon, Globe, Rocket, Landmark, ArrowRight } from "lucide-react";
import { SiGithub, SiX, SiLinkedin } from "react-icons/si";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/theme-provider";
import logoPath from "@assets/tiatun-final-hand-light_1772874567927.png";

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


export default function Home() {
  const { theme, toggleTheme } = useTheme();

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

        <div className="absolute inset-0 manus-bg" />
        <div className="absolute inset-0 manus-blob manus-blob-1" />
        <div className="absolute inset-0 manus-blob manus-blob-2" />
        <div className="absolute inset-0 manus-blob manus-blob-3" />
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
            <h2 className="font-serif text-3xl md:text-5xl font-bold mb-12 tracking-tight" data-testid="about-title">
              About <em className="font-normal text-primary">Me</em>
            </h2>
          </FadeInSection>

          <FadeInSection delay={0.15}>
            <div className="border-l-2 border-primary/30 pl-6 md:pl-8 mb-12" data-testid="about-quote">
              <p className="font-serif text-lg md:text-xl italic text-muted-foreground leading-relaxed">
                "Let me be straight with you: I didn't grow up with a blueprint for success. I was born in exile in the Ivory Coast during the Liberian Civil War. My parents were refugees. My dad — a Ph.D. and demographer — started a school for refugee children in a country where he didn't even speak the language. That's the DNA I come from."
              </p>
            </div>
          </FadeInSection>

          <FadeInSection delay={0.2}>
            <div className="mb-12" data-testid="about-origin">
              <p className="text-muted-foreground leading-relaxed mb-4" data-testid="about-origin-text-1">
                When we moved back to Liberia, another civil war broke out. I was old enough to remember it. I remember 50 people taking shelter in our home, escaping the violence outside. I remember seeing things a child should never see. And then we came to America — starting over with nothing but grit, faith, and the mindset that nobody was going to hand us anything.
              </p>
              <p className="text-foreground font-semibold text-lg" data-testid="about-origin-text-2">
                That background didn't break me. It built me.
              </p>
            </div>
          </FadeInSection>

          <div className="space-y-8">
            <FadeInSection delay={0.25}>
              <div className="flex items-start gap-4" data-testid="about-entrepreneur">
                <div className="flex-shrink-0 w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center mt-1">
                  <Rocket className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1" data-testid="about-entrepreneur-title">Tech Entrepreneur</h3>
                  <p className="text-muted-foreground leading-relaxed" data-testid="about-entrepreneur-text">
                    My first company, Adza.io, was a digital ad server platform I launched in 2014. I sold it a year later. Since then, I've been in the business of building — buying and selling online businesses on Flippa, launching products, and chasing the next big idea. In 2023, I acquired an app called Insight Bible for $4,600, built a custom AI language model called Pastor AI on top of it, and hit 2,500 organic downloads within months. I didn't have investors. I funded it myself. That's how I move.
                  </p>
                </div>
              </div>
            </FadeInSection>

            <FadeInSection delay={0.3}>
              <div className="flex items-start gap-4" data-testid="about-govcon">
                <div className="flex-shrink-0 w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center mt-1">
                  <Landmark className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1" data-testid="about-govcon-title">Government Contract Advisor</h3>
                  <p className="text-muted-foreground leading-relaxed" data-testid="about-govcon-text">
                    The U.S. federal government spends over $773 billion a year on goods and services — and most small businesses have no idea how to get a piece of it. I built GovBidLab to change that. I'm a certified government contracting advisor trained by former procurement officer Lt. Col. Richard C. Howard (ret.), and I help small businesses build a clear, repeatable plan to win federal contracts — before the RFP ever drops. We've helped 30+ clients and the list is growing.
                  </p>
                </div>
              </div>
            </FadeInSection>

            <FadeInSection delay={0.35}>
              <div className="flex items-start gap-4" data-testid="about-church">
                <div className="flex-shrink-0 w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center mt-1">
                  <Church className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1" data-testid="about-church-title">Church Youth Leader</h3>
                  <p className="text-muted-foreground leading-relaxed" data-testid="about-church-text">
                    For over 15 years, I've been deeply involved in ministry — as a youth leader, church administrator, worship coordinator, and IT specialist. I have connections with church communities across the U.S., West Africa, and the Caribbean. Pouring into young people is one of the most important things I do. It keeps me grounded. It reminds me that the hustle isn't just about money — it's about legacy.
                  </p>
                </div>
              </div>
            </FadeInSection>

            <FadeInSection delay={0.4}>
              <div className="flex items-start gap-4" data-testid="about-fpv">
                <div className="flex-shrink-0 w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center mt-1">
                  <Plane className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1" data-testid="about-fpv-title">FPV Drone Pilot</h3>
                  <p className="text-muted-foreground leading-relaxed" data-testid="about-fpv-text">
                    When I need to clear my head, I strap on a pair of goggles and fly. First-person view drone racing is part hobby, part obsession — there's nothing quite like the rush of flying at 80mph from a first-person perspective. It's the closest thing to being a superhero that exists right now. And honestly, it's a great reminder that the best things in life require skill, practice, and a little bit of fearlessness.
                  </p>
                </div>
              </div>
            </FadeInSection>
          </div>

          <FadeInSection delay={0.45}>
            <div className="mt-16 pt-12 border-t border-border/50" data-testid="about-cta">
              <h3 className="font-serif text-xl md:text-2xl font-semibold mb-3" data-testid="about-why-title">So why follow me?</h3>
              <p className="text-muted-foreground leading-relaxed mb-4" data-testid="about-why-text">
                Because I'm not here to pretend I have it all figured out. I'm on the journey — building businesses, helping others win, serving my community, and working toward something bigger than myself. If you've got a hustler's mentality, a hard-work ethic, and a vision that people around you don't quite understand yet — you're in the right place.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4" data-testid="about-billionaire-text">
                The billionaire club isn't a destination. It's a standard of thinking. And I'm inviting you to think that way with me.
              </p>
              <p className="text-foreground font-semibold text-lg" data-testid="about-welcome-text">
                Welcome to tiatun.com. Let's build.
              </p>
            </div>
          </FadeInSection>

          <FadeInSection delay={0.5}>
            <div className="mt-10 flex flex-wrap gap-3" data-testid="identity-tags">
              <Badge variant="secondary" className="px-4 py-2 text-sm font-normal flex items-center gap-2" data-testid="tag-govcon">
                <Landmark className="w-3.5 h-3.5" /> Gov Contract Advisor
              </Badge>
              <Badge variant="secondary" className="px-4 py-2 text-sm font-normal flex items-center gap-2" data-testid="tag-indie">
                <Sparkles className="w-3.5 h-3.5" /> Indie Hacker
              </Badge>
              <Badge variant="secondary" className="px-4 py-2 text-sm font-normal flex items-center gap-2" data-testid="tag-youth">
                <Church className="w-3.5 h-3.5" /> Youth Leader
              </Badge>
              <Badge variant="secondary" className="px-4 py-2 text-sm font-normal flex items-center gap-2" data-testid="tag-fpv">
                <Plane className="w-3.5 h-3.5" /> FPV Pilot
              </Badge>
              <Badge variant="secondary" className="px-4 py-2 text-sm font-normal flex items-center gap-2" data-testid="tag-liberian">
                <Globe className="w-3.5 h-3.5" /> Liberian-American
              </Badge>
              <Badge variant="secondary" className="px-4 py-2 text-sm font-normal flex items-center gap-2" data-testid="tag-entrepreneur">
                <Rocket className="w-3.5 h-3.5" /> Serial Entrepreneur
              </Badge>
            </div>
          </FadeInSection>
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

      <footer className="bg-[#0a0a0a] text-white" data-testid="footer">
        <div className="px-6 pt-24 md:pt-32 pb-16" data-testid="cta-section">
          <div className="max-w-5xl mx-auto text-center">
            <FadeInSection>
              <p className="font-serif text-2xl md:text-4xl lg:text-5xl font-light text-white/80 leading-tight tracking-tight mb-12 md:mb-16" data-testid="cta-title">
                Ready to take your business to the next level?
              </p>
            </FadeInSection>

            <FadeInSection delay={0.15}>
              <a
                href="#"
                className="group inline-flex items-center gap-4 transition-opacity duration-300 hover:opacity-80"
                data-testid="button-cta-work"
              >
                <span className="font-serif text-3xl md:text-5xl lg:text-6xl font-light text-white border border-white/20 rounded-full px-10 md:px-16 py-4 md:py-6">
                  Let's Work Together
                </span>
                <span className="flex-shrink-0 w-14 h-14 md:w-20 md:h-20 rounded-full border border-white/20 flex items-center justify-center">
                  <ArrowRight className="w-6 h-6 md:w-8 md:h-8 text-white" />
                </span>
              </a>
            </FadeInSection>
          </div>
        </div>

        <div className="border-t border-white/10 px-6 py-10">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8">
            <div data-testid="footer-about">
              <p className="text-white/60 text-sm leading-relaxed mb-4">
                Entrepreneur, government contract advisor, and builder connecting the dots between tech, business, and community.
              </p>
              <p className="text-white/40 text-xs" data-testid="footer-copyright">
                &copy; {new Date().getFullYear()} tiatun.com. All rights reserved.
              </p>
            </div>

            <div data-testid="footer-contact">
              <a
                href="#"
                className="inline-block text-sm border border-white/20 rounded-full px-5 py-2 text-white transition-opacity duration-300 hover:opacity-70 mb-4"
                data-testid="button-start-project"
              >
                Start a project
              </a>
              <p className="text-white/40 text-xs mb-1">Or get in touch via</p>
              <a href="mailto:hello@tiatun.com" className="text-white/60 text-sm transition-opacity duration-300 hover:opacity-70" data-testid="footer-email">
                hello@tiatun.com
              </a>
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
