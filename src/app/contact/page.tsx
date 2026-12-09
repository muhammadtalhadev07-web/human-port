"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import RepertoireDrawer from "@/components/layout/RepertoireDrawer";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/ui/Reveal";
import Marquee from "@/components/sections/Marquee";
import ContactSection from "@/components/sections/ContactSection";

/* /contact remains available for direct links, while the main
   one-page portfolio scrolls to the same ContactSection on /. */

export default function ContactPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="bg-[#0e0e0e] text-[#f5f5f5] min-h-screen">
      <RepertoireDrawer isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      <Header onMenuToggle={() => setMenuOpen((prev) => !prev)} />

      <main>
        <section className="pt-24 sm:pt-32 pb-16 sm:pb-20 text-center">
          <Reveal>
            <div className="editorial-container">
              <p className="eyebrow">Contact</p>
              <h1 className="hero-display mt-5">
                Let&apos;s Work
                <br />
                <span className="accent-gradient-text">Together</span>
              </h1>
              <p className="mt-6 max-w-xl mx-auto text-base sm:text-lg leading-relaxed text-[#a8a8a8]">
                Tell me about your brand — a logo, packaging, or a full Figma
                design system — and I&apos;ll reply with the next steps.
              </p>
            </div>
          </Reveal>
        </section>

        <Marquee
          variant="cta"
          items={[
            "Figma Designer",
            "Let's Connect",
            "Graphic Designer",
            "Let's Connect",
          ]}
        />

        <ContactSection showHeading={false} />
      </main>

      <Footer />
    </div>
  );
}
