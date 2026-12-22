import { Twitter, Linkedin, Github, Instagram, ArrowUp } from "lucide-react";

export default function DeadlockFooter() {
  const logoUrl = "https://storage.googleapis.com/webild/users/user_3NXkQvzCzodOpCCunHriFsxMAuy/uploaded-1797956774556-kcj93u13.png";

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer data-section="footer" className="bg-[#141418]/95 backdrop-blur-md text-white pt-20 pb-12 border-t border-[#141418]/20 relative">
      <div className="w-content-width mx-auto px-4 md:px-0">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-slate-900">
          {/* Brand Col */}
          <div className="md:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <img
                  src={logoUrl}
                  alt="DEADLOCK Logo"
                  className="h-9 w-auto filter brightness-200"
                />
                <span className="text-xl font-light tracking-widest text-white uppercase font-mono">
                  DEADLOCK
                </span>
              </div>
              <p className="text-slate-400 text-sm max-w-sm font-light leading-relaxed mb-6">
                Cinematic digital agency engineering high-performance WebGL portfolio websites, spatial product applications, and autonomous AI systems.
              </p>
            </div>

            <div className="text-xs font-mono text-slate-500">
              © {new Date().getFullYear()} DEADLOCK DIGITAL AGENCY. ALL RIGHTS RESERVED.
            </div>
          </div>

          {/* Nav Links Col 1 */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-6">
              Navigation
            </h4>
            <ul className="space-y-3 text-sm font-light text-slate-300">
              <li>
                <a href="#projects" className="hover:text-white transition-colors">
                  Selected Work
                </a>
              </li>
              <li>
                <a href="#crew" className="hover:text-white transition-colors">
                  The Minds Behind
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About & Testimonials
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Capabilities & Bento
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact & Inquiries
                </a>
              </li>
            </ul>
          </div>

          {/* Socials & Contact Info */}
          <div className="md:col-span-4 flex flex-col justify-between">
            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-6">
                Direct Contact
              </h4>
              <p className="text-sm font-light text-slate-300 mb-2">
                
              </p>
              <p className="text-xs font-mono text-slate-500 mb-6">
                San Francisco, CA • Remote Global Studio
              </p>
            </div>

            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-4">
                Social Networks
              </h4>
              <div className="flex items-center gap-3">
                <a
                  href="#"
                  className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-600 transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-600 transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-600 transition-colors"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-600 transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar & Scroll to top */}
        <div className="pt-8 flex items-center justify-between text-xs text-slate-500 font-mono">
          <span>DEADLOCK DIGITAL PLATFORM</span>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer group"
          >
            <span>BACK TO TOP</span>
            <div className="w-6 h-6 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center group-hover:border-white transition-colors">
              <ArrowUp className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
