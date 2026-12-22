import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { Mail, MapPin, Phone, Send } from "lucide-react";

export default function DeadlockContactSection() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;

    const formEl = e.currentTarget;
    const data = new FormData(formEl);
    if (String(data.get("_hp") || "").trim()) return;

    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const category = String(data.get("category") || "").trim();
    const message = String(data.get("message") || "").trim();

    setSending(true);
    setSent(false);
    setError("");

    try {
      const res = await fetch(
        "https://formsubmit.co/ajax/deadlockagency@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            category,
            message,
            _subject: `New DEADLOCK Inquiry (${category}) from ${name}`,
          }),
        }
      );

      if (res.ok) {
        setSent(true);
        formEl.reset();
      } else {
        throw new Error("Form service returned an error");
      }
    } catch {
      const subject = encodeURIComponent(
        `Project Inquiry (${category}) - ${name}`
      );
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nCategory: ${category}\n\n${message}`
      );
      window.location.href = `mailto:deadlockagency@gmail.com?subject=${subject}&body=${body}`;
      setError(
        "Opened your email client to send directly to deadlockagency@gmail.com."
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" data-section="contact" className="bg-transparent text-[#141418] py-28 md:py-40 relative overflow-hidden">
      <div className="w-content-width mx-auto px-4 md:px-0 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Heading & Details */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <div>
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#141418]/70 font-mono mb-4">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                <span>GET IN TOUCH</span>
              </div>

              <h2 className="text-4xl md:text-6xl font-light tracking-tight text-[#141418] mb-6 leading-tight">
                Let&apos;s Build Something Extraordinary.
              </h2>

              <p className="text-[#141418]/75 text-sm md:text-base font-light leading-relaxed mb-8">
                Have a new project, WebGL product vision, or digital system request? Connect with our team today and turn your vision into an interactive masterpiece.
              </p>
            </div>

            <div className="space-y-6 pt-6 border-t border-[#141418]/15">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#141418] border border-[#141418] flex items-center justify-center text-white">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-[#141418]/60 uppercase block">Email</span>
                  <a href="mailto:deadlockagency@gmail.com" className="text-sm font-medium text-[#141418] hover:underline">
                    deadlockagency@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#141418] border border-[#141418] flex items-center justify-center text-white">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-[#141418]/60 uppercase block">Phone</span>
                  <a href="tel:6362084524" className="text-sm font-medium text-[#141418] hover:underline">
                    +91 6362084524
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#141418] border border-[#141418] flex items-center justify-center text-white">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-[#141418]/60 uppercase block">Headquarters</span>
                  <span className="text-sm font-medium text-[#141418]">
                    Bengaluru &amp; Mysuru • Global Remote Studio
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Form */}
          <div className="lg:col-span-7 bg-[#141418]/92 border border-[#141418]/20 rounded-3xl p-8 md:p-12 shadow-2xl backdrop-blur-xl text-white">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <input
                type="text"
                name="_hp"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono text-zinc-400 uppercase mb-2">
                    Your Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="B S Koushik"
                    className="w-full px-4 py-3.5 bg-black/50 border border-white/10 rounded-xl text-white placeholder:text-zinc-500 focus:outline-none focus:border-white/40 text-sm transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-mono text-zinc-400 uppercase mb-2">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="deadlockagency@gmail.com"
                    className="w-full px-4 py-3.5 bg-black/50 border border-white/10 rounded-xl text-white placeholder:text-zinc-500 focus:outline-none focus:border-white/40 text-sm transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs font-mono text-zinc-400 uppercase mb-2">
                  Project Category
                </label>
                <select
                  id="subject"
                  name="category"
                  className="w-full px-4 py-3.5 bg-black/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-white/40 text-sm transition-colors"
                >
                  <option value="WebGL & 3D Interactive" className="bg-[#141418]">WebGL & 3D Interactive Website</option>
                  <option value="Enterprise Web Application" className="bg-[#141418]">Enterprise Web Application</option>
                  <option value="UI/UX & Brand Systems" className="bg-[#141418]">UI/UX & Brand Design System</option>
                  <option value="Autonomous AI & Automation" className="bg-[#141418]">Autonomous AI & Business Automation</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-mono text-zinc-400 uppercase mb-2">
                  Project Details
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Tell us about your brand goals, scope, and timeline..."
                  className="w-full px-4 py-3.5 bg-black/50 border border-white/10 rounded-xl text-white placeholder:text-zinc-500 focus:outline-none focus:border-white/40 text-sm transition-colors resize-none"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                type="submit"
                disabled={sending}
                className="w-full py-4 px-8 bg-[#F5F2EB] text-[#141418] hover:bg-[#E8E1D5] font-semibold text-sm rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {sending ? (
                  <span>Sending Message...</span>
                ) : (
                  <>
                    <span>Transmit Project Inquiry</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </motion.button>

              {sent && (
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm text-center">
                  Thank you! Your message has been sent to deadlockagency@gmail.com. We will be in touch within 24 hours.
                </div>
              )}

              {error && (
                <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-sm text-center">
                  {error}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
