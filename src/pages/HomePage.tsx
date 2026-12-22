import { StyleProvider } from "@/components/ui/StyleProvider";
import ParticleHero from "@/components/sections/hero/ParticleHero";
import ProjectShowcase from "@/components/sections/projects/ProjectShowcase";
import CrewProfiles from "@/components/sections/team/CrewProfiles";
import DeadlockAboutSection from "@/components/sections/about/DeadlockAboutSection";
import DeadlockBentoGrid from "@/components/sections/features/DeadlockBentoGrid";
import DeadlockContactSection from "@/components/sections/contact/DeadlockContactSection";
import CustomCursor from "@/components/ui/CustomCursor";

export default function HomePage() {
  return (
    <StyleProvider siteBackground="none" heroBackground="none" buttonVariant="stagger">
      <CustomCursor />

      {/* 1. Animated Particle Hero */}
      <div id="hero" data-section="hero">
        <ParticleHero
          logoUrl="https://storage.googleapis.com/webild/users/user_3NXkQvzCzodOpCCunHriFsxMAuy/uploaded-1797956774556-kcj93u13.png"
          tagline="Engineering Digital Experiences"
        />
      </div>

      {/* 2. Project Showcase */}
      <div id="projects" data-section="projects">
        <ProjectShowcase />
      </div>

      {/* 3. Crew Profiles */}
      <div id="crew" data-section="crew">
        <CrewProfiles />
      </div>

      {/* 4. About & Process */}
      <DeadlockAboutSection />

      {/* 5. Feature Bento Grid */}
      <div id="services" data-section="services">
        <DeadlockBentoGrid />
      </div>

      {/* 6. Contact Section */}
      <div id="contact" data-section="contact">
        <DeadlockContactSection />
      </div>
    </StyleProvider>
  );
}
