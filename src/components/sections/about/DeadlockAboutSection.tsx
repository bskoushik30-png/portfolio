import { motion } from "motion/react";
import { ArrowUpRight, Compass, Cpu, Layers, Rocket } from "lucide-react";

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & Architecture",
    description:
      "We map your business workflows, customer journeys, and technical constraints before writing a single line of code.",
    icon: Compass,
  },
  {
    step: "02",
    title: "Crafted Interface Design",
    description:
      "Editorial typography, tactile motion, and responsive layouts tailored to your brand identity across every screen.",
    icon: Layers,
  },
  {
    step: "03",
    title: "Full-Stack & Autonomous Systems",
    description:
      "Production-grade web apps, multi-tenant calculators, e-commerce inventories, and AI-driven automation built to scale.",
    icon: Cpu,
  },
  {
    step: "04",
    title: "Launch & Continuous Evolution",
    description:
      "Fast deployments, real-time telemetry, and ongoing iteration so your digital product keeps compounding value.",
    icon: Rocket,
  },
];

const HIGHLIGHTS = [
  { value: "07+", label: "Production Platforms Shipped" },
  { value: "360°", label: "Design, Code & Deployment" },
  { value: "100%", label: "Custom-Built Architectures" },
];

export default function DeadlockAboutSection() {
  return (
    <section
      id="about"
      data-section="about"
      className="bg-transparent text-[#141418] py-24 md:py-36 relative overflow-hidden border-t border-[#141418]/10"
    >
      <div className="w-content-width mx-auto px-4 md:px-0 relative z-10 space-y-20">
        {/* Top Editorial Manifesto + Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end pb-14 border-b border-[#141418]/15">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-5"
          >
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#141418]/70 font-mono">
              <span className="w-2 h-2 rounded-full bg-[#141418] animate-pulse" />
              <span>ABOUT DEADLOCK</span>
            </div>

            <h2 className="text-3xl md:text-5xl font-light tracking-tight leading-[1.15] text-[#141418]">
              We don&apos;t build templates — we engineer{" "}
              <span className="text-[#141418]/60">
                purpose-built digital products
              </span>{" "}
              that power real businesses.
            </h2>

            <p className="text-[#141418]/75 text-sm md:text-base font-light leading-relaxed max-w-2xl">
              From specialty coffee roasteries and luxury retreats to multi-tenant
              industrial calculators and real-time retail inventory systems,
              DEADLOCK pairs sharp visual craft with dependable engineering.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5 grid grid-cols-3 gap-4"
          >
            {HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="bg-[#141418]/90 backdrop-blur-md border border-[#141418]/20 rounded-2xl p-4 md:p-5 flex flex-col justify-between text-white"
              >
                <span className="text-2xl md:text-3xl font-light text-white tracking-tight">
                  {item.value}
                </span>
                <span className="text-[11px] font-mono text-slate-300 uppercase tracking-wider mt-2 leading-snug">
                  {item.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* 4-Step Engineering & Design Process */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#141418]/65">
              HOW WE WORK — FROM CONCEPT TO PRODUCTION
            </span>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#141418] hover:opacity-70 transition-opacity"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="group bg-[#141418]/90 backdrop-blur-md border border-[#141418]/20 hover:border-[#141418]/50 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between gap-6 text-white"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-cyan-400 font-semibold">
                      {item.step}
                    </span>
                    <div className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 group-hover:text-white group-hover:border-slate-600 transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-light text-white tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-xs md:text-sm text-slate-400 font-light leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
