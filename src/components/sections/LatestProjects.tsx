"use client";

import ImageSlot from "@/components/ui/ImageSlot";
import { projects } from "@/lib/data";

interface LatestProjectsProps {
  onOpenCase: (index: number) => void;
}

/* Latest Projects — 3 cards in a row.
   PROJECT IMAGE SLOTS: /images/noor.jpg, /images/kinetix.jpg,
   /images/botanica.jpg — drop the real images into /public/images/ to
   show them; until then each card shows a clean styled placeholder
   with the brand initials and the filename to drop in. */
export default function LatestProjects({ onOpenCase }: LatestProjectsProps) {
  return (
    <section id="projects" className="py-24 sm:py-32 border-t border-[#262626]">
      <div className="editorial-container">
        <p className="eyebrow">Selected Work</p>
        <h2 className="section-heading mt-4">Latest Projects</h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-[#a8a8a8]">
          Three fictional brand projects — logo, Figma system and packaging,
          each in one identity.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <article key={project.id} className="group">
              <button
                onClick={() => onOpenCase(index)}
                className="block w-full text-left"
                aria-label={`View ${project.title}`}
              >
                <div className="rounded-2xl overflow-hidden border border-[#262626] group-hover:border-[#4a4a4a] transition-colors">
                  <ImageSlot
                    src={`/images/${project.imageFile}`}
                    file={project.imageFile}
                    alt={`${project.title} — project image`}
                    fill
                    className="aspect-[4/3] w-full"
                    imgClassName="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <h3 className="text-xl font-light tracking-tight leading-snug">
                    {project.title}
                  </h3>
                  <span className="text-xs text-[#a8a8a8] shrink-0 pt-1">
                    {project.number}
                  </span>
                </div>
                <p className="mt-2 text-sm text-[#a8a8a8]">{project.category}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full border border-[#333333] text-[11px] text-[#f5f5f5]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
