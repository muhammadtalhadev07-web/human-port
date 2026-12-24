"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import ImageSlot from "@/components/ui/ImageSlot";
import { projects } from "@/lib/data";
import FeaturedDesigns from "@/components/sections/FeaturedDesigns";
import LogoShowcase from "@/components/sections/LogoShowcase";

/* Featured Projects — vertical list of 13 rows, hairline dividers.
   Rows start dimmed grey and brighten on scroll into view and on hover;
   the arrow changes from diagonal to horizontal when active. Each row
   links to its own full case-study page at /projects/<slug> — no modal.
   PROJECT IMAGE SLOTS: /images/<slug>.jpg — drop the real images into
   /public/images/ to show them; until then a clean styled placeholder
   with the brand initials and the filename to drop in is shown.
   TECBE is the exception: its images are embedded data URIs
   (src/lib/tecbe.ts), so they show on the live site too. */
export default function LatestProjects() {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = listRef.current;
    if (!root) return;
    const rows = root.querySelectorAll<HTMLElement>(".project-row");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.2 },
    );
    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="py-24 sm:py-32">
      <div className="editorial-container">
        <p className="eyebrow">Featured Projects</p>
        <h2 className="section-heading mt-4">Featured Projects</h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-[#a8a8a8]">
          Thirteen brand projects — five real client projects in Figma, plus
          fictional logos, Figma systems, packaging and print, each in one
          identity.
        </p>

        <div ref={listRef} className="mt-12 border-t border-[#262626]">
          {projects.map((project) => (
            <article key={project.id} className="project-row border-b border-[#262626]">
              <Link
                href={`/projects/${project.id}`}
                className="group w-full grid grid-cols-12 gap-4 sm:gap-6 items-center py-6 text-left"
                aria-label={`View ${project.title}`}
              >
                <div className="col-span-4 sm:col-span-2 rounded-xl overflow-hidden border border-[#262626] transition-colors group-hover:border-[#5f48ed]/50">
                  <ImageSlot
                    src={project.imageSrc ?? `/images/${project.imageFile}`}
                    file={project.imageFile}
                    alt={`${project.title} — project image`}
                    fill
                    className="aspect-[4/3] w-full"
                    imgClassName="object-cover"
                  />
                </div>
                <div className="col-span-8 sm:col-span-8">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] uppercase tracking-[0.14em] text-[#5f48ed]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="mt-2 text-xl sm:text-3xl font-light tracking-tight leading-snug">
                    {project.title}
                  </h3>
                  <span className="mt-2 inline-block text-xs uppercase tracking-[0.18em] text-[#a8a8a8] underline decoration-[#5f48ed]/60 underline-offset-4 transition-colors group-hover:text-[#5f48ed]">
                    Show project
                  </span>
                </div>
                <div className="hidden sm:flex col-span-2 justify-end">
                  <span className="relative w-8 h-8">
                    <ArrowUpRight className="row-arrow-diagonal absolute inset-0 w-7 h-7" />
                    <ArrowRight className="row-arrow-straight absolute inset-0 w-7 h-7 translate-x-[-4px]" />
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>

        <FeaturedDesigns />

        <LogoShowcase />

        <div className="mt-16 text-center">
          <a href="#contact" className="btn-outline">
            Start a Project
          </a>
        </div>
      </div>
    </section>
  );
}
