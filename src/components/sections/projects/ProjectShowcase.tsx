import { useState, useEffect, useRef, useMemo, type MouseEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Monitor,
  Smartphone,
  Tablet,
  ArrowUpRight,
  Sparkles,
  Grid,
  Cpu,
  Activity,
  Maximize2,
  X,
  Zap,
  Eye,
  SlidersHorizontal,
} from "lucide-react";
import LiquidGlassCarousel, { type LiquidGlassItem } from "./LiquidGlassCarousel";

interface ProjectMetric {
  label: string;
  value: string;
}

interface ProjectTelemetry {
  fps: string;
  latency: string;
  shaderNodes: string;
}

interface Project {
  id: string;
  number: string;
  title: string;
  client: string;
  category: "Hospitality & F&B" | "Industrial & SaaS" | "E-Commerce & Retail";
  tagline: string;
  description: string;
  architecturalHighlights: string[];
  metrics: ProjectMetric[];
  telemetry: ProjectTelemetry;
  desktopImage: string;
  tabletImage: string;
  mobileImage: string;
  tags: string[];
  liveUrl: string;
  year: string;
}

const PROJECTS: Project[] = [
  {
    id: "white-teak-coffee-roasters",
    number: "01",
    title: "White Teak Coffee Roasters",
    client: "White Teak Coffee Roasters",
    category: "Hospitality & F&B",
    year: "2026",
    tagline: "Specialty Coffee Roastery & All-Day Café",
    description:
      "Specialty coffee roastery & all-day café website featuring menus, brand story, and outlets across Mysuru, Bengaluru & Hyderabad.",
    architecturalHighlights: [
      "Multi-city outlet showcase covering Mysuru, Bengaluru, and Hyderabad locations",
      "Interactive café and roastery menu presentation with brand storytelling",
      "Responsive layout engineered for seamless browsing on mobile and desktop",
    ],
    metrics: [
      { label: "Outlets Featured", value: "3 Cities" },
      { label: "Menu Experience", value: "Interactive" },
      { label: "Performance", value: "Fast" },
    ],
    telemetry: {
      fps: "Realtime",
      latency: "1.2 ms",
      shaderNodes: "Active",
    },
    desktopImage: "/projects/whiteteak.png",
    tabletImage: "/projects/whiteteak.png",
    mobileImage: "/projects/whiteteak.png",
    tags: ["Brand Story", "Menus", "Multi-Outlet", "Responsive UI"],
    liveUrl: "https://www.whiteteakroasters.com/",
  },
  {
    id: "vanasuru",
    number: "02",
    title: "Vanasuru",
    client: "Vanasuru Retreat",
    category: "Hospitality & F&B",
    year: "2026",
    tagline: "Luxury Nature Retreat & Room Booking",
    description:
      "Luxury nature retreat website & room booking platform with suites, experiences, events, and WhatsApp reservations.",
    architecturalHighlights: [
      "Suite & accommodation showcase with curated nature experiences and events",
      "Direct WhatsApp reservation flow for frictionless guest booking",
      "Editorial visual hierarchy highlighting sanctuary architecture and grounds",
    ],
    metrics: [
      { label: "Booking Flow", value: "WhatsApp" },
      { label: "Experiences", value: "Curated" },
      { label: "Load Speed", value: "Optimized" },
    ],
    telemetry: {
      fps: "Fluid",
      latency: "1.0 ms",
      shaderNodes: "Active",
    },
    desktopImage: "/projects/vanasuru.png",
    tabletImage: "/projects/vanasuru.png",
    mobileImage: "/projects/vanasuru.png",
    tags: ["Hospitality", "Room Booking", "WhatsApp API", "Events"],
    liveUrl: "https://www.vanasuru.com/",
  },
  {
    id: "gokulam",
    number: "03",
    title: "Gokulam",
    client: "Gokulam Official",
    category: "Hospitality & F&B",
    year: "2026",
    tagline: "Authentic Pure-Veg South Indian Restaurant",
    description:
      "Authentic pure-veg South Indian restaurant brand site with location-wise menus, experiences, and outlet details.",
    architecturalHighlights: [
      "Location-wise menu system tailored for each restaurant outlet",
      "Rich culinary storytelling celebrating authentic South Indian heritage",
      "Clear outlet finder with timings, directions, and dining experiences",
    ],
    metrics: [
      { label: "Menus", value: "Location-Wise" },
      { label: "Cuisine", value: "Pure-Veg" },
      { label: "UX Flow", value: "Seamless" },
    ],
    telemetry: {
      fps: "Realtime",
      latency: "1.5 ms",
      shaderNodes: "Active",
    },
    desktopImage: "/projects/gokulam.png",
    tabletImage: "/projects/gokulam.png",
    mobileImage: "/projects/gokulam.png",
    tags: ["Restaurant", "Location Menus", "Outlets", "Brand Site"],
    liveUrl: "https://www.gokulamofficial.com/",
  },
  {
    id: "hindustan-saw-mills",
    number: "04",
    title: "Hindustan Saw Mills & Wood Industries",
    client: "Hindustan Saw Mills",
    category: "Industrial & SaaS",
    year: "2026",
    tagline: "Timber & Wood Industries Business Platform",
    description:
      "Business website for Hindustan Saw Mills & Wood Industries.",
    architecturalHighlights: [
      "Industrial product catalog and timber processing capabilities overview",
      "Direct B2B inquiry and contact pathways for commercial buyers",
      "Clean, reliable corporate web presence built for fast loading",
    ],
    metrics: [
      { label: "Sector", value: "Timber & Wood" },
      { label: "Lead Capture", value: "B2B Direct" },
      { label: "Reliability", value: "High" },
    ],
    telemetry: {
      fps: "Fluid",
      latency: "0.9 ms",
      shaderNodes: "Active",
    },
    desktopImage: "/projects/hindustan-saw-mills.png",
    tabletImage: "/projects/hindustan-saw-mills.png",
    mobileImage: "/projects/hindustan-saw-mills.png",
    tags: ["Industrial", "B2B", "Corporate Site", "Web"],
    liveUrl: "https://www.hindustansawmills.com/",
  },
  {
    id: "hindustan-timber-calculator",
    number: "05",
    title: "Hindustan Timber Calculator",
    client: "Hindustan Saw Mills",
    category: "Industrial & SaaS",
    year: "2026",
    tagline: "Multi-Tenant Timber Calculator & Proforma App",
    description:
      "Multi-tenant timber calculator & proforma invoice web application with admin dashboard.",
    architecturalHighlights: [
      "Multi-tenant workspace architecture isolating tenant data and pricing",
      "Instant cubic-feet / timber volume calculation and proforma invoice generation",
      "Full-featured admin dashboard for managing rates, quotes, and records",
    ],
    metrics: [
      { label: "Architecture", value: "Multi-Tenant" },
      { label: "Invoicing", value: "Proforma PDF" },
      { label: "Admin Panel", value: "Included" },
    ],
    telemetry: {
      fps: "Realtime",
      latency: "0.8 ms",
      shaderNodes: "Active",
    },
    desktopImage: "/projects/hindustan-timber-calc.jpg",
    tabletImage: "/projects/hindustan-timber-calc.jpg",
    mobileImage: "/projects/hindustan-timber-calc.jpg",
    tags: ["Multi-Tenant", "Calculator", "Proforma Invoice", "Admin Dashboard"],
    liveUrl: "https://calcy.hindustansawmills.com/",
  },
  {
    id: "lalitha-jewellery-mart",
    number: "06",
    title: "Lalitha Jewellery Mart",
    client: "Lalitha Jewellery Mart",
    category: "E-Commerce & Retail",
    year: "2026",
    tagline: "Custom Jewellery Shop & Admin Dashboard",
    description:
      "Custom jewellery shop website for Lalitha Jewellery Mart with a secure admin dashboard integrated with Google Authentication.",
    architecturalHighlights: [
      "Bespoke jewellery storefront designed to showcase fine craftsmanship",
      "Secure admin dashboard protected by Google Authentication",
      "Real-time product and collection management from the admin portal",
    ],
    metrics: [
      { label: "Auth", value: "Google OAuth" },
      { label: "Storefront", value: "Custom" },
      { label: "Admin Portal", value: "Secured" },
    ],
    telemetry: {
      fps: "Realtime",
      latency: "1.1 ms",
      shaderNodes: "Active",
    },
    desktopImage: "/projects/lalitha-jewellery-mart.jpg",
    tabletImage: "/projects/lalitha-jewellery-mart.jpg",
    mobileImage: "/projects/lalitha-jewellery-mart.jpg",
    tags: ["Jewellery", "Google Auth", "Admin Dashboard", "E-Commerce"],
    liveUrl: "https://legacy-unveiled-two.vercel.app/",
  },
  {
    id: "ecommerce-inventory-system",
    number: "07",
    title: "E-Commerce & Inventory System (Demo)",
    client: "Retail Platform Demo",
    category: "E-Commerce & Retail",
    year: "2026",
    tagline: "Integrated Storefront & Real-Time Inventory",
    description:
      "Integrated e-commerce storefront and real-time inventory management platform for retail shops.",
    architecturalHighlights: [
      "Unified retail storefront synced with live stock and SKU levels",
      "Real-time inventory tracking, order updates, and product management",
      "Built for retail shops needing fast catalog and stock operations",
    ],
    metrics: [
      { label: "Inventory Sync", value: "Real-Time" },
      { label: "Storefront", value: "Integrated" },
      { label: "Target", value: "Retail Shops" },
    ],
    telemetry: {
      fps: "Fluid",
      latency: "1.0 ms",
      shaderNodes: "Active",
    },
    desktopImage: "/projects/ecommerce-inventory.png",
    tabletImage: "/projects/ecommerce-inventory.png",
    mobileImage: "/projects/ecommerce-inventory.png",
    tags: ["E-Commerce", "Inventory", "Real-Time Sync", "Retail"],
    liveUrl: "https://shop-demo-server-umber.vercel.app/",
  },
];

