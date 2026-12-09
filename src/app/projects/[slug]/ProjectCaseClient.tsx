"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Header from "@/components/layout/Header";
import RepertoireDrawer from "@/components/layout/RepertoireDrawer";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/ui/Reveal";
import ImageSlot from "@/components/ui/ImageSlot";
import type { ProjectData } from "@/lib/data";

interface ProjectCaseClientProps {
  project: ProjectData;
  next: ProjectData;
}

/* Case-study page shell — menu drawer state lives here so the route
   page itself can stay a server component with generateStaticParams. */
export default function ProjectCaseClient({
  project,
  next,
}: ProjectCaseClientProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="bg-[#0e0e0e] text-[#f5f5f5] min-h-screen">
      <RepertoireDrawer isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      <Header onMenuToggle={() => setMenuOpen((prev) => !prev)} />

      <main>
        {/* Hero — back link, eyebrow, large title, category + tags */}
        <section className="pt-24 sm:pt-32 pb-12 sm:pb-16">
          <div className="editorial-container">
            <Reveal>
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#a8a8a8] hover:text-[#f5f5f5] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                All Projects
              </Link>
              <p className="eyebrow mt-8">Case Study // {project.number}</p>
              <h1 className="hero-display mt-5 max-w-4xl">{project.title}</h1>
              <p className="mt-6 text-xs uppercase tracking-[0.18em] text-[#a8a8a8]">
                {project.category}
              </p>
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
            </Reveal>
          </div>
        </section>

        {/* Showcase image — full width */}
        <section className="pb-16 sm:pb-24">
          <div className="editorial-container">
            <Reveal>
              <div className="rounded-2xl overflow-hidden border border-[#262626]">
                <ImageSlot
                  src={project.imageSrc ?? `/images/${project.imageFile}`}
                  file={project.imageFile}
                  alt={`${project.title} — project image`}
                  fill
                  className="aspect-[16/9] w-full"
                  imgClassName="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* About the project + side info */}
        <section className="pb-16 sm:pb-24">
          <div className="editorial-container grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow">About the Project</p>
              <p className="mt-4 text-lg sm:text-xl leading-relaxed text-[#f5f5f5] font-light">
                {project.description}
              </p>
            </Reveal>
            <Reveal delay={80} className="lg:col-span-4 lg:col-start-9">
              <div className="border-t border-[#262626] pt-6 space-y-6">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#a8a8a8]">
                    Client
                  </p>
                  <p className="mt-2 text-base text-[#f5f5f5]">
                    {project.title.split(" — ")[0]}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#a8a8a8]">
                    Scope
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-[#f5f5f5]">
                    {project.category}
                  </p>
                </div>
                <p className="text-xs text-[#a8a8a8] leading-relaxed">
                  {project.real
                    ? "Real client project — designed in Figma for the client above."
                    : "Fictional placeholder brand — replace with a real client project when available."}
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Full preview — second image, Tecbe only for now */}
        {project.detailImageSrc ? (
          <section className="pb-16 sm:pb-24">
            <div className="editorial-container">
              <Reveal>
                <p className="eyebrow">Full Preview</p>
                <div className="mt-6 rounded-2xl overflow-hidden border border-[#262626]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.detailImageSrc}
                    alt={`${project.title} — full preview`}
                    className="w-full h-auto"
                  />
                </div>
              </Reveal>
            </div>
          </section>
        ) : null}

        {/* Next project */}
        <section className="border-t border-[#262626] py-16 sm:py-20">
          <div className="editorial-container">
            <Reveal>
              <Link
                href={`/projects/${next.id}`}
                className="group block"
                aria-label={`Next project: ${next.title}`}
              >
                <p className="eyebrow">Next Project</p>
                <span className="mt-4 flex items-center justify-between gap-6">
                  <span className="text-3xl sm:text-5xl font-light tracking-tight leading-tight group-hover:text-white transition-colors">
                    {next.title}
                  </span>
                  <ArrowRight className="w-8 h-8 shrink-0 text-[#a8a8a8] group-hover:text-[#f5f5f5] group-hover:translate-x-1 transition-all" />
                </span>
              </Link>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
