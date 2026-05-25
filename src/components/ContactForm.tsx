import { useState, FormEvent } from "react";
import { motion } from "motion/react";
import { Send, CheckCircle2, RotateCw } from "lucide-react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setStatus("submitting");

    // Simulate reliable API call
    setTimeout(() => {
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    }, 1800);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {status === "success" ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="bg-purple-950/20 border border-purple-500/30 rounded-2xl p-8 text-center space-y-4"
        >
          <div className="flex justify-center">
            <div className="w-16 h-16 rounded-full bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400">
              <CheckCircle2 size={32} />
            </div>
          </div>
          <h3 className="font-display text-xl font-bold text-white">
            Message Sent Successfully!
          </h3>
          <p className="font-sans text-sm text-zinc-400 max-w-md mx-auto">
            Thank you for reaching out to SPHERE. Our engineering and vision team will review your project needs and get in touch within 24 hours.
          </p>
          <button
            onClick={() => setStatus("idle")}
            className="mt-4 font-display text-xs tracking-wider uppercase text-purple-300 hover:text-white transition-colors duration-200 cursor-pointer"
          >
            Send another message
          </button>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="fullName" className="block text-xs font-display tracking-widest uppercase text-zinc-400 font-medium text-left">
                Full Name
              </label>
              <input
                id="fullName"
                type="text"
                required
                disabled={status === "submitting"}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name"
                className="w-full bg-zinc-950 border border-zinc-800 focus:border-[#a855f7] rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none transition-all duration-300 shadow-inner"
              />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="emailAddress" className="block text-xs font-display tracking-widest uppercase text-zinc-400 font-medium text-left">
                Email Address
              </label>
              <input
                id="emailAddress"
                type="email"
                required
                disabled={status === "submitting"}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-zinc-950 border border-zinc-800 focus:border-[#a855f7] rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none transition-all duration-300 shadow-inner"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="projectMessage" className="block text-xs font-display tracking-widest uppercase text-zinc-400 font-medium text-left">
              Message
            </label>
            <textarea
              id="projectMessage"
              rows={5}
              required
              disabled={status === "submitting"}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us about your project..."
              className="w-full bg-zinc-950 border border-zinc-800 focus:border-[#a855f7] rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none transition-all duration-300 resize-none shadow-inner"
            />
          </div>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="w-full md:w-auto md:px-12 py-3.5 bg-gradient-to-r from-[#7c3aed] to-[#4f46e5] hover:from-[#8b5cf6] hover:to-[#6366f1] text-white rounded-xl font-display text-xs tracking-widest uppercase font-semibold transition-all duration-300 flex items-center justify-center space-x-2.5 shadow-lg shadow-purple-500/20 disabled:opacity-50 cursor-pointer"
          >
            {status === "submitting" ? (
              <>
                <RotateCw className="animate-spin" size={16} />
                <span>Sending message...</span>
              </>
            ) : (
              <>
                <Send size={16} />
                <span>Send Message</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
