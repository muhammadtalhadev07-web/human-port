"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import RepertoireDrawer from "@/components/layout/RepertoireDrawer";
import Reveal from "@/components/ui/Reveal";
import HeroSimple from "@/components/sections/HeroSimple";
import Marquee from "@/components/sections/Marquee";
import AboutSection from "@/components/sections/AboutSection";
import ServicesList from "@/components/sections/ServicesList";
import MetricsCards from "@/components/sections/MetricsCards";
import ProjectEstimate from "@/components/sections/ProjectEstimate";
import Testimonials from "@/components/sections/Testimonials";
import LogoGrid from "@/components/sections/LogoGrid";
import LatestProjects from "@/components/sections/LatestProjects";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/layout/Footer";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);

  return (
    <div id="top" className="bg-[#0e0e0e] text-[#f5f5f5] min-h-screen">
      <RepertoireDrawer isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      <Header onMenuToggle={toggleMenu} />

      <main>
        <HeroSimple />

        <LatestProjects />

        <Reveal>
          <AboutSection />
        </Reveal>

        <Marquee
          variant="skills"
          items={["Graphic Design", "Figma UI/UX", "Branding", "Visuals"]}
        />

        <Reveal>
          <ServicesList />
        </Reveal>

        <Reveal>
          <MetricsCards />
        </Reveal>

        <ProjectEstimate />

        <Marquee
          variant="cta"
          items={[
            "Figma Designer",
            "Let's Connect",
            "Graphic Designer",
            "Let's Connect",
          ]}
        />

        <Reveal>
          <Testimonials />
        </Reveal>

        <Reveal>
          <LogoGrid />
        </Reveal>

        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
