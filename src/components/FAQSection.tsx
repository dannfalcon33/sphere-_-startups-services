import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, HelpCircle, Sparkles } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    question: "What exactly is SPHERE's core technology?",
    answer: "SPHERE integrates proprietary deep learning models with generative AI architectures to produce hyper-realistic, state-of-the-art virtual agents, interactive avatars, and robust automated workflows. Our platform behaves like a unified nervous system for your digital presence, maintaining sub-100ms response latencies and industry-leading behavior synthesis."
  },
  {
    question: "How do custom AI Avatars work, and can they integrate with existing systems?",
    answer: "Our AI Avatars are built inside custom rendering pipelines. They capture facial expressions, phonetic alignments, and custom voice prints to act as virtual representatives. You can seamlessly embed them into web frontends, iOS/Android applications, or immersive WebGL stages via our developer SDKs and REST APIs."
  },
  {
    question: "What is the process for training a custom AI Influencer model?",
    answer: "We start by designing an aesthetic concept and architectural personality profile. Following this, our model training engine ingests brand voice guidelines, style maps, and behavioral constraints to generate high-fidelity, photorealistic assets and video sequences. This ensures a 100% unique brand persona capable of multi-channel synchronization."
  },
  {
    question: "Are SPHERE's bespoke systems secure and compliant with data laws?",
    answer: "Absolutely. Security is engineered into our foundation. All client data is isolated via multi-tenant sandboxes, encrypted in transit and at rest with AES-256 standards, and compliant with global GDPR, CCPA, and SOC2 regulations. We prioritize your workspace privacy and never train base models on proprietary client intellectual property."
  },
  {
    question: "How does the pricing model work, and are there custom contracts?",
    answer: "We offer standardized tiered packages (Basic, Standard, Premium) which cater to scaling requirements. For large corporations, specialized agencies, or apps requiring massive scale, we construct custom Enterprise agreements featuring dedicated AI engineers, bespoke SLA uptime targets, and custom model tuning structures."
  },
  {
    question: "Can I upgrade, downgrade, or cancel my selected plan at any time?",
    answer: "Yes, you have complete architectural control over your subscription. Upscaling or downgrading takes effect instantly, and billing is dynamically pro-rated. Cancellations can be performed with a single click from your workspace settings, retaining platform access until the end of your current billing cycle."
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleIndex = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full">
      <div className="max-w-4xl mx-auto">
        <div className="space-y-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`relative overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "bg-zinc-900/40 border-purple-500/40 shadow-[0_0_20px_rgba(168,85,247,0.08)]"
                    : "bg-zinc-950/20 border-zinc-800/60 hover:border-zinc-700/80 hover:bg-zinc-900/20"
                }`}
              >
                {/* Accordion Trigger/Header */}
                <button
                  onClick={() => toggleIndex(idx)}
                  className="w-full flex items-center justify-between p-6 md:p-7 text-left gap-4 focus:outline-none focus-visible:ring-1 focus-visible:ring-purple-500/50 rounded-2xl z-10 relative"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-all duration-300 shrink-0 ${
                        isOpen
                          ? "bg-purple-600/15 border-purple-500/45 text-purple-300"
                          : "bg-zinc-900/50 border-zinc-800 text-zinc-400 group-hover:text-zinc-300"
                      }`}
                    >
                      {isOpen ? (
                        <Sparkles className="w-4 h-4 animate-pulse" />
                      ) : (
                        <HelpCircle className="w-4 h-4" />
                      )}
                    </div>
                    <span className="font-sans font-medium text-base md:text-lg text-white tracking-tight">
                      {item.question}
                    </span>
                  </div>

                  {/* Icon Rotator */}
                  <div
                    className={`p-2 rounded-lg bg-zinc-900/80 border border-zinc-800 text-zinc-400 transition-transform duration-300 shrink-0 ${
                      isOpen ? "rotate-180 text-purple-400 border-purple-500/30" : ""
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {/* Animated Collapsible Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-6 pb-6 md:px-7 md:pb-7 pt-1 border-t border-zinc-900/50">
                        <p className="font-sans text-sm md:text-base text-zinc-400 leading-relaxed max-w-3xl">
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
