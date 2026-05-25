import { motion, useScroll, useSpring } from "motion/react";
import { Helmet } from "react-helmet-async";
import { Cpu, Settings, Layers, Users, CheckCircle2, Sparkles, Globe, Terminal, Twitter, Github, Linkedin, ArrowRight } from "lucide-react";
import Header from "./components/Header";
import PricingSection from "./components/PricingSection";
import TestimonialCarousel from "./components/TestimonialCarousel";
import FAQSection from "./components/FAQSection";
import ContactForm from "./components/ContactForm";
import { WHY_SPHERE_ITEMS, FORGING_FUTURE_BULLETS, AI_SOLUTIONS_ITEMS } from "./constant";
import { ReactNode } from "react";

// Reusable Scroll Reveal Wrapper
interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
}

function ScrollReveal({ children, delay = 0, direction = "up" }: ScrollRevealProps) {
  const getOffset = () => {
    switch (direction) {
      case "up": return { y: 40 };
      case "down": return { y: -40 };
      case "left": return { x: 45 };
      case "right": return { x: -45 };
      default: return {};
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...getOffset() }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

// Container Animation Variants for staggering
const containerStagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1
    }
  }
};

const cardStaggerItem = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }
  }
};

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const handleScrollTo = (id: string) => {
    if (id === "hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80; // Offset for header height
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  // Icon selector helper
  const renderIcon = (iconName: string, className = "w-6 h-6 text-purple-400") => {
    switch (iconName) {
      case "Cpu": return <Cpu className={className} />;
      case "Settings": return <Settings className={className} />;
      case "Layers": return <Layers className={className} />;
      case "Users": return <Users className={className} />;
      case "Sparkles": return <Sparkles className={className} />;
      case "Globe": return <Globe className={className} />;
      case "Terminal": return <Terminal className={className} />;
      default: return <Settings className={className} />;
    }
  };

  return (
    <div className="relative min-h-screen bg-[#000000] text-white font-sans selection:bg-purple-500/30 selection:text-white overflow-x-hidden">
      
      <Helmet>
        <title>Sphere | Startups Services</title>
        <meta name="description" content="Integrate custom AI Avatars, deep learning models, and state-of-the-art virtual agents with extreme precision. Custom solutions for hyper-growth startups." />
        <meta name="keywords" content="AI Avatars, Virtual Influencers, Startups Services, Deep Learning, SPHERE, Next-Gen AI" />
        <meta name="author" content="SPHERE Systems" />

        {/* Facebook Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://sphere.ai/" />
        <meta property="og:title" content="Sphere | Startups Services" />
        <meta property="og:description" content="Integrate custom AI Avatars, deep learning models, and state-of-the-art virtual agents with extreme precision. Custom solutions for hyper-growth startups." />
        <meta property="og:image" content="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&h=630&q=80" />

        {/* Twitter Card */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://sphere.ai/" />
        <meta property="twitter:title" content="Sphere | Startups Services" />
        <meta property="twitter:description" content="Integrate custom AI Avatars, deep learning models, and state-of-the-art virtual agents with extreme precision. Custom solutions for hyper-growth startups." />
        <meta property="twitter:image" content="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&h=630&q=80" />
      </Helmet>

      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-purple-500 via-violet-600 to-indigo-600 origin-left z-50"
        style={{ scaleX }}
      />

      {/* Header Sticky Layout */}
      <Header onScrollTo={handleScrollTo} />

      {/* Hero / Hero Section  */}
      <section id="hero" className="relative h-[95vh] min-h-[650px] w-full flex items-center justify-center overflow-hidden py-12">
        {/* Dynamic Glowing Purple Sphere radial gradient underneath title block */}
        <div className="absolute inset-x-0 top-0 h-full w-full bg-[#000000] z-0" />
        
        {/* The Glow Halo Sphere itself */}
        <motion.div
          animate={{
            scale: [0.95, 1.05, 0.98, 1.03, 0.95],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute w-[440px] h-[440px] md:w-[700px] md:h-[700px] rounded-full bg-gradient-to-br from-[#7c3aed]/40 via-[#d946ef]/20 to-transparent filter blur-[100px] md:blur-[135px] pointer-events-none z-10"
        />

        {/* Ambient Grid overlay patterns */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-950/20 via-black to-black opacity-90 z-20" />

        <div className="max-w-7xl mx-auto px-6 relative z-30 text-center flex flex-col items-center justify-center">
          {/* Top Tag badge label */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full mb-8 backdrop-blur-sm"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-ping"></span>
            <span className="font-display text-[10px] md:text-xs tracking-widest uppercase text-zinc-300 font-medium">
              NEXT GEN SOFTWARE LABS
            </span>
          </motion.div>

          {/* Majestic Uppercase visual Display Header */}
          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-orbitron font-extrabold text-6xl sm:text-7xl md:text-9xl tracking-[0.18em] text-white pl-[0.18em] uppercase drop-shadow-[0_0_30px_rgba(168,85,247,0.3)] mb-4"
          >
            SPHERE
          </motion.h1>

          {/* Subtag Line with Diamonds */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex items-center justify-center space-x-3 text-zinc-400 font-display text-sm md:text-xl font-light tracking-[0.15em] uppercase mb-12"
          >
            <span>Just Idea</span>
            <span className="text-purple-500">◆</span>
            <span>One Thinking</span>
          </motion.div>

          {/* Primary CTA button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <button
              onClick={() => handleScrollTo("contact")}
              className="group relative px-8 py-4 bg-gradient-to-r from-[#8b5cf6] to-[#6366f1] text-white font-display text-xs tracking-widest uppercase font-bold rounded-full shadow-[0_0_35px_rgba(139,92,246,0.4)] hover:shadow-[0_0_50px_rgba(139,92,246,0.6)] transition-all duration-300 overflow-hidden cursor-pointer"
            >
              <span className="relative z-10 flex items-center space-x-2">
                <span>Get Started</span>
                <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform duration-200" />
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-[#a78bfa] to-[#818cf8] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          </motion.div>
        </div>

        {/* Scroll down indicator line */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 hidden sm:flex flex-col items-center space-y-2 pointer-events-none opacity-55">
          <span className="font-display text-[9px] tracking-widest uppercase text-zinc-500">Scroll Down</span>
          <div className="w-[1.5px] h-10 bg-gradient-to-b from-purple-500 to-transparent" />
        </div>
      </section>

      {/* WHY SPHERE Section */}
      <section id="features" className="py-24 sm:py-32 px-6 border-t border-zinc-900/50 bg-[#000000] relative">
        
        <div className="max-w-7xl mx-auto relative z-10">
          
          {/* Feature Header block */}
          <div className="text-center max-w-3xl mx-auto mb-20 sm:mb-24">
            <ScrollReveal direction="up">
              <h2 className="font-orbitron text-xl sm:text-2xl font-bold tracking-[0.25em] text-purple-400 uppercase mb-4">
                WHY SPHERE?
              </h2>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.15}>
              <p className="font-display text-2xl sm:text-4xl text-white font-medium tracking-tight leading-tight">
                We transform complex challenges into intelligent, elegant software solutions.
              </p>
            </ScrollReveal>
          </div>

          {/* Staggered Grid of 4 features */}
          <motion.div 
            variants={containerStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-120px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
          >
            {WHY_SPHERE_ITEMS.map((item) => (
              <motion.div
                key={item.id}
                variants={cardStaggerItem}
                className="bg-zinc-900/40 border border-zinc-800 hover:border-purple-500/40 p-8 rounded-3xl flex flex-col items-start text-left space-y-5 transition-all duration-300 hover:bg-[#06040a]/80 shadow-[0_0_15px_rgba(168,85,247,0.12)] hover:shadow-[0_0_25px_rgba(168,85,247,0.3)] group relative overflow-hidden"
              >
                {/* Glowing subtle item highlight hover overlay */}
                <div className="absolute -inset-1 bg-gradient-to-tr from-purple-600/5 via-violet-600/0 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                {/* Styled icon badge */}
                <div className="p-3 bg-zinc-900/50 border border-zinc-800 rounded-xl group-hover:bg-purple-500/10 group-hover:border-purple-500/20 transition-all duration-300">
                  {renderIcon(item.iconName)}
                </div>

                <h3 className="font-display font-bold text-white text-lg group-hover:text-purple-300 transition-colors duration-200">
                  {item.title}
                </h3>
                
                <p className="font-sans text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FORGING THE FUTURE Section with AI Core */}
      <section id="about" className="py-24 sm:py-32 px-6 bg-black relative tech-grid-container">
        {/* Tech Grid & Scanning laser line */}
        <div className="tech-grid-bg" />
        <div className="tech-laser-line tech-laser-line-delayed-1" />
        
        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Glowing Interactive AI Core Sphere */}
          <div className="flex justify-center relative items-center">
            {/* Background Gradient Eclipse */}
            <div className="absolute w-[300px] h-[300px] rounded-full bg-purple-600/20 filter blur-[90px]" />
            
            <ScrollReveal direction="left">
              <div className="relative w-72 h-72 sm:w-[400px] sm:h-[400px] flex items-center justify-center">
                {/* Tech revolving circles */}
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                  className="absolute w-full h-full rounded-full border border-dashed border-purple-500/20"
                />
                
                <motion.div 
                  animate={{ rotate: -360 }}
                  transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                  className="absolute w-5/6 h-5/6 rounded-full border border-double border-indigo-500/15"
                />

                <motion.div 
                  animate={{ rotate: 180 }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  className="absolute w-4/5 h-4/5 rounded-full border border-dotted border-purple-400/25"
                />

                {/* Heart/Core sphere element */}
                <motion.div 
                  animate={{ scale: [1, 1.05, 0.98, 1.04, 1] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute w-[68%] h-[68%] rounded-full bg-gradient-to-tr from-[#12072b] via-[#4c1d95] to-[#1e1b4b] flex items-center justify-center shadow-[0_0_60px_rgba(168,85,247,0.35)] border border-purple-500/20"
                >
                  {/* Glowing core animation element overlay */}
                  <div className="absolute inset-0 rounded-full bg-radial-gradient from-purple-500/10 to-transparent pointer-events-none" />

                  <span className="font-orbitron text-white text-xl sm:text-2xl font-black tracking-[0.25em] relative z-10 pl-[0.25em] drop-shadow-[0_0_12px_rgba(255,255,255,0.4)]">
                    AI CORE
                  </span>
                </motion.div>

                {/* Floating Card Decoration (Elegant Dark Asset) */}
                <div className="absolute bottom-[-10px] left-[-20px] sm:bottom-4 sm:left-4 bg-zinc-900/90 backdrop-blur-md border border-zinc-700/50 p-4 rounded-2xl shadow-2xl z-30 transition-all hover:scale-105 duration-300">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div className="text-left">
                      <div className="text-[10px] text-zinc-500 font-medium uppercase tracking-wider">Uptime Global</div>
                      <div className="text-base font-bold text-white font-orbitron">99.998%</div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Text Information & Bullet Lists */}
          <div className="space-y-8 text-left">
            <ScrollReveal direction="up">
              <h2 className="font-orbitron text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white uppercase">
                FORGING THE <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">
                  FUTURE OF SOFTWARE
                </span>
              </h2>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.15}>
              <p className="font-sans text-sm sm:text-base text-zinc-400 leading-relaxed font-light">
                We are a collective of pioneers—engineers, visionaries, and creators—united by a singular mission: to harness the transformative power of Artificial Intelligence and build the next generation of intelligent software.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.25}>
              <p className="font-sans text-sm sm:text-base text-zinc-400 leading-relaxed font-light">
                At Sphere, we don't just write code; we architect intelligent systems that learn, adapt, and solve complex problems. We believe in creating technology that is not only powerful but also intuitive and accessible.
              </p>
            </ScrollReveal>

            {/* Checklist elements */}
            <ul className="space-y-4 pt-4 border-t border-zinc-900">
              {FORGING_FUTURE_BULLETS.map((bullet, index) => (
                <ScrollReveal key={index} direction="up" delay={0.3 + index * 0.1}>
                  <li className="flex items-start">
                    <div className="mt-1 mr-3 rounded-full bg-purple-500/10 border border-purple-500/20 p-1 flex items-center justify-center shrink-0">
                      <CheckCircle2 size={14} className="text-purple-400" />
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-white text-sm tracking-wide">
                        {bullet.title}
                      </h4>
                      <p className="font-sans text-xs text-zinc-400 font-light mt-0.5">
                        {bullet.description}
                      </p>
                    </div>
                  </li>
                </ScrollReveal>
              ))}
            </ul>
          </div>

        </div>
      </section>

      {/* AIPOWERED SOLUTIONS Section */}
      <section id="solutions" className="py-24 sm:py-32 px-6 bg-[#000000] relative border-t border-zinc-900/50">
        
        <div className="max-w-7xl mx-auto relative z-10">

          {/* Header Description block */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <ScrollReveal direction="up">
              <h2 className="font-orbitron text-xl sm:text-2xl font-bold tracking-[0.25em] text-purple-400 uppercase mb-4">
                AI-POWERED SOLUTIONS
              </h2>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.15}>
              <p className="font-display text-2xl sm:text-4xl text-white font-medium tracking-tight">
                We engineer intelligent entities and systems that redefine digital interaction. Explore our core services designed for the new era of AI.
              </p>
            </ScrollReveal>
          </div>

          {/* Staggered Solutions list */}
          <motion.div 
            variants={containerStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-120px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {AI_SOLUTIONS_ITEMS.map((sol) => (
              <motion.div
                key={sol.id}
                variants={cardStaggerItem}
                className="bg-zinc-900/40 border border-zinc-800 hover:border-purple-500/30 p-8 rounded-3xl flex flex-col text-left space-y-6 transition-all duration-300 hover:bg-[#0d0a17]/50 shadow-[0_0_15px_rgba(168,85,247,0.12)] hover:shadow-[0_0_25px_rgba(168,85,247,0.3)] group"
              >
                {/* Styled icon badge */}
                <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center group-hover:bg-purple-600/15 group-hover:border-purple-500/35 group-hover:text-purple-300 transition-all duration-300">
                  {renderIcon(sol.iconName, "w-5 h-5 text-purple-400")}
                </div>

                <div className="space-y-3">
                  <h3 className="font-display font-bold text-white text-lg sm:text-xl group-hover:text-purple-300 transition-colors duration-200">
                    {sol.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
                    {sol.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* FLEXIBLE PRICING Section */}
      <section id="pricing" className="py-24 sm:py-32 px-6 bg-black relative border-t border-zinc-900/50 overflow-hidden">
        
        {/* High-tech Snake Game neon paths (looping around corners on a pure black background) */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <svg className="absolute w-full h-full text-purple-500/20" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
            <defs>
              <linearGradient id="purpleSnakeGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#a855f7" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#d946ef" stopOpacity="1" />
                <stop offset="100%" stopColor="#6366f1" stopOpacity="0.85" />
              </linearGradient>
              <filter id="neonGlowBlur" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="8" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Snake 1 - Upper-left winding path */}
            <path
              d="M -50 150 L 320 150 L 320 480 L 120 480 L 120 750 L 800 750"
              fill="none"
              stroke="url(#purpleSnakeGlow)"
              strokeWidth="4"
              strokeLinecap="round"
              className="animate-snake-1"
              filter="url(#neonGlowBlur)"
            />
            {/* Snake 2 - Middle-right corner winding path */}
            <path
              d="M 1400 250 L 980 250 L 980 580 L 1200 580 L 1200 950"
              fill="none"
              stroke="url(#purpleSnakeGlow)"
              strokeWidth="4.5"
              strokeLinecap="round"
              className="animate-snake-2"
              filter="url(#neonGlowBlur)"
            />
            {/* Snake 3 - Diagonal-stepped bottom trail */}
            <path
              d="M 150 980 L 520 980 L 520 720 L 750 720 L 750 1100"
              fill="none"
              stroke="url(#purpleSnakeGlow)"
              strokeWidth="3.5"
              strokeLinecap="round"
              className="animate-snake-3"
              filter="url(#neonGlowBlur)"
            />
            {/* Snake 4 - Long overview top-to-bottom grid traversal */}
            <path
              d="M -100 550 L 620 550 L 620 180 L 900 180 L 900 650 L 1300 650"
              fill="none"
              stroke="url(#purpleSnakeGlow)"
              strokeWidth="4"
              strokeLinecap="round"
              className="animate-snake-4"
              filter="url(#neonGlowBlur)"
            />
          </svg>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">

          <div className="text-center max-w-3xl mx-auto mb-16">
            <ScrollReveal direction="up">
              <h2 className="font-orbitron text-xl sm:text-2xl font-bold tracking-[0.25em] text-purple-400 uppercase mb-4">
                FLEXIBLE PRICING
              </h2>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.15}>
              <p className="font-display text-2xl sm:text-4xl text-white font-medium tracking-tight">
                Choose the perfect plan to assist your software projects. Scale as you grow.
              </p>
            </ScrollReveal>
          </div>

          <PricingSection />

        </div>
      </section>

      {/* TRUSTED BY INNOVATORS section with Carousel slide */}
      <section className="py-24 sm:py-32 px-6 bg-[#020205] relative border-t border-zinc-900/50 tech-grid-container">
        {/* Tech Grid & Scanning laser line */}
        <div className="tech-grid-bg" />
        <div className="tech-laser-line tech-laser-line-delayed-1" />
        
        <div className="max-w-7xl mx-auto relative z-10">

          <div className="text-center max-w-2xl mx-auto mb-16">
            <ScrollReveal direction="up">
              <h2 className="font-orbitron text-xl sm:text-2xl font-bold tracking-[0.25em] text-purple-400 uppercase mb-4">
                TRUSTED BY INNOVATORS
              </h2>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.15}>
              <p className="font-display text-base sm:text-lg text-zinc-400">
                See how leading companies are leveraging Sphere to redefine their digital landscape.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal direction="up" delay={0.25}>
            <TestimonialCarousel />
          </ScrollReveal>

        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS Section */}
      <section id="faq" className="py-24 sm:py-32 px-6 bg-black relative border-t border-zinc-900/50">
        <div className="max-w-7xl mx-auto relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <ScrollReveal direction="up">
              <h2 className="font-orbitron text-xl sm:text-2xl font-bold tracking-[0.25em] text-purple-400 uppercase mb-4">
                COMMON INQUIRIES
              </h2>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.15}>
              <p className="font-display text-2xl sm:text-4xl text-white font-medium tracking-tight">
                Frequently Asked Questions
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal direction="up" delay={0.25}>
            <FAQSection />
          </ScrollReveal>

        </div>
      </section>

      {/* LET'S BUILD THE FUTURE Section & Form */}
      <section id="contact" className="py-24 sm:py-32 px-6 bg-black relative border-t border-zinc-900/50 overflow-hidden">
        {/* Center Glowing Purple Sphere gradient */}
        <motion.div
          animate={{
            scale: [0.97, 1.03, 0.99, 1.02, 0.97],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] md:w-[600px] md:h-[600px] rounded-full bg-gradient-to-br from-[#7c3aed]/25 via-[#d946ef]/12 to-transparent filter blur-[70px] md:blur-[110px] pointer-events-none z-0"
        />

        {/* Background purple bottom blob */}
        <div className="absolute bottom-[-150px] right-[-150px] w-[500px] h-[500px] rounded-full bg-purple-900/10 filter blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10">

          <div className="text-center max-w-3xl mx-auto mb-16">
            <ScrollReveal direction="up">
              <h2 className="font-orbitron text-3xl sm:text-4xl lg:text-5xl font-black text-white uppercase tracking-tight">
                LET'S BUILD THE <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">
                  FUTURE
                </span>
              </h2>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.15}>
              <p className="font-display text-sm sm:text-base text-zinc-400 mt-4">
                Have a project in mind or just want to learn more? We'd love to hear from you.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal direction="up" delay={0.25}>
            <ContactForm />
          </ScrollReveal>

        </div>
      </section>

      {/* Footer Layout details */}
      <footer className="bg-black border-t border-zinc-900 text-zinc-500 py-16 px-6 md:px-12 text-sm">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Logo & Slogan Column */}
          <div className="space-y-4 md:col-span-2 text-left">
            <div className="flex items-center space-x-2">
              <span className="font-orbitron text-xl font-black tracking-[0.25em] text-white">
                SPHERE
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#a855f7]"></span>
            </div>
            <p className="font-sans text-xs sm:text-sm text-zinc-400 max-w-sm leading-relaxed font-light">
              A pioneering AI software startup dedicated to building the next generation of intelligent solutions.
            </p>
          </div>

          {/* Quick links block columns */}
          <div className="text-left">
            <h4 className="font-display font-semibold text-white tracking-widest text-xs uppercase mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {["Features", "About Us", "Solutions", "Pricing", "Contact"].map((link) => (
                <li key={link}>
                  <button
                    onClick={() => handleScrollTo(link.toLowerCase() === "about us" ? "about" : link.toLowerCase())}
                    className="font-display font-normal text-xs text-zinc-400 hover:text-purple-400 transition-colors cursor-pointer"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social connections links columns */}
          <div className="text-left">
            <h4 className="font-display font-semibold text-white tracking-widest text-xs uppercase mb-4">
              Follow Us
            </h4>
            <div className="flex space-x-4">
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noreferrer noopener"
                className="w-9 h-9 rounded-lg bg-zinc-950 border border-zinc-900 flex items-center justify-center text-zinc-400 hover:text-purple-400 hover:border-purple-500/30 transition-all"
              >
                <Twitter size={16} />
              </a>
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noreferrer noopener"
                className="w-9 h-9 rounded-lg bg-zinc-950 border border-zinc-900 flex items-center justify-center text-zinc-400 hover:text-purple-400 hover:border-purple-500/30 transition-all"
              >
                <Github size={16} />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer noopener"
                className="w-9 h-9 rounded-lg bg-zinc-950 border border-zinc-900 flex items-center justify-center text-zinc-400 hover:text-purple-400 hover:border-purple-500/30 transition-all"
              >
                <Linkedin size={16} />
              </a>
            </div>
          </div>

        </div>

        {/* copyright divider details */}
        <div className="max-w-7xl mx-auto pt-8 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-light">
          <p>© 2026 Sphere. All Rights Reserved.</p>
          <div className="flex space-x-6">
            <a href="#privacy" className="hover:text-zinc-300 transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-zinc-300 transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
