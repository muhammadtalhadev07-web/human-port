"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import RepertoireDrawer from "@/components/layout/RepertoireDrawer";
import ReaderModal from "@/components/ui/ReaderModal";
import HeroSimple from "@/components/sections/HeroSimple";
import Marquee from "@/components/sections/Marquee";
import AboutSection from "@/components/sections/AboutSection";
import ServicesList from "@/components/sections/ServicesList";
import MetricsCards from "@/components/sections/MetricsCards";
import ConnectBanner from "@/components/sections/ConnectBanner";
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

        <Marquee
          items={[
            "Figma UI/UX",
            "Logo Design",
            "Brand Identity",
            "Packaging",
            "Print",
            "Social Media",
          ]}
        />

        <AboutSection />

        <ServicesList />

        <MetricsCards />

        <Marquee
          items={[
            "Let's Connect",
            "Start a Project",
            "Let's Connect",
            "Work Together",
          ]}
        />

        <ConnectBanner />

        <LogoGrid />

        <LatestProjects onOpenCase={openCase} />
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
