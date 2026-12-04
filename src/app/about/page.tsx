"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Header from "@/components/layout/Header";
import RepertoireDrawer from "@/components/layout/RepertoireDrawer";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/ui/Reveal";
import Marquee from "@/components/sections/Marquee";
import MetricsCards from "@/components/sections/MetricsCards";
import LogoGrid from "@/components/sections/LogoGrid";
import ImageSlot from "@/components/ui/ImageSlot";
import ReaderModal from "@/components/ui/ReaderModal";
import { PORTRAIT_CUTOUT_SRC } from "@/lib/portrait";
import { projects, services } from "@/lib/data";

/* /about — grid hero with rotating badge, About-Me split with a
   circular portrait, services index with a second circular portrait,
   metrics, CTA card with arc line-art, client wordmarks and the
   latest three projects. */
export default function AboutPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIndex, setModalIndex] = useState(0);

  const openCase = (index: number) => {
    setModalIndex(index);
    setModalOpen(true);
  };

  const latest = projects.slice(0, 3);

  return (
    <div className="bg-[#0e0e0e] text-[#f5f5f5] min-h-screen">
      <RepertoireDrawer isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      <Header onMenuToggle={() => setMenuOpen((prev) => !prev)} />

      <main>
        {/* Hero — faint grid, left-aligned, rotating badge bottom-right */}
        <section className="relative overflow-hidden pt-24 sm:pt-32 pb-28 sm:pb-36">
          <div className="hero-grid-bg absolute inset-0 pointer-events-none" />
          <Reveal>
            <div className="editorial-container relative">
              <p className="eyebrow">About — Humaira Shaheen</p>
              <h1 className="hero-display mt-5 max-w-4xl">
                Crafting Brands
                <br />
                with Clarity &amp; Care
              </h1>
              <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#a8a8a8]">
                I&apos;m Humaira, a Figma &amp; graphic designer. I turn small
                ideas into clear, complete brands — logos, identities,
                packaging and Figma design systems that are easy to use and
                easy to remember.
              </p>
            </div>
          </Reveal>

          {/* Rotating circular text badge with a script signature */}
          <div className="absolute bottom-8 right-6 sm:right-12 w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[#0e0e0e] border border-[#333333] flex items-center justify-center">
            <svg
              viewBox="0 0 100 100"
              className="spin-seal absolute inset-0 w-full h-full p-1.5"
            >
              <defs>
                <path
                  id="about-badge-circle"
                  d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                />
              </defs>
              <text
                className="fill-[#a8a8a8]"
                style={{ fontSize: "9.5px", letterSpacing: "2.5px" }}
              >
                <textPath href="#about-badge-circle">
                  FIGMA • BRANDING • LOGO •
                </textPath>
              </text>
            </svg>
            <span className="signature text-2xl leading-none text-[#f5f5f5] px-3 text-center">
              Humaira
            </span>
          </div>
        </section>

        {/* Marquee of four service terms */}
        <Marquee
          variant="small"
          items={["Figma UI/UX", "Graphic Design", "Branding", "Packaging"]}
        />

        {/* About-Me split — text left, circular portrait right */}
        <section className="py-24 sm:py-32">
          <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow">About Me</p>
              <h2 className="section-heading mt-4 max-w-xl">
                I design brands the way I like them — simple, honest and
                finished properly.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#a8a8a8]">
                I work in Figma from the first sketch to the final file.
                Before I draw anything, I listen: what does the brand sell,
                who is it for, and what should it feel like? The answer
                shapes the logo, the colours, the type and the packaging —
                so everything tells the same story.
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#a8a8a8]">
                My favourite projects are the small ones — a new café, a
                skincare label, a reading app — where one clear idea can
                carry the whole brand. No clutter, no jargon. Just careful
                typography, honest colours and layouts that let the work
                speak.
              </p>
              <p className="mt-8 text-lg font-light text-[#f5f5f5]">
                Let&apos;s create something unforgettable.
              </p>
            </Reveal>

            <Reveal className="lg:col-span-5">
              <div className="relative max-w-sm mx-auto">
                <div className="rounded-full overflow-hidden border border-[#262626] aspect-square">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={PORTRAIT_CUTOUT_SRC}
                    alt="Humaira Shaheen, Figma & Graphic Designer"
                    className="aspect-square w-full object-cover object-top grayscale"
                  />
                </div>
                <p className="signature absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap text-3xl text-[#f5f5f5] bg-[#0e0e0e] px-4 py-1">
                  Humaira Shaheen
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Services index — reversed split: portrait left, rows right */}
        <section className="py-24 sm:py-32 border-t border-[#262626]">
          <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-4">
              <div className="relative w-56 sm:w-64 mx-auto">
                <div className="rounded-full overflow-hidden border border-[#262626] aspect-square">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={PORTRAIT_CUTOUT_SRC}
                    alt="Humaira Shaheen, Figma & Graphic Designer"
                    className="aspect-square w-full object-cover object-top grayscale"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-8">
              <p className="eyebrow">What I Do</p>
              <h2 className="section-heading mt-4">Services</h2>
              <div className="mt-10 border-t border-[#262626]">
                {services.map((service) => (
                  <a
                    key={service.number}
                    href="/services"
                    className="group grid grid-cols-12 gap-4 py-6 border-b border-[#262626] items-center text-left"
                  >
                    <span className="col-span-2 sm:col-span-1 text-sm text-[#a8a8a8]">
                      {service.number}
                    </span>
                    <span className="col-span-8 sm:col-span-9 text-2xl sm:text-3xl font-light tracking-tight group-hover:text-white transition-colors">
                      {service.title}
                    </span>
                    <span className="col-span-2 flex justify-end">
                      <ArrowUpRight className="w-6 h-6 text-[#a8a8a8] group-hover:text-[#f5f5f5] transition-colors" />
                    </span>
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Impact metrics — heading + the 3 stat cards */}
        <section className="pt-24 sm:pt-28">
          <div className="editorial-container">
            <Reveal>
              <p className="eyebrow">Impact</p>
              <h2 className="section-heading mt-4 max-w-2xl">
                Small brands, done properly, add up.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#a8a8a8]">
                Five years of Figma and graphic design, measured in finished
                brands and clients who came back for the next one.
              </p>
            </Reveal>
            <div className="mt-12">
              <Reveal>
                <MetricsCards />
              </Reveal>
            </div>
          </div>
        </section>

        {/* Marquee — role titles with "Let's Connect" */}
        <Marquee
          variant="cta"
          items={[
            "Figma Designer",
            "Let's Connect",
            "Graphic Designer",
            "Let's Connect",
          ]}
        />

        {/* CTA card — arc line-art background */}
        <section className="py-24 sm:py-28">
          <div className="editorial-container">
            <Reveal>
              <div className="flat-card relative overflow-hidden px-8 py-16 sm:px-14 sm:py-20 text-center">
                <svg
                  className="absolute inset-0 w-full h-full opacity-[0.14] pointer-events-none"
                  viewBox="0 0 800 400"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                >
                  <circle cx="400" cy="520" r="180" fill="none" stroke="#f5f5f5" strokeWidth="1" />
                  <circle cx="400" cy="520" r="260" fill="none" stroke="#f5f5f5" strokeWidth="1" />
                  <circle cx="400" cy="520" r="340" fill="none" stroke="#f5f5f5" strokeWidth="1" />
                  <circle cx="120" cy="520" r="200" fill="none" stroke="#f5f5f5" strokeWidth="1" />
                  <circle cx="680" cy="520" r="200" fill="none" stroke="#f5f5f5" strokeWidth="1" />
                </svg>
                <div className="relative">
                  <p className="eyebrow">Have a project in mind?</p>
                  <h2 className="section-heading mt-4 max-w-2xl mx-auto">
                    Let&apos;s build your brand together.
                  </h2>
                  <p className="mt-4 max-w-lg mx-auto text-base leading-relaxed text-[#a8a8a8]">
                    A logo, packaging, or a full Figma design system — send a
                    short message and I&apos;ll reply with the next steps.
                  </p>
                  <a
                    href="/contact"
                    className="mt-8 inline-flex items-center rounded-full bg-[#f5f5f5] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0e0e0e] hover:bg-white transition-colors"
                  >
                    Learn More
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Clients — one real client (TECBE) + 6 fictional wordmarks */}
        <Reveal>
          <LogoGrid />
        </Reveal>

        {/* Latest Projects — three cards in a row */}
        <section className="py-24 sm:py-32 border-t border-[#262626]">
          <div className="editorial-container">
            <Reveal>
              <p className="eyebrow">Latest Projects</p>
              <h2 className="section-heading mt-4">Recent Work</h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#a8a8a8]">
                Three recent brand projects — a real client website and two
                fictional identities, each one complete from logo to
                packaging.
              </p>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {latest.map((project, index) => (
                <Reveal key={project.id} delay={index * 80}>
                  <article className="flat-card overflow-hidden h-full">
                    <button
                      onClick={() => openCase(index)}
                      className="block w-full text-left"
                      aria-label={`View ${project.title}`}
                    >
                      <ImageSlot
                        src={project.imageSrc ?? `/images/${project.imageFile}`}
                        file={project.imageFile}
                        alt={`${project.title} — project image`}
                        fill
                        className="aspect-[4/3] w-full"
                        imgClassName="object-cover"
                      />
                    </button>
                    <div className="p-6">
                      <button
                        onClick={() => openCase(index)}
                        className="text-left text-xl font-light tracking-tight leading-snug hover:text-white transition-colors"
                      >
                        {project.title}
                      </button>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1.5 rounded-full border border-[#333333] text-xs text-[#f5f5f5]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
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
