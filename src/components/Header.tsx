import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";

interface HeaderProps {
  onScrollTo: (sectionId: string) => void;
}

// Panel animation: Enters from right, and on close waits for nav items to fold up first, then slides away to the right
const panelVariants = {
  closed: {
    x: "100%",
    transition: {
      type: "tween",
      ease: [0.4, 0, 0.2, 1],
      duration: 0.4,
      when: "afterChildren", // Wait for nav items to retract upwards before panel slides right
    },
  },
  open: {
    x: "0%",
    transition: {
      type: "tween",
      ease: [0.16, 1, 0.3, 1],
      duration: 0.45,
      when: "beforeChildren", // Slide panel in first, then reveal items
    },
  },
} as const;

// Container: Cascades down on open, and folds up from bottom to top on close like a blind
const containerVariants = {
  open: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
  closed: {
    transition: {
      staggerChildren: 0.05,
      staggerDirection: -1, // Reverse direction from bottom to top
    },
  },
} as const;

// Items: Enter with smooth spring, and retract straight UPWARDS (-35px) on close like a blind/persiana
const itemVariants = {
  closed: {
    opacity: 0,
    y: -35, // Recoge hacia arriba como persiana
    transition: {
      duration: 0.22,
      ease: "easeIn",
    },
  },
  open: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 14,
    },
  },
} as const;

export default function Header({ onScrollTo }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const navLinks = [
    { name: "Features", target: "features" },
    { name: "About Us", target: "about" },
    { name: "Solutions", target: "solutions" },
    { name: "Pricing", target: "pricing" },
    { name: "Contact", target: "contact" }
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#000000]/75 backdrop-blur-md border-b border-white/10 py-4 px-6 sm:px-10 lg:px-12 transition-all duration-300">
        {/* Full Header Mirror Shine Sweep Effect across entire header width */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute top-0 bottom-0 w-64 sm:w-96 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-header-mirror-shine" />
          <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto flex items-center justify-between relative z-10">
          {/* Logo */}
          <div 
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => {
              setIsOpen(false);
              onScrollTo("hero");
            }}
          >
            <span className="font-orbitron text-xl md:text-2xl font-black tracking-[0.25em] text-white">
              SPHERE
            </span>
            <span className="w-2 h-2 rounded-full bg-[#a855f7] animate-pulse"></span>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-1 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-md shadow-[0_0_20px_rgba(168,85,247,0.08)]">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => onScrollTo(link.target)}
                className="px-3.5 py-1.5 text-sm font-display text-zinc-300 hover:text-white hover:bg-white/5 rounded-full transition-all duration-200 cursor-pointer"
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* Right CTA Button */}
          <div className="hidden lg:block">
            <button
              onClick={() => onScrollTo("contact")}
              className="font-display text-xs tracking-wider uppercase bg-transparent border border-white/20 text-white px-6 py-2.5 rounded-full hover:bg-white hover:text-black transition-all duration-300 font-medium cursor-pointer"
            >
              Get Started
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsOpen(true)}
            className="lg:hidden text-zinc-300 hover:text-white transition-colors p-2 rounded-lg bg-white/5 border border-white/10 focus:outline-none cursor-pointer"
            aria-label="Open Menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </header>

      {/* Mobile Menu Full-Screen 100% Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={panelVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="lg:hidden fixed inset-0 h-[100dvh] w-screen bg-[#000000]/98 backdrop-blur-2xl z-[9999] flex flex-col justify-between p-6 sm:p-10 overflow-y-auto"
          >
            {/* Top Bar inside Mobile Menu without dividing line */}
            <div className="flex items-center justify-between w-full max-w-7xl mx-auto pb-4 relative z-10">
              <div 
                className="flex items-center space-x-2 cursor-pointer"
                onClick={() => {
                  setIsOpen(false);
                  onScrollTo("hero");
                }}
              >
                <span className="font-orbitron text-xl font-black tracking-[0.25em] text-white">
                  SPHERE
                </span>
                <span className="w-2 h-2 rounded-full bg-[#a855f7] animate-pulse"></span>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="text-zinc-300 hover:text-white p-2 rounded-full bg-white/5 border border-white/10 focus:outline-none cursor-pointer"
                aria-label="Close Menu"
              >
                <X size={22} />
              </button>
            </div>

            {/* Ambient Purple Gradient Bubble in Mobile Menu */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] rounded-full bg-gradient-to-br from-purple-600/30 via-fuchsia-600/15 to-transparent filter blur-[80px] pointer-events-none z-0" />
            <div className="tech-grid-bg opacity-30 pointer-events-none z-0" />

            {/* Nav links container - Folds upwards like a blind on close */}
            <motion.nav 
              variants={containerVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="flex flex-col space-y-6 text-center my-auto py-8 relative z-10"
            >
              {navLinks.map((link) => (
                <motion.div key={link.name} variants={itemVariants}>
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      onScrollTo(link.target);
                    }}
                    className="text-2xl sm:text-3xl font-display font-medium text-zinc-300 hover:text-purple-400 active:scale-95 transition-all text-center block mx-auto cursor-pointer tracking-wider"
                  >
                    {link.name}
                  </button>
                </motion.div>
              ))}

              {/* Bottom CTA Button inside container so it also folds smoothly */}
              <motion.div variants={itemVariants} className="pt-6 max-w-xs mx-auto w-full">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onScrollTo("contact");
                  }}
                  className="w-full text-center font-display text-sm tracking-wider uppercase bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-4 rounded-full hover:brightness-110 active:scale-95 transition-all font-semibold cursor-pointer shadow-[0_0_20px_rgba(168,85,247,0.35)]"
                >
                  Get Started
                </button>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
