"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import RepertoireDrawer from "@/components/layout/RepertoireDrawer";
import ReaderModal from "@/components/ui/ReaderModal";
import Reveal from "@/components/ui/Reveal";
import HeroSimple from "@/components/sections/HeroSimple";
import Marquee from "@/components/sections/Marquee";
import AboutSection from "@/components/sections/AboutSection";
import ServicesList from "@/components/sections/ServicesList";
import MetricsCards from "@/components/sections/MetricsCards";
import ProjectEstimate from "@/components/sections/ProjectEstimate";
import ConnectBanner from "@/components/sections/ConnectBanner";
import Testimonials from "@/components/sections/Testimonials";
import LogoGrid from "@/components/sections/LogoGrid";
import LatestProjects from "@/components/sections/LatestProjects";
import Footer from "@/components/layout/Footer";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIndex, setModalIndex] = useState(0);

  const toggleMenu = () => setMenuOpen((prev) => !prev);

  const openCase = (index: number) => {
    setModalIndex(index);
    setModalOpen(true);
  };

  return (
    <div id="top" className="bg-[#0e0e0e] text-[#f5f5f5] min-h-screen">
      <RepertoireDrawer isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      <Header onMenuToggle={toggleMenu} />

      <main>
        <HeroSimple />

        <LatestProjects onOpenCase={openCase} />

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
          <ConnectBanner />
        </Reveal>

        <Reveal>
          <Testimonials />
        </Reveal>

        <Reveal>
          <LogoGrid />
        </Reveal>
      </main>

      <Footer />

      <ReaderModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        projectIndex={modalIndex}
      />
    </div>
  );
}
