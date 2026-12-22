import { motion } from "motion/react";
import { Github, Linkedin, Twitter } from "lucide-react";

interface CrewMember {
  name: string;
  designation: string;
  expertise: string;
  bio: string;
  imageSrc: string;
  socials: { twitter?: string; linkedin?: string; github?: string };
}

const CREW_MEMBERS: CrewMember[] = [
  {
    name: "B S KOUSHIK",
    designation: "Founder & Creative Designer",
    expertise: "Creative Direction • Spatial Design",
    bio: "Pioneering immersive digital storytelling and high-impact web design systems for world-class technology brands.",
    imageSrc: "https://img.b2bpic.net/free-photo/business-person-planning-alternative-energies_23-2149205429.jpg",
    socials: { twitter: "#", linkedin: "#", github: "#" },
  },
  {
    name: "DHRUVA D",
    designation: "Founder & Head of Autonomous Systems",
    expertise: "AI Integrations • System Architecture",
    bio: "Building enterprise AI frameworks, high-throughput backend services, and scalable web engines.",
    imageSrc: "https://img.b2bpic.net/free-photo/office-worker-pointing-out-wrong-accounting-data-while-expectant-mother-having-clipboard-hand-marketing-company-employees-reviewing-profitable-strategy-ideas-project-startup-partners_482257-38643.jpg",
    socials: { twitter: "#", linkedin: "#", github: "#" },
  },
];

export default function CrewProfiles() {
  return (
    <section id="crew" data-section="crew" className="bg-transparent text-[#141418] py-28 md:py-40 relative overflow-hidden">
      <div className="w-content-width mx-auto px-4 md:px-0 relative z-10">
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 pb-8 border-b border-[#141418]/15">
          <div>
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#141418]/65 font-mono mb-3">
              <span className="w-2 h-2 rounded-full bg-[#141418] animate-pulse" />
              <span>THE TEAM</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-light tracking-tight text-[#141418]">
              The Minds Behind DEADLOCK
            </h2>
          </div>
          <p className="text-[#141418]/75 text-sm md:text-base max-w-md mt-4 md:mt-0 font-light leading-relaxed">
            Engineers, designers, and creative directors building the next generation of interactive web experiences.
          </p>
        </div>

        {/* Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CREW_MEMBERS.map((member, idx) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group relative bg-slate-900/60 border border-slate-800/80 rounded-2xl overflow-hidden hover:border-slate-600 transition-all duration-500 flex flex-col justify-between"
            >
              {/* Editorial Portrait Container */}
              <div className="relative h-[380px] w-full overflow-hidden bg-slate-950">
                <img
                  src={member.imageSrc}
                  alt={member.name}
                  className="w-full h-full object-cover filter grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                />

                {/* Scrim Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                {/* Floating Social Icons */}
                <div className="absolute top-4 right-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {member.socials.twitter && (
                    <a
                      href={member.socials.twitter}
                      className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors"
                      aria-label={`${member.name} Twitter`}
                    >
                      <Twitter className="w-4 h-4" />
                    </a>
                  )}
                  {member.socials.linkedin && (
                    <a
                      href={member.socials.linkedin}
                      className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors"
                      aria-label={`${member.name} LinkedIn`}
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  )}
                  {member.socials.github && (
                    <a
                      href={member.socials.github}
                      className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors"
                      aria-label={`${member.name} GitHub`}
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                </div>

                {/* Name & Designation overlay */}
                <div className="absolute bottom-4 left-6 right-6">
                  <span className="text-[11px] font-mono text-slate-400 uppercase tracking-widest block mb-1">
                    {member.expertise}
                  </span>
                  <h3 className="text-2xl font-light text-white tracking-tight">
                    {member.name}
                  </h3>
                  <p className="text-sm text-slate-300 font-light">
                    {member.designation}
                  </p>
                </div>
              </div>

              {/* Biography Section */}
              <div className="p-6 bg-slate-900/40 border-t border-slate-800/60">
                <p className="text-xs md:text-sm text-slate-400 font-light leading-relaxed">
                  {member.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
