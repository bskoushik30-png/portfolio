import { useState } from "react";
import { motion } from "motion/react";
import {
  Code2,
  Globe2,
  Layers,
  LayoutGrid,
  Bot,
  Zap,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

interface BentoItem {
  id: string;
  title: string;
  category: string;
  description: string;
  icon: typeof Globe2;
  cols: string;
  interactiveType: "code" | "ai" | "3d" | "chart" | "ecommerce" | "ux";
}

const BENTO_ITEMS: BentoItem[] = [
  {
    id: "website-dev",
    title: "Website Development",
    category: "WebGL & Spatial Web",
    description: "High-performance responsive websites engineered with spatial WebGL motion, custom GLSL shaders, and silky 60fps animations.",
    icon: Globe2,
    cols: "md:col-span-8",
    interactiveType: "3d",
  },
  {
    id: "software-dev",
    title: "Software Development",
    category: "WebAssembly & Cloud",
    description: "Custom WebAssembly engines, distributed microservices, and robust TypeScript platform architecture.",
    icon: Code2,
    cols: "md:col-span-4",
    interactiveType: "code",
  },
  {
    id: "ui-ux",
    title: "UI/UX & Product Design",
    category: "Design Systems & Motion",
    description: "User-centered interfaces, tactile design tokens, and interactive wireframes built for high conversion.",
    icon: Layers,
    cols: "md:col-span-4",
    interactiveType: "ux",
  },
  {
    id: "ecommerce",
    title: "E-Commerce Infrastructure",
    category: "Spatial Commerce",
    description: "Global shopping platforms featuring 3D product viewports, instant checkout flows, and Stripe integration.",
    icon: ShoppingBag,
    cols: "md:col-span-4",
    interactiveType: "ecommerce",
  },
  {
    id: "ai-integrations",
    title: "AI Integrations & Agents",
    category: "Autonomous Intelligence",
    description: "Autonomous LLM agents, vector embedding search, and real-time neural workflows seamlessly embedded into your stack.",
    icon: Bot,
    cols: "md:col-span-4",
    interactiveType: "ai",
  },
  {
    id: "crm-automation",
    title: "CRM & Business Automation",
    category: "Telemetry & Pipelines",
    description: "Automated lead pipelines, live telemetry dashboards, and intelligent workflow automation that scales your business operations.",
    icon: Zap,
    cols: "md:col-span-12",
    interactiveType: "chart",
  },
];

export default function DeadlockBentoGrid() {
  const [activeHover, setActiveHover] = useState<string | null>(null);

  return (
    <section id="services" data-section="services" className="bg-transparent text-[#141418] py-28 md:py-40 relative overflow-hidden">
      <div className="w-content-width mx-auto px-4 md:px-0">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 pb-8 border-b border-[#141418]/15">
          <div>
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#141418]/65 font-mono mb-3">
              <LayoutGrid className="w-3.5 h-3.5 text-[#141418]" />
              <span>CAPABILITIES & SERVICES</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-light tracking-tight text-[#141418]">
              Engineering Capabilities
            </h2>
          </div>
          <p className="text-[#141418]/75 text-sm md:text-base max-w-md mt-4 md:mt-0 font-light leading-relaxed">
            Full-spectrum digital development and spatial design capabilities built for high-scale digital platforms.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {BENTO_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            const isHovered = activeHover === item.id;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                onMouseEnter={() => setActiveHover(item.id)}
                onMouseLeave={() => setActiveHover(null)}
                className={`${item.cols} group relative bg-[#141418]/90 backdrop-blur-md text-white border border-[#141418]/20 rounded-3xl p-8 hover:border-[#141418]/50 transition-all duration-500 overflow-hidden flex flex-col justify-between min-h-[320px]`}
              >
                {/* Background glow on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent transition-opacity duration-500 pointer-events-none ${
                    isHovered ? "opacity-100" : "opacity-0"
                  }`}
                />

                {/* Card Top: Icon & Category */}
                <div className="flex items-center justify-between mb-8 z-10">
                  <div className="w-12 h-12 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-white group-hover:scale-110 group-hover:bg-white group-hover:text-black transition-all duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-mono text-slate-400 uppercase tracking-widest px-3 py-1 rounded-full bg-slate-950 border border-slate-800">
                    {item.category}
                  </span>
                </div>

                {/* Card Micro-Visualizer / Interactive Micro Animation */}
                <div className="relative h-28 my-4 rounded-xl bg-slate-950/80 border border-slate-800/80 p-4 overflow-hidden flex items-center justify-center font-mono text-xs text-slate-400">
                  {item.interactiveType === "3d" && (
                    <div className="w-full flex items-center justify-around">
                      <motion.div
                        animate={{ rotate: isHovered ? 360 : 0 }}
                        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                        className="w-16 h-16 rounded-full border border-dashed border-white/40 flex items-center justify-center"
                      >
                        <div className="w-8 h-8 rounded-full bg-white/10 border border-white/60 flex items-center justify-center text-white text-[10px]">
                          3D
                        </div>
                      </motion.div>
                      <div className="text-[11px] text-slate-300">
                        <div>SHADER: GLSL</div>
                        <div className="text-emerald-400">FPS: 60.0</div>
                      </div>
                    </div>
                  )}

                  {item.interactiveType === "code" && (
                    <div className="w-full text-slate-300 text-[11px] leading-relaxed">
                      <div className="text-slate-500">// WebAssembly execution</div>
                      <div>
                        <span className="text-purple-400">export</span> <span className="text-blue-400">fn</span> <span className="text-amber-300">render_telemetry</span>() {"{"}
                      </div>
                      <div className="pl-4 text-emerald-400">
                        sys::dispatch_buffer();
                      </div>
                      <div>{"}"}</div>
                    </div>
                  )}

                  {item.interactiveType === "ux" && (
                    <div className="w-full flex items-center justify-between gap-2 px-2">
                      <div className="w-1/3 h-12 rounded-lg border border-white/20 bg-white/5 flex items-center justify-center">
                        <span className="w-4 h-4 rounded-full bg-white/40" />
                      </div>
                      <div className="w-1/3 h-12 rounded-lg border border-emerald-400/40 bg-emerald-500/10 flex items-center justify-center">
                        <span className="w-4 h-4 rounded-full bg-emerald-400" />
                      </div>
                      <div className="w-1/3 h-12 rounded-lg border border-white/20 bg-white/5 flex items-center justify-center">
                        <span className="w-4 h-4 rounded-full bg-white/40" />
                      </div>
                    </div>
                  )}

                  {item.interactiveType === "ecommerce" && (
                    <div className="w-full flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <ShoppingBag className="w-5 h-5 text-emerald-400 animate-bounce" />
                        <span className="text-white text-xs">Instant Checkout</span>
                      </div>
                      <span className="text-xs px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        STRIPE READY
                      </span>
                    </div>
                  )}

                  {item.interactiveType === "ai" && (
                    <div className="w-full flex items-center justify-between px-2">
                      <div className="flex items-center gap-2">
                        <Bot className="w-5 h-5 text-cyan-400" />
                        <span className="text-cyan-300 text-xs">Neural Embedding</span>
                      </div>
                      <motion.div
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="inline-flex items-center gap-1 text-[10px] text-slate-400"
                      >
                        <Sparkles className="w-3 h-3 text-amber-300" />
                        <span>LLM Active</span>
                      </motion.div>
                    </div>
                  )}

                  {item.interactiveType === "chart" && (
                    <div className="w-full flex items-end justify-between gap-3 h-16 pt-4">
                      <motion.div animate={{ height: isHovered ? "80%" : "50%" }} className="w-full bg-slate-800 rounded-t" />
                      <motion.div animate={{ height: isHovered ? "100%" : "70%" }} className="w-full bg-white rounded-t" />
                      <motion.div animate={{ height: isHovered ? "60%" : "40%" }} className="w-full bg-slate-700 rounded-t" />
                      <motion.div animate={{ height: isHovered ? "90%" : "85%" }} className="w-full bg-emerald-400 rounded-t" />
                    </div>
                  )}
                </div>

                {/* Card Bottom Content */}
                <div className="z-10 mt-2">
                  <h3 className="text-xl md:text-2xl font-light text-white mb-2">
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
    </section>
  );
}
