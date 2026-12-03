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
    <div className="fixed inset-0 z-[110] bg-hovs-bg/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8">
      <div className="bg-hovs-surface border border-hovs-border rounded-3xl max-w-3xl w-full p-8 sm:p-12 relative shadow-2xl max-h-[85vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="sticky top-2 float-right px-3.5 py-1.5 rounded-full bg-hovs-bg border border-hovs-border text-xs font-menutal text-hovs-cream hover:border-hovs-lime"
        >
          Close ×
        </button>
        <div>
          <span className="text-xs font-menutal text-hovs-emerald uppercase tracking-widest">
            CASE STUDY SPECIFICATION // 0{projectIndex + 1}
          </span>
          <h2 className="font-nehomi text-3xl sm:text-5xl font-black text-hovs-cream mt-3 mb-6">
            {project.caption.title}
          </h2>
          <p className="font-menutal text-base text-hovs-muted leading-relaxed mb-6">
            {project.caption.description}
          </p>
          <div className="text-xs font-menutal text-hovs-muted uppercase tracking-widest mb-3">
            {project.category}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-menutal">
            {project.slides.map((slide, i) => (
              <div
                key={slide.label}
                className="p-4 rounded-xl bg-hovs-bg border border-hovs-border text-hovs-cream"
              >
                <span className="block font-nehomi font-black text-hovs-coral mb-1">
                  0{i + 1}
                </span>
                {slide.label.replace(/^\d+ \/\/ /, "")}
              </div>
            ))}
          </div>
          <p className="font-menutal text-xs text-hovs-muted mt-5 leading-relaxed">
            Fictional placeholder brand — the logo, Figma system and brand-in-use
            mockups above show what a finished identity looks like.
          </p>
        </div>
      </div>
    </div>
  );
}