type ViewMode = "carousel" | "grid" | "matrix";
type DeviceMode = "desktop" | "tablet" | "mobile";
type CategoryFilter = "ALL" | "Hospitality & F&B" | "Industrial & SaaS" | "E-Commerce & Retail";

export default function ProjectShowcase() {
  const [viewMode, setViewMode] = useState<ViewMode>("carousel");
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("ALL");
  const [activeCarouselIndex, setActiveCarouselIndex] = useState(0);
  const [selectedProjectModal, setSelectedProjectModal] = useState<Project | null>(null);
  const [deviceModes, setDeviceModes] = useState<Record<string, DeviceMode>>({});
  const carouselContainerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Card Mouse Tilt states for Grid View
  const [tiltMap, setTiltMap] = useState<Record<string, { x: number; y: number }>>({});

  const filteredProjects = useMemo(
    () =>
      PROJECTS.filter((p) =>
        activeCategory === "ALL" ? true : p.category === activeCategory
      ),
    [activeCategory]
  );

  // Keep activeCarouselIndex in bounds when category changes
  useEffect(() => {
    if (activeCarouselIndex >= filteredProjects.length) {
      setActiveCarouselIndex(0);
    }
  }, [activeCategory, filteredProjects.length, activeCarouselIndex]);

  // Scroll listener for sticky scroll animated liquid glass carousel
  useEffect(() => {
    if (viewMode !== "carousel") return;

    const handleScroll = () => {
      const el = carouselContainerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const totalScrollable = rect.height - windowHeight;

      if (totalScrollable <= 0) {
        setScrollProgress(0);
        return;
      }

      const current = -rect.top;
      const rawProgress = current / totalScrollable;
      const progress = Math.max(0, Math.min(1, rawProgress));
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [viewMode, filteredProjects.length]);

  const handleStepClick = (index: number) => {
    const el = carouselContainerRef.current;
    if (!el || filteredProjects.length <= 1) return;
    const rect = el.getBoundingClientRect();
    const scrollTop = window.scrollY + rect.top;
    const totalScrollable = rect.height - window.innerHeight;
    const targetProgress = index / (filteredProjects.length - 1);
    const targetY = scrollTop + targetProgress * totalScrollable;

    window.scrollTo({
      top: targetY,
      behavior: "smooth",
    });
  };

  const toggleDeviceMode = (projectId: string, mode: DeviceMode) => {
    setDeviceModes((prev) => ({ ...prev, [projectId]: mode }));
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>, id: string) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;

    setTiltMap((prev) => ({ ...prev, [id]: { x: rotateX, y: rotateY } }));
  };

  const handleMouseLeave = (id: string) => {
    setTiltMap((prev) => ({ ...prev, [id]: { x: 0, y: 0 } }));
  };

  const activeProject = filteredProjects[activeCarouselIndex] || filteredProjects[0];

  const glassItems: LiquidGlassItem[] = useMemo(
    () =>
      filteredProjects.map((p) => ({
        image: p.desktopImage,
        title: p.title,
        subtitle: `${p.number} — ${p.tagline}`,
        alt: p.title,
        href: p.liveUrl,
      })),
    [filteredProjects]
  );

  return (
    <section
      id="projects"
      data-section="projects"
      className="bg-slate-950 text-white relative overflow-hidden"
    >
      {/* Background subtle noise grid matching Crew & Bento sections */}
      <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:24px_24px] opacity-20 pointer-events-none z-0" />

      {/* ========================================================= */}
      {/* VIEW MODE 1: FULL-PAGE LIQUID GLASS REFRACTION EXPERIENCE */}
      {/* ========================================================= */}
      {viewMode === "carousel" && filteredProjects.length > 0 && (
        <div ref={carouselContainerRef} className="relative h-screen w-full bg-slate-950">
          <div className="h-full w-full flex flex-col justify-end p-4 md:p-8 overflow-hidden relative">
            {/* Full-Page WebGL Liquid Glass Lens Canvas */}
            <div className="absolute inset-0 z-0">
              <LiquidGlassCarousel
                items={glassItems}
                lensColor="#38bdf8"
                autoScrollSpeed={70}
                onActiveChange={(index) => setActiveCarouselIndex(index)}
                onSelectProject={(index) => {
                  if (filteredProjects[index]) {
                    setSelectedProjectModal(filteredProjects[index]);
                  }
                }}
                fullPage
              />
            </div>
          </div>
        </div>
      )}

      {/* Container wrapper for GRID and MATRIX views */}
      {viewMode !== "carousel" && (
        <div className="w-content-width mx-auto px-4 md:px-0 py-28 md:py-40 relative z-10">
          {/* Section Top Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 pb-8 border-b border-slate-800 gap-8">
            <div>
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-slate-400 font-mono mb-3">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span>LIQUID GLASS PORTFOLIO</span>
              </div>

              <h2 className="text-4xl md:text-6xl font-light tracking-tight text-white">
                Selected Work & Innovation
              </h2>

              <p className="text-slate-400 text-sm md:text-base max-w-xl mt-3 font-light leading-relaxed">
                Interactive case studies rendered with telemetry analytics and detailed architectural highlights.
              </p>
            </div>

            {/* View Mode Controls */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <div className="inline-flex items-center p-1 bg-slate-900 border border-slate-800 rounded-full font-mono text-xs">
                <button
                  onClick={() => setViewMode("carousel")}
                  className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                    (viewMode as string) === "carousel"
                      ? "bg-white text-slate-950 font-medium shadow-sm"
                      : "text-slate-400 hover:text-white"
                  }`}
                  title="Full-Page Liquid Glass Refraction"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>FULL GLASS</span>
                </button>

                <button
                  onClick={() => setViewMode("grid")}
                  className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                    (viewMode as string) === "grid"
                      ? "bg-white text-slate-950 font-medium shadow-sm"
                      : "text-slate-400 hover:text-white"
                  }`}
                  title="Interactive Telemetry Grid View"
                >
                  <Grid className="w-3.5 h-3.5" />
                  <span>GRID</span>
                </button>

                <button
                  onClick={() => setViewMode("matrix")}
                  className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                    (viewMode as string) === "matrix"
                      ? "bg-white text-slate-950 font-medium shadow-sm"
                      : "text-slate-400 hover:text-white"
                  }`}
                  title="Technical Telemetry Matrix View"
                >
                  <Cpu className="w-3.5 h-3.5" />
                  <span>MATRIX</span>
                </button>
              </div>
            </div>
          </div>

          {/* Category Filters Bar */}
          <div className="flex flex-wrap items-center gap-2 mb-10">
            <span className="text-xs font-mono text-slate-500 uppercase tracking-widest mr-2 flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5" /> Filter:
            </span>
            {(["ALL", "Hospitality & F&B", "Industrial & SaaS", "E-Commerce & Retail"] as CategoryFilter[]).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer border ${
                  activeCategory === cat
                    ? "bg-white text-slate-950 border-white font-medium shadow-sm"
                    : "bg-slate-900/60 text-slate-400 border-slate-800 hover:border-slate-600 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="w-content-width mx-auto px-4 md:px-0 relative z-10">

        {/* ========================================================= */}
        {/* VIEW MODE 2: INTERACTIVE TELEMETRY GRID VIEW               */}
        {/* ========================================================= */}
        {viewMode === "grid" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project) => {
              const currentDevice = deviceModes[project.id] || "desktop";
              const displayImage =
                currentDevice === "desktop"
                  ? project.desktopImage
                  : currentDevice === "tablet"
                  ? project.tabletImage
                  : project.mobileImage;

              const tilt = tiltMap[project.id] || { x: 0, y: 0 };

              return (
                <motion.div
                  key={project.id}
                  onMouseMove={(e) => handleMouseMove(e, project.id)}
                  onMouseLeave={() => handleMouseLeave(project.id)}
                  animate={{ rotateX: tilt.x, rotateY: tilt.y }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className="bg-slate-900/60 border border-slate-800/80 rounded-2xl md:rounded-3xl p-6 md:p-8 flex flex-col justify-between hover:border-slate-600 transition-all duration-500 relative group overflow-hidden shadow-xl"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* Subtle Mouse Glow */}
                  <div className="absolute -inset-px bg-gradient-to-r from-white/10 via-transparent to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  <div>
                    {/* Top Header info */}
                    <div className="flex items-center justify-between mb-4 font-mono text-xs text-slate-400">
                      <div className="flex items-center gap-2">
                        <span className="text-white font-bold">{project.number}</span>
                        <span>/</span>
                        <span className="uppercase text-slate-300">{project.category}</span>
                      </div>
                      <span className="text-slate-500">{project.year}</span>
                    </div>

                    <h3 className="text-2xl md:text-3xl font-light text-white mb-1 group-hover:text-slate-200 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-400 font-mono uppercase tracking-wider mb-4">{project.tagline}</p>

                    <p className="text-slate-300 text-sm font-light leading-relaxed mb-6">
                      {project.description}
                    </p>

                    {/* Image Viewport Frame */}
                    <div className="bg-slate-950 rounded-2xl p-2.5 border border-slate-800 mb-6 overflow-hidden">
                      <div className="flex items-center justify-between pb-2 px-1 text-[10px] font-mono text-slate-500 border-b border-slate-800/80 mb-2">
                        <div className="flex items-center gap-1">
                          <span className="w-2 h-2 rounded-full bg-rose-500/80" />
                          <span className="w-2 h-2 rounded-full bg-amber-500/80" />
                          <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => toggleDeviceMode(project.id, "desktop")}
                            className={`px-2 py-0.5 rounded-full ${
                              currentDevice === "desktop" ? "bg-white text-black font-medium" : "text-slate-400 hover:text-white"
                            }`}
                          >
                            D
                          </button>
                          <button
                            onClick={() => toggleDeviceMode(project.id, "tablet")}
                            className={`px-2 py-0.5 rounded-full ${
                              currentDevice === "tablet" ? "bg-white text-black font-medium" : "text-slate-400 hover:text-white"
                            }`}
                          >
                            T
                          </button>
                          <button
                            onClick={() => toggleDeviceMode(project.id, "mobile")}
                            className={`px-2 py-0.5 rounded-full ${
                              currentDevice === "mobile" ? "bg-white text-black font-medium" : "text-slate-400 hover:text-white"
                            }`}
                          >
                            M
                          </button>
                        </div>
                      </div>

                      <div className="relative rounded-xl overflow-hidden bg-slate-950 h-52 flex justify-center items-center">
                        <img
                          src={displayImage}
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-full bg-slate-950 border border-slate-800 text-slate-400 text-[11px] font-mono"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Bottom Actions */}
                  <div className="flex items-center justify-between pt-4 border-t border-slate-800/80">
                    <button
                      onClick={() => setSelectedProjectModal(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-300 hover:text-white transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-white" />
                      <span>Brief & Shaders</span>
                    </button>

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono text-slate-300 hover:text-white transition-colors cursor-pointer"
                    >
                      <span>Explore</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* ========================================================= */}
        {/* VIEW MODE 3: TECHNICAL TELEMETRY MATRIX VIEW                */}
        {/* ========================================================= */}
        {viewMode === "matrix" && (
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl md:rounded-3xl p-6 md:p-8 backdrop-blur-xl shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-500 uppercase tracking-widest pb-4">
                    <th className="py-4 px-4">#</th>
                    <th className="py-4 px-4">PROJECT & CLIENT</th>
                    <th className="py-4 px-4">CATEGORY</th>
                    <th className="py-4 px-4">TELEMETRY</th>
                    <th className="py-4 px-4">KEY METRIC</th>
                    <th className="py-4 px-4 text-right">ACTION</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-300">
                  {filteredProjects.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-800/30 transition-colors group">
                      <td className="py-5 px-4 text-white font-bold">{p.number}</td>
                      <td className="py-5 px-4">
                        <div className="font-sans font-medium text-white text-base group-hover:text-slate-200 transition-colors">
                          {p.title}
                        </div>
                        <div className="text-[11px] text-slate-500">{p.client}</div>
                      </td>
                      <td className="py-5 px-4">
                        <span className="px-2.5 py-1 rounded-full bg-slate-950 border border-slate-800 text-slate-300 text-[11px]">
                          {p.category}
                        </span>
                      </td>
                      <td className="py-5 px-4 text-slate-400">
                        <div className="flex items-center gap-3">
                          <span className="text-emerald-400 flex items-center gap-1">
                            <Activity className="w-3 h-3" /> {p.telemetry.fps}
                          </span>
                          <span className="text-slate-300">{p.telemetry.latency}</span>
                        </div>
                      </td>
                      <td className="py-5 px-4 text-white font-medium">{p.metrics[0]?.value}</td>
                      <td className="py-5 px-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            onClick={() => setSelectedProjectModal(p)}
                            className="px-3 py-1.5 rounded-full bg-slate-800 hover:bg-white hover:text-black text-white text-[11px] font-mono transition-colors cursor-pointer"
                          >
                            Details
                          </button>
                          <a
                            href={p.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="p-1.5 rounded-full bg-white hover:bg-slate-200 text-slate-950 transition-colors cursor-pointer"
                          >
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* INNOVATIVE LIGHTBOX MODAL */}
        <AnimatePresence>
          {selectedProjectModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
              onClick={() => setSelectedProjectModal(null)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-slate-950 border border-slate-800 rounded-2xl md:rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-10 shadow-2xl relative text-white"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProjectModal(null)}
                  className="absolute top-6 right-6 p-2 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Modal Header */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 font-mono text-xs text-slate-400 mb-2">
                    <span>{selectedProjectModal.number}</span>
                    <span>/</span>
                    <span className="uppercase">{selectedProjectModal.category}</span>
                    <span>/</span>
                    <span className="text-slate-500">{selectedProjectModal.client}</span>
                  </div>
                  <h3 className="text-3xl md:text-5xl font-light text-white mb-2 tracking-tight">
                    {selectedProjectModal.title}
                  </h3>
                  <p className="text-slate-400 text-xs font-mono uppercase tracking-wider">{selectedProjectModal.tagline}</p>
                </div>

                {/* Device Viewport Selector in Modal */}
                <div className="mb-4 flex items-center justify-between">
                  <div className="inline-flex items-center gap-1 p-1 bg-slate-900 rounded-full border border-slate-800 font-mono text-xs">
                    <button
                      onClick={() => toggleDeviceMode(selectedProjectModal.id, "desktop")}
                      className={`flex items-center gap-1.5 px-3 py-1 rounded-full transition-all cursor-pointer ${
                        (deviceModes[selectedProjectModal.id] || "desktop") === "desktop"
                          ? "bg-white text-black font-medium"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      <Monitor className="w-3.5 h-3.5" />
                      <span>Desktop</span>
                    </button>
                    <button
                      onClick={() => toggleDeviceMode(selectedProjectModal.id, "tablet")}
                      className={`flex items-center gap-1.5 px-3 py-1 rounded-full transition-all cursor-pointer ${
                        deviceModes[selectedProjectModal.id] === "tablet"
                          ? "bg-white text-black font-medium"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      <Tablet className="w-3.5 h-3.5" />
                      <span>Tablet</span>
                    </button>
                    <button
                      onClick={() => toggleDeviceMode(selectedProjectModal.id, "mobile")}
                      className={`flex items-center gap-1.5 px-3 py-1 rounded-full transition-all cursor-pointer ${
                        deviceModes[selectedProjectModal.id] === "mobile"
                          ? "bg-white text-black font-medium"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      <Smartphone className="w-3.5 h-3.5" />
                      <span>Mobile</span>
                    </button>
                  </div>

                  <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 animate-pulse" /> Live Telemetry
                  </span>
                </div>

                {/* Preview Image */}
                <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 mb-8 flex items-center justify-center min-h-[300px]">
                  <img
                    src={
                      (deviceModes[selectedProjectModal.id] || "desktop") === "mobile"
                        ? selectedProjectModal.mobileImage
                        : deviceModes[selectedProjectModal.id] === "tablet"
                        ? selectedProjectModal.tabletImage
                        : selectedProjectModal.desktopImage
                    }
                    alt={selectedProjectModal.title}
                    className="w-full h-auto max-h-[420px] object-cover"
                  />
                </div>

                {/* Metrics Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                  {selectedProjectModal.metrics.map((m, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 font-mono"
                    >
                      <div className="text-xs text-slate-500 mb-1">{m.label}</div>
                      <div className="text-2xl font-light text-white">{m.value}</div>
                    </div>
                  ))}
                </div>

                {/* Architectural Breakdown */}
                <div className="mb-8">
                  <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-white" /> Architectural Highlights
                  </h4>
                  <ul className="space-y-3">
                    {selectedProjectModal.architecturalHighlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-slate-300 text-sm font-light leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer Modal Actions */}
                <div className="flex items-center justify-between pt-6 border-t border-slate-800">
                  <div className="flex flex-wrap gap-2">
                    {selectedProjectModal.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-400 text-xs font-mono"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <a
                    href={selectedProjectModal.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-slate-950 font-mono text-xs uppercase tracking-widest font-medium hover:bg-slate-200 transition-colors cursor-pointer"
                  >
                    <span>Launch Project</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
