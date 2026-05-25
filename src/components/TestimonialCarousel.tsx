import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { TESTIMONIALS_DATA } from "../constant";

export default function TestimonialCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const [isAutoPlayEnabled, setIsAutoPlayEnabled] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  };

  const handleSelect = (index: number) => {
    setDirection(index > activeIndex ? 1 : -1);
    setActiveIndex(index);
  };

  // Autoplay functionality
  useEffect(() => {
    if (!isAutoPlayEnabled) return;
    const interval = setInterval(() => {
      handleNext();
    }, 6000); // 6 seconds auto scroll
    return () => clearInterval(interval);
  }, [activeIndex, isAutoPlayEnabled]);

  // Framer Motion Variants for slide animations
  const variants = {
    enter: (dir: number) => ({
      x: shouldReduceMotion ? 0 : dir > 0 ? 100 : -100,
      opacity: 0,
      scale: shouldReduceMotion ? 1 : 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring" as const,
        stiffness: 260,
        damping: 24,
      },
    },
    exit: (dir: number) => ({
      x: shouldReduceMotion ? 0 : dir > 0 ? -100 : 100,
      opacity: 0,
      scale: shouldReduceMotion ? 1 : 0.95,
      transition: {
        duration: 0.3,
      },
    }),
  };

  const current = TESTIMONIALS_DATA[activeIndex];

  return (
    <div 
      className="relative max-w-4xl mx-auto px-4 py-8"
      onMouseEnter={() => setIsAutoPlayEnabled(false)}
      onMouseLeave={() => setIsAutoPlayEnabled(true)}
    >
      {/* Outer Glow Overlay behind Active Card */}
      <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-purple-500/10 via-indigo-500/5 to-cyan-500/10 blur-xl opacity-80 pointer-events-none" />

      {/* Main Container Carousel Card */}
      <div className="relative bg-zinc-900/40 backdrop-blur-sm border border-zinc-850 rounded-3xl p-8 md:p-12 overflow-hidden shadow-2xl shadow-purple-950/20">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={current.id}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            className="flex flex-col items-center text-center space-y-6 md:space-y-8"
          >
            {/* Stars Rating */}
            <div className="flex space-x-1.5 justify-center">
              {[...Array(current.rating)].map((_, i) => (
                <Star key={i} size={18} className="fill-yellow-400 text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]" />
              ))}
            </div>

            {/* Testimonial Quote text */}
            <p className="font-display text-lg md:text-2xl font-light italic leading-relaxed text-zinc-100 max-w-3xl">
              &ldquo;{current.content}&rdquo;
            </p>

            {/* User Bio Detail Group */}
            <div className="flex flex-col items-center space-y-4">
              {/* Glowing Badge Avatar Initials */}
              <div className={`w-14 h-14 rounded-full flex items-center justify-center bg-gradient-to-br ${current.gradientFrom} ${current.gradientTo} text-white font-orbitron font-bold text-lg shadow-lg shadow-purple-500/20 md:w-16 md:h-16 md:text-xl relative`}>
                <span className="relative z-10">{current.initials}</span>
                <span className="absolute -inset-1 rounded-full bg-inherit filter blur-md opacity-40 animate-pulse" />
              </div>

              {/* Writer Metadata Info */}
              <div className="space-y-1">
                <h4 className="font-display font-semibold text-white tracking-wide text-base md:text-lg">
                  {current.author}
                </h4>
                <p className="font-sans text-xs md:text-sm text-zinc-400 font-medium">
                  {current.role}, <span className="text-purple-400">{current.company}</span>
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Carousel Arrow Controls (Side Overlay layout) */}
        <button
          onClick={handlePrev}
          className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-xl bg-black/60 border border-white/10 hover:border-purple-500/50 hover:bg-black/90 hover:text-purple-400 text-zinc-400 transition-all cursor-pointer z-10"
          aria-label="Previous Testimonial"
        >
          <ChevronLeft size={20} className="md:w-6 md:h-6" />
        </button>

        <button
          onClick={handleNext}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-xl bg-black/60 border border-white/10 hover:border-purple-500/50 hover:bg-black/90 hover:text-purple-400 text-zinc-400 transition-all cursor-pointer z-10"
          aria-label="Next Testimonial"
        >
          <ChevronRight size={20} className="md:w-6 md:h-6" />
        </button>
      </div>

      {/* Dotted Navigation Indicators */}
      <div className="flex justify-center items-center space-x-2.5 mt-6">
        {TESTIMONIALS_DATA.map((testimonial, idx) => (
          <button
            key={testimonial.id}
            onClick={() => handleSelect(idx)}
            className="group relative flex items-center justify-center"
            style={{ padding: '8px' }}
            aria-label={`Go to slide ${idx + 1}`}
          >
            <span 
              className={`block rounded-full transition-all duration-300 ${
                activeIndex === idx 
                  ? "w-8 h-2 bg-gradient-to-r from-purple-500 to-indigo-500" 
                  : "w-2.5 h-2.5 bg-zinc-700 group-hover:bg-zinc-500"
              }`} 
            />
          </button>
        ))}
      </div>
    </div>
  );
}
