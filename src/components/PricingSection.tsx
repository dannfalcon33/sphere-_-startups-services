import { useState } from "react";
import { motion } from "motion/react";
import { CheckCircle2, CheckCircle } from "lucide-react";
import { PRICING_PLANS } from "../constant";

export default function PricingSection() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annually">("monthly");

  return (
    <div className="w-full">
      {/* Toggle Selector Option */}
      <div className="flex flex-col items-center justify-center mb-12 sm:mb-16">
        <div className="relative inline-flex items-center bg-zinc-950 border border-zinc-800 rounded-full p-1.5 shadow-inner">
          <button
            onClick={() => setBillingCycle("monthly")}
            className={`relative px-5 py-2 rounded-full font-display text-sm font-medium transition-all cursor-pointer ${
              billingCycle === "monthly" ? "text-white" : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            {billingCycle === "monthly" && (
              <motion.span
                layoutId="activeCycle"
                className="absolute inset-0 bg-zinc-800/80 rounded-full -z-10"
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
              />
            )}
            Monthly
          </button>
          
          <button
            onClick={() => setBillingCycle("annually")}
            className={`relative px-5 py-2 rounded-full font-display text-sm font-medium transition-all flex items-center space-x-2 cursor-pointer ${
              billingCycle === "annually" ? "text-white" : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            {billingCycle === "annually" && (
              <motion.span
                layoutId="activeCycle"
                className="absolute inset-0 bg-zinc-800/80 rounded-full -z-10"
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
              />
            )}
            <span>Annually</span>
            <span className="text-[10px] bg-purple-500/20 text-purple-300 border border-purple-500/30 px-1.5 py-0.5 rounded-md font-semibold tracking-wide">
              SAVE 20%
            </span>
          </button>
        </div>
      </div>

      {/* Grid structure of Plans */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto px-4">
        {PRICING_PLANS.map((plan, index) => {
          const isStandard = plan.isMostPopular;
          const originalPrice = plan.priceMonthly;
          const finalPrice = billingCycle === "annually" ? plan.priceAnnually : plan.priceMonthly;

          return (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className={`relative flex flex-col justify-between rounded-3xl p-8 md:p-10 border transition-all h-full ${
                isStandard
                  ? "bg-gradient-to-b from-[#11091e] to-[#04010a] border-purple-500/55 shadow-2xl shadow-purple-950/40"
                  : "bg-zinc-900/40 backdrop-blur-sm border-zinc-800 shadow-lg hover:border-zinc-700 hover:bg-zinc-950/80"
              }`}
            >
              {/* Highlight Tag */}
              {isStandard && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-display text-[10px] tracking-widest uppercase font-bold px-4 py-1.5 rounded-full border border-purple-400">
                  MOST POPULAR
                </div>
              )}

              {/* Top Card Information */}
              <div>
                <h3 className="font-display text-xl md:text-2xl font-bold text-white mb-2">
                  {plan.name}
                </h3>
                <p className="font-sans text-xs md:text-sm text-zinc-400 mb-6 font-light">
                  {plan.description}
                </p>

                {/* Price Information */}
                <div className="flex items-baseline mb-8">
                  <span className="font-orbitron font-extrabold text-white text-4xl md:text-5xl">
                    ${finalPrice}
                  </span>
                  <span className="font-display text-sm text-zinc-500 ml-2">
                    /mo
                  </span>
                  {billingCycle === "annually" && (
                    <span className="font-display text-xs text-purple-400 font-medium ml-3 self-center line-through decoration-zinc-600">
                      ${originalPrice}
                    </span>
                  )}
                </div>

                {/* Features Divider */}
                <hr className="border-white/5 mb-8" />

                {/* Bullets */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start text-left">
                      {isStandard ? (
                        <CheckCircle size={16} className="text-purple-400 mr-3 mt-0.5 shrink-0" />
                      ) : (
                        <CheckCircle2 size={16} className="text-[#a855f7] mr-3 mt-0.5 shrink-0" />
                      )}
                      <span className="font-sans text-xs md:text-sm text-zinc-300 font-normal">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Call to action button */}
              <button
                className={`w-full py-3.5 rounded-xl font-display text-xs tracking-widest uppercase font-semibold transition-all duration-300 cursor-pointer ${
                  isStandard
                    ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-500/20 hover:from-purple-500 hover:to-indigo-500 hover:shadow-purple-400/40"
                    : "bg-zinc-900 border border-zinc-800 text-zinc-200 hover:bg-zinc-800 hover:text-white hover:border-zinc-700"
                }`}
              >
                {plan.ctaText}
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
