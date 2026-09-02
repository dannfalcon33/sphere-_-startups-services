import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";

interface HeaderProps {
  onScrollTo: (sectionId: string) => void;
}

// Custom animation variants for the immersive mobile screen menu slide in/out
const panelVariants = {
  closed: {
    x: "100%",
    transition: {
      type: "tween",
      ease: [0.4, 0, 0.2, 1],
      duration: 0.45,
      when: "afterChildren", // Gather navigation options first before sliding out
    },
  },
  open: {
    x: "0%",
    transition: {
      type: "tween",
      ease: [0.16, 1, 0.3, 1],
      duration: 0.5,
      when: "beforeChildren", // Slide the container in first before cascading menu items
    },
  },
} as const;

const containerVariants = {
  open: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
  closed: {
    transition: {
      staggerChildren: 0.07,
      staggerDirection: -1, // Reverse direction to gather items from bottom to top
    },
  },
} as const;

const itemVariants = {
  closed: {
    opacity: 0,
    y: -25,
    transition: {
      duration: 0.2,
      ease: "easeIn",
    },
  },
  open: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 110,
      damping: 14,
    },
  },
} as const;

export default function Header({ onScrollTo }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Features", target: "features" },
    { name: "About Us", target: "about" },
    { name: "Solutions", target: "solutions" },
    { name: "Pricing", target: "pricing" },
    { name: "Contact", target: "contact" }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#000000]/75 backdrop-blur-md border-b border-white/10 py-4 px-6 sm:px-10 lg:px-12 transition-all duration-300 overflow-hidden">
      {/* Full Header Mirror Shine Sweep Effect across entire header width */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-0 bottom-0 w-64 sm:w-96 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-header-mirror-shine" />
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto flex items-center justify-between relative z-10">
        {/* Logo */}
        <div 
          className="flex items-center space-x-2 cursor-pointer relative z-50"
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

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-zinc-400 hover:text-white transition-colors p-1 relative z-50 focus:outline-none"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Full-Screen Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={panelVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="lg:hidden fixed inset-0 h-screen w-screen bg-[#000000]/98 backdrop-blur-xl z-40 flex flex-col justify-center px-10"
          >
            <motion.nav 
              variants={containerVariants}
              className="flex flex-col space-y-6 text-center"
            >
              {navLinks.map((link) => (
                <motion.div key={link.name} variants={itemVariants}>
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      onScrollTo(link.target);
                    }}
                    className="text-2xl font-display font-medium text-zinc-400 hover:text-white active:scale-95 transition-all text-center block mx-auto cursor-pointer"
                  >
                    {link.name}
                  </button>
                </motion.div>
              ))}
              
              <motion.div variants={itemVariants} className="pt-6 border-t border-white/5 max-w-xs mx-auto w-full">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onScrollTo("contact");
                  }}
                  className="w-full text-center font-display text-sm tracking-wider uppercase bg-[#a855f7] text-white py-3.5 rounded-full hover:bg-[#c084fc] active:scale-95 transition-all font-medium cursor-pointer shadow-[0_0_15px_rgba(168,85,247,0.3)]"
                >
                  Get Started
                </button>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
