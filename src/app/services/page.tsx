"use client";

import { useState } from "react";
import {
  Frame,
  PenTool,
  Palette,
  Image as ImageIcon,
  Package,
  type LucideIcon,
} from "lucide-react";
import Header from "@/components/layout/Header";
import RepertoireDrawer from "@/components/layout/RepertoireDrawer";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/ui/Reveal";
import Marquee from "@/components/sections/Marquee";
import { faqs, serviceDetails } from "@/lib/data";

/* /services — hero, five text-only service blocks (icon, eyebrow,
   title, paragraph, plain-line deliverable checklist), then FAQ.
   Design-only services: no web design, no motion design. No form. */
const icons: Record<string, LucideIcon> = {
  figma: Frame,
  pen: PenTool,
  palette: Palette,
  image: ImageIcon,
  package: Package,
};

export default function ServicesPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="bg-[#0e0e0e] text-[#f5f5f5] min-h-screen">
      <RepertoireDrawer isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      <Header onMenuToggle={() => setMenuOpen((prev) => !prev)} />

      <main>
        {/* Hero — left-aligned, no button, no image */}
        <section className="pt-24 sm:pt-32 pb-16 sm:pb-20">
          <Reveal>
            <div className="editorial-container">
              <p className="eyebrow">Services</p>
              <h1 className="hero-display mt-5 max-w-4xl">
                What I Can
                <br />
                Design For You
              </h1>
              <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#a8a8a8]">
                Five clear services, from the first idea to the finished brand
                book. Every project ends with organised files you can actually
                use.
              </p>
            </div>
          </Reveal>
        </section>

        {/* Terms marquee along the hero's bottom edge */}
        <Marquee
          variant="small"
          items={[
            "Figma UI/UX",
            "Graphic Design",
            "Branding",
            "Illustration",
            "Packaging",
            "Print",
          ]}
        />

        {/* Five service blocks */}
        <section className="py-10 sm:py-16">
          <div className="editorial-container">
            {serviceDetails.map((service) => {
              const Icon = icons[service.icon] ?? PenTool;
              return (
                <Reveal key={service.number}>
                  <article className="py-14 sm:py-20 border-b border-[#262626] first:border-t">
                    <div className="flex items-start gap-5">
                      <span className="shrink-0 w-12 h-12 rounded-full border border-[#333333] flex items-center justify-center">
                        <Icon className="w-5 h-5 text-[#f5f5f5]" />
                      </span>
                      <div>
                        <p className="eyebrow">
                          {service.number} — {service.category}
                        </p>
                        <h2 className="section-heading mt-3">
                          {service.title}
                        </h2>
                      </div>
                    </div>

                    <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#a8a8a8]">
                      {service.description}
                    </p>

                    <ul className="mt-10 max-w-2xl">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="py-3 border-b border-[#262626] text-base font-light text-[#f5f5f5]"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* FAQ — always visible answers, hairline-separated */}
        <section className="py-24 sm:py-32 border-t border-[#262626]">
          <div className="editorial-container">
            <Reveal>
              <p className="eyebrow">FAQ</p>
              <h2 className="section-heading mt-4 max-w-2xl">
                Questions, Answered
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#a8a8a8]">
                The things every client asks before we start — process,
                timing, files and pricing.
              </p>
            </Reveal>

            <div className="mt-12 border-t border-[#262626]">
              {faqs.map((faq) => (
                <Reveal key={faq.question}>
                  <div className="py-8 border-b border-[#262626]">
                    <h3 className="text-xl sm:text-2xl font-light tracking-tight">
                      {faq.question}
                    </h3>
                    <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#a8a8a8]">
                      {faq.answer}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
