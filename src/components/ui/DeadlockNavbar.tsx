import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";

export default function DeadlockNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const logoUrl =
    "https://storage.googleapis.com/webild/users/user_3NXkQvzCzodOpCCunHriFsxMAuy/uploaded-1797956774556-kcj93u13.png";

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Projects", href: "#projects" },
    { name: "Crew", href: "#crew" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-50 pointer-events-none p-4 md:p-6 transition-all">
      <div className="w-content-width mx-auto flex items-center justify-between">
        {/* Brand Logo & Name */}
        <a
          href="#"
          className={`pointer-events-auto flex items-center gap-3 px-4 py-2.5 rounded-full backdrop-blur-xl border transition-all duration-300 ${
            isScrolled
              ? "bg-black/80 border-slate-800 shadow-xl"
              : "bg-black/40 border-white/10"
          }`}
        >
          <img
            src={logoUrl}
            alt="DEADLOCK Monogram"
            className="h-6 w-auto filter brightness-200"
          />
          <span className="text-sm font-semibold tracking-widest text-white uppercase font-mono">
            DEADLOCK
          </span>
        </a>

        {/* Desktop Nav Items */}
        <nav
          className={`hidden md:flex pointer-events-auto items-center gap-1 p-1.5 rounded-full backdrop-blur-xl border transition-all duration-300 ${
            isScrolled
              ? "bg-black/80 border-slate-800 shadow-xl"
              : "bg-black/40 border-white/10"
          }`}
        >
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex pointer-events-auto">
          <a
            href="#contact"
            className="px-5 py-2.5 rounded-full bg-white text-slate-950 hover:bg-slate-200 text-xs font-mono uppercase tracking-widest font-semibold transition-all shadow-lg hover:scale-105 active:scale-95"
          >
            Start Project
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden pointer-events-auto w-10 h-10 rounded-full bg-black/80 border border-slate-800 text-white flex items-center justify-center cursor-pointer"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="pointer-events-auto mt-3 mx-auto w-content-width bg-slate-950/95 border border-slate-800 backdrop-blur-2xl rounded-3xl p-6 text-white shadow-2xl md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-light text-slate-200 hover:text-white py-2 border-b border-slate-900"
                >
                  {item.name}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 w-full py-3 text-center rounded-xl bg-white text-slate-950 font-semibold text-sm uppercase tracking-wider font-mono"
              >
                Start Project
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
