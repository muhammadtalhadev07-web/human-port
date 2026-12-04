"use client";

import { projects } from "@/lib/data";

interface ReaderModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectIndex: number;
}

export default function ReaderModal({
  isOpen,
  onClose,
  projectIndex,
}: ReaderModalProps) {
  if (!isOpen) return null;

  const project = projects[projectIndex] ?? projects[0];

  return (
    <div className="fixed inset-0 z-[110] bg-[#0e0e0e]/90 flex items-center justify-center p-4 sm:p-8">
      <div className="bg-[#171717] border border-[#262626] rounded-2xl max-w-2xl w-full p-8 sm:p-10 relative max-h-[85vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="float-right px-3.5 py-1.5 rounded-full border border-[#333333] text-xs uppercase tracking-[0.14em] text-[#f5f5f5] hover:border-[#f5f5f5] transition-colors"
        >
          Close ×
        </button>
        <span className="eyebrow">Case Study // 0{projectIndex + 1}</span>
        <h2 className="text-3xl sm:text-4xl font-light tracking-tight mt-3 mb-5">
          {project.title}
        </h2>
        {project.detailImageSrc ? (
          <div className="rounded-xl overflow-hidden border border-[#262626] mb-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.detailImageSrc}
              alt={`${project.title} — full preview`}
              className="w-full h-auto"
            />
          </div>
        ) : null}
        <p className="text-base text-[#a8a8a8] leading-relaxed mb-6">
          {project.description}
        </p>
        <div className="text-xs uppercase tracking-[0.18em] text-[#a8a8a8] mb-4">
          {project.category}
        </div>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1.5 rounded-full border border-[#333333] text-xs text-[#f5f5f5]"
            >
              {tag}
            </span>
          ))}
        </div>
        <p className="text-xs text-[#a8a8a8] mt-6 leading-relaxed">
          {project.real
            ? "Real client project — website designed in Figma for Tecbe."
            : `Fictional placeholder brand — replace with a real client project when available. Project image: /images/${project.imageFile}`}
        </p>
      </div>
    </div>
  );
}
