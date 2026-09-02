import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface PreloaderProps {
  onComplete?: () => void;
  minDuration?: number; // minimum time in ms
}

const STATUS_MESSAGES = [
  "INITIALIZING SPHERE CORE",
  "CALIBRATING AI NEURAL MESH",
  "LOADING VIRTUAL ARCHITECTURES",
  "FINALIZING QUANTUM INTERFACE",
  "SYSTEM READY"
];

export default function Preloader({ onComplete, minDuration = 2200 }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [statusIndex, setStatusIndex] = useState(0);

  useEffect(() => {
    // Lock scroll during loading
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const startTime = performance.now();
    let animationFrameId: number;

    const updateProgress = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const rawRatio = Math.min(elapsed / minDuration, 1);

      // Easing function for smooth non-linear tech-loader feel (cubic ease-out with slight mid-acceleration)
      // Fast start -> steady middle -> quick finish
      const easedProgress = Math.min(
        100,
        Math.floor(
          rawRatio < 0.7
            ? Math.pow(rawRatio / 0.7, 0.85) * 75
            : 75 + Math.pow((rawRatio - 0.7) / 0.3, 1.2) * 25
        )
      );

      setProgress(easedProgress);

      // Update status messages according to progress percentage
      if (easedProgress < 25) {
        setStatusIndex(0);
      } else if (easedProgress < 50) {
        setStatusIndex(1);
      } else if (easedProgress < 75) {
        setStatusIndex(2);
      } else if (easedProgress < 99) {
        setStatusIndex(3);
      } else {
        setStatusIndex(4);
      }

      if (rawRatio < 1) {
        animationFrameId = requestAnimationFrame(updateProgress);
      } else {
        setProgress(100);
        // Short delay at 100% to let user see "100%" and "SYSTEM READY" before vanishing
        const exitTimer = setTimeout(() => {
          setIsFinished(true);
          document.body.style.overflow = originalOverflow || "auto";
          if (onComplete) {
            onComplete();
          }
        }, 380);
        return () => clearTimeout(exitTimer);
      }
    };

    animationFrameId = requestAnimationFrame(updateProgress);

    return () => {
      cancelAnimationFrame(animationFrameId);
      document.body.style.overflow = originalOverflow || "auto";
    };
  }, [minDuration, onComplete]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          key="sphere-preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.05,
            filter: "blur(8px)",
            transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] }
          }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#000000] overflow-hidden select-none"
        >
          {/* Subtle Ambient Grid Background */}
          <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950/40 to-black z-0 pointer-events-none" />
          <div className="tech-grid-bg opacity-30 z-0" />

          {/* High-tech sweeping laser line across preloader */}
          <div className="tech-laser-line opacity-40 z-0" />

          {/* Central Purple Gradient Bubble - Matches Hero Section */}
          <motion.div
            animate={{
              scale: [0.92, 1.12, 0.98, 1.08, 0.92],
              opacity: [0.45, 0.75, 0.55, 0.8, 0.45],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute w-[360px] h-[360px] sm:w-[520px] sm:h-[520px] md:w-[720px] md:h-[720px] rounded-full bg-gradient-to-br from-[#7c3aed]/50 via-[#d946ef]/25 to-transparent filter blur-[85px] sm:blur-[120px] md:blur-[140px] pointer-events-none z-10"
          />

          {/* Secondary Central Core Glow for rich dynamic depth */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute w-[180px] h-[180px] sm:w-[260px] sm:h-[260px] rounded-full bg-purple-600/30 filter blur-[50px] sm:blur-[70px] pointer-events-none z-10"
          />

          {/* Main Content Container */}
          <div className="relative z-20 flex flex-col items-center justify-center px-6 text-center max-w-xl w-full">

            {/* Majestic "SPHERE" Header - Identical Typography & Style to Hero */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <h1 className="font-orbitron font-extrabold text-5xl sm:text-7xl md:text-8xl tracking-[0.2em] text-white pl-[0.2em] uppercase drop-shadow-[0_0_35px_rgba(168,85,247,0.45)] mb-3">
                SPHERE
              </h1>
            </motion.div>

            {/* Subtag with Diamond Separators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex items-center justify-center space-x-3 text-zinc-400 font-display text-xs sm:text-base font-light tracking-[0.16em] uppercase mb-10"
            >
              <span>Just Idea</span>
              <span className="text-purple-500 text-xs">◆</span>
              <span>One Thinking</span>
            </motion.div>

            {/* Loading Bar & Progress Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="w-full max-w-[280px] sm:max-w-[340px] flex flex-col space-y-3"
            >
              {/* Outer Progress Track */}
              <div className="w-full h-[5px] sm:h-[6px] bg-zinc-900/90 rounded-full border border-purple-500/25 p-[1px] relative overflow-hidden backdrop-blur-md shadow-[0_0_20px_rgba(168,85,247,0.2)]">
                {/* Active Progress Bar */}
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#7c3aed] via-[#a855f7] to-[#6366f1] relative shadow-[0_0_12px_rgba(168,85,247,0.8)]"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: "easeOut", duration: 0.3 }}
                >
                  {/* Leading Edge Glow */}
                  <div className="absolute right-0 top-0 bottom-0 w-2.5 bg-white/90 rounded-full shadow-[0_0_8px_#ffffff] filter blur-[0.5px]" />
                </motion.div>
              </div>

              {/* Status and Percentage Row */}
              <div className="flex items-center justify-between text-xs px-0.5">
                <span className="font-mono text-[10px] sm:text-[11px] text-purple-400 tracking-wider font-medium flex items-center space-x-1.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
                  <span>{STATUS_MESSAGES[statusIndex]}</span>
                </span>

                <span className="font-orbitron text-xs sm:text-sm font-bold text-white tracking-wider tabular-nums">
                  {progress}%
                </span>
              </div>
            </motion.div>

          </div>

          {/* Bottom subtle copyright / branding mark */}
          <div className="absolute bottom-8 left-0 right-0 text-center z-20 pointer-events-none opacity-40">
            <span className="font-display text-[9px] tracking-[0.25em] text-zinc-500 uppercase">
              SPHERE SYSTEMS • QUANTUM SERVICES
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
