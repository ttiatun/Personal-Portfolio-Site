import { useEffect, useRef, useState } from "react";
import { motion, useInView, useAnimation } from "framer-motion";
import { ChevronDown, ExternalLink, Wrench, BookOpen, Sparkles, Church, Plane, Sun, Moon, Globe, Rocket, Landmark, ArrowRight, ChevronDownIcon, Heart, Bot, Store, CreditCard, Palette, Code, Megaphone, Cpu, PenTool, Layers, DollarSign, Users, Video, Briefcase, FileText, Search, Zap, LayoutGrid, Image, BookOpenCheck, Frame, ShoppingBag, Activity } from "lucide-react";
import { SiGithub, SiX, SiLinkedin } from "react-icons/si";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/theme-provider";
import logoPath from "@assets/tiatun-final-hand-light_1772874567927.png";
import gblLogoPath from "@assets/GBL_Logo_Crop_2_1772885036876.png";
import neLogoPath from "@assets/Favicon_1772885136769.png";
import bkLogoPath from "@assets/BrandingKit_-_Black_Text_-_Edited_1772885189443.png";
import lbpLogoPath from "@assets/liberiabillpay_icon.png";
import ltdDevLogoPath from "@assets/Main_Logo_1775871418673.png";
import holyVerseLogoPath from "@assets/download_1775872108096.png";
import careRatingsLogoPath from "@assets/favicon_icon_1775872047238.png";
import stockBuddiesLogoPath from "@assets/logo-removebg-preview_2_1775872170142.jpeg";
import svgMixLogoPath from "@assets/svgmix_icon_1775872201572.png";
import karmaLogoPath from "@assets/Logo_1775872294596.png";
import mvpRecipesLogoPath from "@assets/icon_(1)_1775872317227.png";
import insightBibleLogoPath from "@assets/appstore_1775872429318.png";
import comingSoonKitLogoPath from "@assets/Comingsookit_Logo_(1)_1775872488777.jpg";
import aiColorsLogoPath from "@assets/thumnail_1775872553507.png";
import notionBrandingKitLogoPath from "@assets/Notion_Brandingkit_Logo_2_1775872657668.png";
import adzaLogoPath from "@assets/fav_1775916993679.png";
import liroLogoPath from "@assets/Undecided_Design_1775917084212.jpg";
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
    name: "Adza.io",
    description: "Adza displays ads that are highly relevant to your content. Contextual ads match the themes and topics of your website.",
    link: "https://adza.io",
    icon: null,
    logoSrc: adzaLogoPath,
    status: "SOLD" as const,
  },
  {
    name: "ComingSoonKit",
    description: "A comprehensive collection of over 150 customizable landing page templates designed to help you build anticipation and grow your audience before launching your product.",
    link: "https://comingsoonkit.com",
    icon: null,
    logoSrc: comingSoonKitLogoPath,
    status: "SOLD" as const,
  },
  {
    name: "Aicolors.co",
    description: "AI-powered color palette generator for designers and developers.",
    link: "https://aicolors.co",
    icon: null,
    logoSrc: aiColorsLogoPath,
    status: "SOLD" as const,
  },
  {
    name: "Liro.ai",
    description: "A privacy-first, uncensored AI image generator built for creators who demand full creative freedom.",
    link: "https://liro.ai",
    icon: null,
    logoSrc: liroLogoPath,
    status: "SOLD" as const,
  },
  {
    name: "Stockbuddies.co",
    description: "Motivational canvas artwork for entrepreneurs and investors.",
    link: "https://stockbuddies.co",
    icon: null,
    logoSrc: stockBuddiesLogoPath,
    status: "SOLD" as const,
  },
  {
    name: "GovBidLab",
    description: "Helping tech startups break into federal sales, win SBIR grants, and build the infrastructure to become the next govtech unicorn.",
    link: "https://govbidlab.com",
    icon: null,
    logoSrc: gblLogoPath,
    status: "LIVE" as const,
  },
  {
    name: "NotionExperts",
    description: "A curated marketplace connecting businesses with verified Notion consultants, vibe coders, and AI agent builders.",
    link: "https://notionexperts.com",
    icon: null,
    logoSrc: neLogoPath,
    status: "LIVE" as const,
  },
  {
    name: "HolyVerse.org",
    description: "A daily devotional app bringing you closer to God through daily scripture and reflection.",
    link: "https://holyverse.org",
    icon: null,
    logoSrc: holyVerseLogoPath,
    status: "LIVE" as const,
  },
  {
    name: "Karma.design",
    description: "With more than 1,000 wireframe blocks and 1,200 UI components, our fully customizable kits simplify your workflow and improve your designs.",
    link: "https://karma.design",
    icon: null,
    logoSrc: karmaLogoPath,
    status: "LIVE" as const,
  },
  {
    name: "MVPrecipes.com",
    description: "Stop writing lines of code. Build and test your MVP effortlessly with no-code tools.",
    link: "https://mvprecipes.com",
    icon: null,
    logoSrc: mvpRecipesLogoPath,
    status: "LIVE" as const,
    note: "Update coming soon",
  },
  {
    name: "NotionBrandingKit",
    description: "Your complete blueprint to brand building — templates, guides, and frameworks inside Notion.",
    link: "https://notionbrandingkit.com",
    icon: null,
    logoSrc: notionBrandingKitLogoPath,
    status: "LIVE" as const,
    note: "Update coming soon",
  },
  {
    name: "UEI Lookup Tool",
    description: "Free UEI lookup tool for government contractors — part of the GovBidLab suite.",
    link: "https://govbidlab.com/tools/uei-lookup",
    icon: Search,
    status: "LIVE" as const,
  },
  {
    name: "BrandingKit.io",
    description: "A SaaS design and marketing platform that helps founders build professional brand identities in 12 guided steps.",
    link: "https://brandingkit.io",
    icon: null,
    logoSrc: bkLogoPath,
    status: "BUILDING" as const,
  },
  {
    name: "TheCareRatings",
    description: "Transparent ratings data on senior care facilities across America.",
    link: "https://thecareratings.com",
    icon: null,
    logoSrc: careRatingsLogoPath,
    status: "BUILDING" as const,
  },
  {
    name: "ltd.dev",
    description: "Get lifetime deals on early startup products, in exchange for beta testing and giving them feedback.",
    link: "https://ltd.dev",
    icon: null,
    logoSrc: ltdDevLogoPath,
    status: "PLANNING" as const,
  },
  {
    name: "LiberiaBillPay",
    description: "A bill payment and financial services app built for the Liberian diaspora — making it easy to pay utilities and send money back home.",
    link: "https://paybillsliberia.tiatun.com/",
    icon: null,
    logoSrc: lbpLogoPath,
    status: "PLANNING" as const,
  },
  {
    name: "Svgmix.com",
    description: "Collection of over 300,000+ logos and SVG assets for designers and developers.",
    link: "https://svgmix.com",
    icon: null,
    logoSrc: svgMixLogoPath,
    status: "DISCONTINUED" as const,
  },
  {
    name: "InsightBible",
    description: "AI-powered Bible app for personalized scripture study and insights.",
    link: "#",
    icon: null,
    logoSrc: insightBibleLogoPath,
    status: "PAUSED" as const,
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
  { label: "Government Contracting", icon: Landmark },
  { label: "Federal Procurement", icon: Search },
  { label: "Proposal Writing", icon: FileText },
  { label: "Software Development", icon: Code },
  { label: "Vibe Coding", icon: Zap },
  { label: "Indie Hacking", icon: Rocket },
  { label: "Product Building", icon: Layers },
  { label: "AI Agents", icon: Bot },
  { label: "AI Tools & Automation", icon: Cpu },
  { label: "Marketing Automation", icon: Megaphone },
  { label: "Notion", icon: LayoutGrid },
  { label: "Design & Figma", icon: PenTool },
  { label: "Youth Leadership", icon: Church },
  { label: "FPV Drone Piloting", icon: Plane },
  { label: "Community Building", icon: Users },
  { label: "Revenue Strategy", icon: DollarSign },
  { label: "Small Business Dev", icon: Briefcase },
  { label: "Content Creation", icon: Video },
  { label: "Public Speaking", icon: Globe },
  { label: "SaaS Building", icon: Sparkles },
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
              <p className="text-base md:text-lg leading-relaxed text-muted-foreground" data-testid="about-origin-text">
                I was born in exile during the Liberian Civil War. My parents were refugees. We survived, we moved, and eventually I made it to the United States in 2014 — with ambition and a point to prove.
              </p>
            </FadeInSection>

            <FadeInSection delay={0.15}>
              <p className="text-base md:text-lg leading-relaxed text-muted-foreground" data-testid="about-adza-text">
                I launched my first company, <a href="https://adza.io" target="_blank" rel="noopener noreferrer" className="text-foreground font-semibold underline decoration-primary/40 underline-offset-2 transition-opacity duration-300 hover:opacity-70">Adza.io</a>, a digital ad server platform, and sold it within a year. After that exit, I turned my attention to digital media — studying how brands grow, how audiences are built, and how technology is reshaping every industry it touches. That season sharpened me. It's where I developed a deep expertise in <strong className="text-foreground font-semibold">AI</strong>, eventually building complex custom agents for clients across industries — and realizing there was a massive gap in the market for verified, elite-level AI and automation talent.
              </p>
            </FadeInSection>

            <FadeInSection delay={0.2}>
              <p className="text-base md:text-lg leading-relaxed text-muted-foreground" data-testid="about-products-text">
                That's why I built <a href="https://notionexperts.com" target="_blank" rel="noopener noreferrer" className="text-foreground font-semibold underline decoration-primary/40 underline-offset-2 transition-opacity duration-300 hover:opacity-70">NotionExperts.com</a> — a curated marketplace connecting businesses with verified Notion consultants, vibe coders, and AI agent builders. I also run <a href="https://brandingkit.io" target="_blank" rel="noopener noreferrer" className="text-foreground font-semibold underline decoration-primary/40 underline-offset-2 transition-opacity duration-300 hover:opacity-70">BrandingKit.io</a>, a SaaS design and marketing platform that helps founders build professional brand identities in 12 guided steps. Both are tools I built because I needed them and the market didn't have them.
              </p>
            </FadeInSection>

            <FadeInSection delay={0.25}>
              <p className="text-base md:text-lg leading-relaxed text-muted-foreground" data-testid="about-govbidlab-text">
                My most focused work right now is <a href="https://govbidlab.com" target="_blank" rel="noopener noreferrer" className="text-foreground font-semibold underline decoration-primary/40 underline-offset-2 transition-opacity duration-300 hover:opacity-70">GovBidLab</a>. The federal government spends hundreds of billions of dollars a year on technology — and most innovative tech startups never see a dollar of it because they don't know how to play the game. I built GovBidLab specifically to change that. I help tech startups break into federal sales, win SBIR grants, and build the infrastructure to become the next govtech unicorn. This isn't general contracting advice — it's a focused, strategic practice for founders who are ready to add the government as a serious revenue channel.
              </p>
            </FadeInSection>

            <FadeInSection delay={0.3}>
              <p className="text-base md:text-lg leading-relaxed text-muted-foreground" data-testid="about-personal-text">
                I'm also a <a href="https://holyverse.org" target="_blank" rel="noopener noreferrer" className="text-foreground font-semibold underline decoration-primary/40 underline-offset-2 transition-opacity duration-300 hover:opacity-70">church youth leader</a> of 15+ years, an <strong className="text-foreground font-semibold">FPV drone pilot</strong>, and someone who believes the best way to live is to build things that matter.
              </p>
            </FadeInSection>

            <FadeInSection delay={0.35}>
              <p className="text-base md:text-lg leading-relaxed text-foreground font-semibold" data-testid="about-closing-text">
                I'm on my way to the billionaire club. If you've got the work ethic to match your vision, follow along.
              </p>
            </FadeInSection>
          </div>

          <FadeInSection delay={0.4}>
            <div className="mt-10 flex flex-wrap gap-3" data-testid="identity-tags">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border/60 text-sm text-muted-foreground" data-testid="tag-govcon">
                <Landmark className="w-3.5 h-3.5 text-primary/70" /> Gov Contract Advisor
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border/60 text-sm text-muted-foreground" data-testid="tag-ai">
                <Bot className="w-3.5 h-3.5 text-primary/70" /> AI Agency Expert
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border/60 text-sm text-muted-foreground" data-testid="tag-indie">
                <Sparkles className="w-3.5 h-3.5 text-primary/70" /> Indie Hacker
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border/60 text-sm text-muted-foreground" data-testid="tag-marketplace">
                <Store className="w-3.5 h-3.5 text-primary/70" /> Marketplace Builder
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
            <h2 className="font-serif text-3xl md:text-4xl font-normal mb-6 tracking-tight leading-snug" data-testid="tools-title">
              What I'm building.
            </h2>
            <p className="text-muted-foreground text-base md:text-lg mb-16 max-w-2xl" data-testid="tools-subtitle">I've launched over 60 products—some sold, some still growing, and a few that didn't make it. My most notable:</p>
          </FadeInSection>

          <div className="grid md:grid-cols-3 gap-5">
            {tools.map((tool, index) => {
              const IconComponent = tool.icon;
              return (
                <ScaleInSection key={tool.name} delay={index * 0.1}>
                  <a
                    href={tool.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block rounded-xl border border-border/40 bg-card/50 dark:bg-card/30 p-6 transition-opacity duration-300 hover-elevate h-full"
                    data-testid={`tool-card-${index}`}
                  >
                    <div className="flex items-start justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center overflow-hidden">
                        {tool.logoSrc ? (
                          <img src={tool.logoSrc} alt={tool.name} className="w-8 h-8 object-contain" />
                        ) : IconComponent ? (
                          <IconComponent className="w-5 h-5 text-primary" />
                        ) : null}
                      </div>
                      <ExternalLink className="w-4 h-4 text-muted-foreground/40 group-hover:text-muted-foreground transition-colors duration-300 mt-1" />
                    </div>
                    <h3 className="font-bold text-lg mb-2" data-testid={`tool-name-${index}`}>
                      {tool.name}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-5" data-testid={`tool-description-${index}`}>
                      {tool.description}
                    </p>
                    <div className="mt-auto flex items-center gap-3">
                      <span className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider ${
                        tool.status === "SOLD" ? "text-purple-400" :
                        tool.status === "LIVE" ? "text-emerald-500" :
                        tool.status === "BUILDING" ? "text-amber-500" :
                        tool.status === "PLANNING" ? "text-blue-400" :
                        tool.status === "PAUSED" ? "text-slate-400" :
                        "text-red-400/70"
                      }`} data-testid={`tool-status-${index}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          tool.status === "SOLD" ? "bg-purple-400" :
                          tool.status === "LIVE" ? "bg-emerald-500" :
                          tool.status === "BUILDING" ? "bg-amber-500" :
                          tool.status === "PLANNING" ? "bg-blue-400" :
                          tool.status === "PAUSED" ? "bg-slate-400" :
                          "bg-red-400/70"
                        }`} />
                        {tool.status}
                      </span>
                      {tool.note && (
                        <span className="text-[10px] text-muted-foreground/50 italic">{tool.note}</span>
                      )}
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
        <div className="max-w-4xl mx-auto">
          <FadeInSection>
            <span className="text-xs uppercase tracking-[0.25em] text-primary font-semibold mb-5 block" data-testid="skills-label">Skills & Interests</span>
            <h2 className="font-serif text-3xl md:text-4xl font-normal mb-16 tracking-tight leading-snug" data-testid="skills-title">
              What I bring to the table.
            </h2>
          </FadeInSection>

          <FadeInSection delay={0.15}>
            <div className="flex flex-wrap gap-3" data-testid="skills-list">
              {skills.map((skill, index) => {
                const SkillIcon = skill.icon;
                return (
                  <motion.div
                    key={skill.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.03, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-border/60 text-sm text-muted-foreground cursor-default"
                      data-testid={`skill-tag-${index}`}
                    >
                      <SkillIcon className="w-3.5 h-3.5 text-primary/70" />
                      {skill.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </FadeInSection>
        </div>
      </section>
      <footer className="bg-[#0a0a0a] text-white" data-testid="footer">
        <div id="contact" className="px-6 pt-20 md:pt-28 pb-20" data-testid="contact-form-section">
          <div className="max-w-3xl mx-auto">
            <FadeInSection>
              <span className="text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold mb-5 block" data-testid="contact-label">Let's Work Together</span>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-normal text-white mb-4 tracking-tight leading-snug" data-testid="contact-heading">
                Ready to win your first government contract?
              </h2>
              <p className="text-white/50 text-base md:text-lg mb-14 max-w-2xl" data-testid="contact-subtitle">
                Whether you're just starting out or looking to scale your contracting business, I'm here to help. Need a custom AI agent for your business? I can do that too.
              </p>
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
        <div className="border-t border-white/10 px-6 py-6">
          <div className="w-full flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/30 text-xs inline-flex items-center gap-1" data-testid="footer-copyright">
              &copy; {new Date().getFullYear()} Watch Digital Media. Made with <Heart className="w-3 h-3 text-red-500 fill-red-500 inline" /> in <a href="https://replit.com/refer/watchdigital" target="_blank" rel="noopener noreferrer" className="underline transition-opacity duration-300 hover:opacity-70">Replit</a>.
            </p>
            <div className="flex items-center gap-5" data-testid="footer-social">
              <a href="#" className="text-white/30 transition-opacity duration-300 hover:opacity-70" data-testid="social-linkedin" aria-label="LinkedIn">
                <SiLinkedin className="w-4 h-4" />
              </a>
              <a href="#" className="text-white/30 transition-opacity duration-300 hover:opacity-70" data-testid="social-x" aria-label="X">
                <SiX className="w-4 h-4" />
              </a>
              <a href="#" className="text-white/30 transition-opacity duration-300 hover:opacity-70" data-testid="social-github" aria-label="GitHub">
                <SiGithub className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
