"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Header from "@/components/layout/Header";
import RepertoireDrawer from "@/components/layout/RepertoireDrawer";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/ui/Reveal";
import Marquee from "@/components/sections/Marquee";
import ImageSlot from "@/components/ui/ImageSlot";
import ReaderModal from "@/components/ui/ReaderModal";
import { projects } from "@/lib/data";

/* /projects — centred hero, then the 9 projects stacked
   vertically with alternating horizontal offset. Each entry: large
   rounded image with pill tags at its top-left, large title (opens the
   case-study modal), short description and a "View case" link. */
export default function ProjectsPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIndex, setModalIndex] = useState(0);

  const openCase = (index: number) => {
    setModalIndex(index);
    setModalOpen(true);
  };

  return (
    <div className="bg-[#0e0e0e] text-[#f5f5f5] min-h-screen">
      <RepertoireDrawer isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      <Header onMenuToggle={() => setMenuOpen((prev) => !prev)} />

      <main>
        {/* Hero — centred, no button, no image */}
        <section className="pt-24 sm:pt-32 pb-16 sm:pb-20 text-center">
          <Reveal>
            <div className="editorial-container">
              <p className="eyebrow">Projects</p>
              <h1 className="hero-display mt-5">
                Selected Work
                <br />
                in Branding &amp; Figma
              </h1>
              <p className="mt-6 max-w-xl mx-auto text-base sm:text-lg leading-relaxed text-[#a8a8a8]">
                Nine brand projects — one real client website in Figma, plus
                fictional logos, Figma systems, packaging and print, each
                designed as one clear identity.
              </p>
            </div>
          </Reveal>
        </section>

        {/* Marquee at the hero's bottom edge */}
        <Marquee
          variant="small"
          items={[
            "Figma UI/UX",
            "Graphic Design",
            "Branding",
            "Logo Design",
            "Packaging",
            "Print",
          ]}
        />

        {/* Showcase — stacked, alternating offset */}
        <section className="py-20 sm:py-28">
          <div className="editorial-container">
            <div className="space-y-16 sm:space-y-24">
              {projects.map((project, index) => {
                const offsetRight = index % 2 === 1;
                return (
                  <Reveal key={project.id}>
                    <article
                      className={`lg:w-[calc(100%-6rem)] ${
                        offsetRight ? "lg:ml-24" : "lg:mr-24"
                      }`}
                    >
                      <div className="relative rounded-2xl overflow-hidden border border-[#262626]">
                        <ImageSlot
                          src={project.imageSrc ?? `/images/${project.imageFile}`}
                          file={project.imageFile}
                          alt={`${project.title} — project image`}
                          fill
                          className="aspect-[16/9] w-full"
                          imgClassName="object-cover"
                        />
                        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                          {project.tags.slice(0, 2).map((tag) => (
                            <span
                              key={tag}
                              className="px-3 py-1.5 rounded-full bg-[#0e0e0e]/80 border border-[#333333] text-[11px] uppercase tracking-[0.14em] text-[#f5f5f5]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <button
                        onClick={() => openCase(index)}
                        className="mt-6 text-left group"
                      >
                        <h2 className="text-3xl sm:text-4xl font-light tracking-tight leading-tight group-hover:text-white transition-colors">
                          {project.title}
                        </h2>
                      </button>
                      <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#a8a8a8]">
                        {project.description}
                      </p>
                      <button
                        onClick={() => openCase(index)}
                        className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#f5f5f5] underline underline-offset-4 hover:text-white"
                      >
                        View case
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA band — marquee on top, then centred heading + Learn More */}
        <Marquee
          variant="cta"
          items={[
            "Figma Designer",
            "Let's Connect",
            "Graphic Designer",
            "Let's Connect",
          ]}
        />
        <section className="py-24 sm:py-32 text-center border-b border-[#262626]">
          <div className="editorial-container">
            <Reveal>
              <p className="eyebrow">Start a Project</p>
              <h2 className="section-heading mt-4 max-w-2xl mx-auto">
                Like what you see? Let&apos;s make yours next.
              </h2>
              <p className="mt-4 max-w-lg mx-auto text-base leading-relaxed text-[#a8a8a8]">
                Tell me about your brand — a logo, packaging, or a full Figma
                design system — and I&apos;ll reply with the next steps.
              </p>
              <a href="/contact" className="btn-outline mt-8">
                Learn More
              </a>
            </Reveal>
          </div>
        </section>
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
