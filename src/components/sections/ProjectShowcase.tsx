"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { gsap } from "@/lib/gsap";
import { projects } from "@/lib/data";

interface ProjectShowcaseProps {
  onOpenCase: (index: number) => void;
}

/* ════════════════════════════════════════════════
   CAROUSEL — every project has exactly 3 slides:
   1. LOGO — big logomark on the brand colour
   2. FIGMA SYSTEM — colours, type scale, Figma tokens
   3. BRAND IN USE — packaging / poster / social mockup
   ════════════════════════════════════════════════ */

type BrandKey = "noor" | "kinetix" | "botanica";

const BRANDS: Record<
  BrandKey,
  {
    wordmark: string;
    tagline: string;
    logoBg: string;
    logoInk: string;
    systemColors: { name: string; hex: string; ink: string }[];
    systemNote: string;
  }
> = {
  noor: {
    wordmark: "NOOR",
    tagline: "Luxury Skincare",
    logoBg: "linear-gradient(135deg, #FFE3D2 0%, #FFB59E 55%, #FF5C38 100%)",
    logoInk: "#3D150A",
    systemColors: [
      { name: "Blush", hex: "#FFD9C7", ink: "#3D150A" },
      { name: "Coral", hex: "#FF5C38", ink: "#FFFFFF" },
      { name: "Cream", hex: "#FFF6E9", ink: "#16130E" },
      { name: "Ink", hex: "#16130E", ink: "#FFF6E9" },
    ],
    systemNote: "Warm blush + coral. Soft, calm, premium — made for skin.",
  },
  kinetix: {
    wordmark: "KINETIX",
    tagline: "Calm Reading App",
    logoBg: "linear-gradient(135deg, #C9C2FF 0%, #8B7CFF 55%, #5B4BD6 100%)",
    logoInk: "#FFFFFF",
    systemColors: [
      { name: "Violet", hex: "#8B7CFF", ink: "#FFFFFF" },
      { name: "Lime", hex: "#D8FF3E", ink: "#101210" },
      { name: "Ink", hex: "#101210", ink: "#FFF6E9" },
      { name: "Cream", hex: "#FFF6E9", ink: "#16130E" },
    ],
    systemNote: "Violet + lime on ink. Quiet, friendly, easy to read.",
  },
  botanica: {
    wordmark: "BOTANICA",
    tagline: "Packaging & Posters",
    logoBg: "linear-gradient(135deg, #D8FF3E 0%, #7FB069 55%, #2E6B3E 100%)",
    logoInk: "#101210",
    systemColors: [
      { name: "Leaf", hex: "#7FB069", ink: "#101210" },
      { name: "Lime", hex: "#D8FF3E", ink: "#101210" },
      { name: "Bark", hex: "#5C4A32", ink: "#FFF6E9" },
      { name: "Cream", hex: "#FFF6E9", ink: "#16130E" },
    ],
    systemNote: "Fresh leaf green + lime. Natural, printed, tactile.",
  },
};

function LogoMark({ brand }: { brand: BrandKey }) {
  if (brand === "noor") {
    return (
      <div className="flex flex-col items-center">
        <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-white/80 bg-white/25 shadow-2xl">
          <span className="font-nehomi text-6xl font-black text-white drop-shadow">N</span>
        </div>
        <span className="mt-3 inline-block h-1.5 w-16 rounded-full bg-white/70" />
      </div>
    );
  }
  if (brand === "kinetix") {
    return (
      <svg className="h-32 w-32" viewBox="0 0 200 200" fill="none">
        <circle cx="100" cy="100" r="78" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="6 5" />
        <circle cx="100" cy="100" r="58" fill="#FFFFFF" opacity="0.25" />
        <path d="M65 95 C65 75, 135 75, 135 95" stroke="#D8FF3E" strokeWidth="5" strokeLinecap="round" />
        <circle cx="80" cy="85" r="7" fill="#FFFFFF" />
        <circle cx="120" cy="85" r="7" fill="#FFFFFF" />
        <path d="M75 125 Q100 148 125 125" stroke="#D8FF3E" strokeWidth="5" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <div className="flex flex-col items-center">
      <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-white/80 bg-white/25 shadow-2xl">
        <span className="font-nehomi text-6xl font-black text-white drop-shadow">B™</span>
      </div>
      <span className="mt-3 font-menutal text-xs uppercase tracking-[0.3em] text-white/85">
        Leaf • Stem • Bloom
      </span>
    </div>
  );
}

function InUseMock({ brand }: { brand: BrandKey }) {
  if (brand === "noor") {
    return (
      <div className="flex items-end justify-center gap-4">
        <div className="w-24 rounded-t-2xl rounded-b-lg bg-white/95 p-3 text-center shadow-2xl">
          <div className="mx-auto h-10 w-10 rounded-full bg-hovs-coral" />
          <p className="mt-2 font-nehomi text-xs font-black text-hovs-bg">NOOR</p>
          <p className="font-menutal text-[9px] text-hovs-muted">Glow Serum • 30ml</p>
        </div>
        <div className="w-28 rounded-2xl bg-hovs-coral p-4 text-center shadow-2xl">
          <p className="font-nehomi text-lg font-black text-white">NOOR</p>
          <p className="font-menutal text-[9px] uppercase tracking-widest text-white/80">
            Luxury Skincare
          </p>
          <div className="mt-3 h-16 rounded-xl bg-white/20" />
          <p className="mt-2 font-menutal text-[9px] text-white/80">Foil-stamped box</p>
        </div>
        <div className="hidden sm:block w-24 rounded-2xl border border-hovs-border bg-hovs-surface p-3 text-center">
          <p className="font-nehomi text-xs font-black text-hovs-coral">@noor.skin</p>
          <p className="mt-1 font-menutal text-[9px] text-hovs-muted">Social post kit</p>
          <div className="mt-2 flex justify-center gap-1">
            <span className="h-3 w-3 rounded-full bg-hovs-coral" />
            <span className="h-3 w-3 rounded-full bg-hovs-violet" />
            <span className="h-3 w-3 rounded-full bg-hovs-lime" />
          </div>
        </div>
      </div>
    );
  }
  if (brand === "kinetix") {
    return (
      <div className="flex items-end justify-center gap-4">
        {["Home", "Read", "Saved"].map((tab, i) => (
          <div
            key={tab}
            className={`w-24 rounded-2xl border p-3 shadow-2xl ${
              i === 1
                ? "border-hovs-violet bg-hovs-violet text-white"
                : "border-hovs-border bg-hovs-surface"
            }`}
          >
            <p className={`font-nehomi text-xs font-black ${i === 1 ? "text-white" : "text-hovs-cream"}`}>
              {tab}
            </p>
            <div className="mt-2 space-y-1.5">
              <div className={`h-2 rounded-full ${i === 1 ? "bg-white/50" : "bg-hovs-border"}`} />
              <div className={`h-2 w-3/4 rounded-full ${i === 1 ? "bg-white/40" : "bg-hovs-border"}`} />
              <div className="h-10 rounded-lg bg-hovs-lime/80" />
            </div>
            <p className={`mt-2 font-menutal text-[9px] ${i === 1 ? "text-white/80" : "text-hovs-muted"}`}>
              Figma screen {i + 1}
            </p>
          </div>
        ))}
        <div className="hidden sm:block w-28 rounded-2xl bg-hovs-lime p-4 text-center text-hovs-bg shadow-2xl">
          <p className="font-nehomi text-base font-black leading-tight">A Better Place.</p>
          <p className="mt-1 font-menutal text-[9px]">Mascot poster</p>
        </div>
      </div>
    );
  }
  return (
    <div className="flex items-end justify-center gap-4">
      <div className="w-28 rounded-2xl bg-hovs-surface border border-hovs-border p-4 text-center shadow-2xl">
        <p className="font-nehomi text-3xl font-black text-hovs-lime">B™</p>
        <p className="font-nehomi text-sm font-black text-hovs-cream">BOTANICA</p>
        <p className="font-menutal text-[9px] text-hovs-muted">Foil box • Dieline 01</p>
        <div className="mt-3 h-14 rounded-xl bg-hovs-emerald/20 border border-dashed border-hovs-emerald/50" />
      </div>
      <div className="w-32 rounded-2xl bg-hovs-cream p-4 text-center shadow-2xl">
        <p className="font-nehomi text-xl font-black leading-none text-hovs-bg">GROW<br />WILD</p>
        <div className="mx-auto mt-3 h-1.5 w-full rounded-full bg-gradient-to-r from-hovs-lime via-hovs-emerald to-hovs-coral" />
        <p className="mt-2 font-menutal text-[9px] text-hovs-muted">Swiss poster • 500 prints</p>
      </div>
      <div className="hidden sm:block w-24 rounded-2xl bg-hovs-emerald/15 border border-hovs-emerald/40 p-3 text-center">
        <p className="font-nehomi text-xs font-black text-hovs-emerald">Label</p>
        <p className="mt-1 font-menutal text-[9px] text-hovs-muted">Embossed sleeve</p>
      </div>
    </div>
  );
}

function ProjectSlides({ brand }: { brand: BrandKey }) {
  const b = BRANDS[brand];
  return (
    <>
      {/* SLIDE 01 — LOGO */}
      <div
        className="hero-adaptive-slide min-w-[85vw] sm:min-w-[720px] lg:min-w-[860px] h-[420px] sm:h-[500px] rounded-3xl border border-hovs-border p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden group"
        style={{ background: b.logoBg }}
      >
        <div className="flex justify-between items-center relative z-10 text-xs font-menutal uppercase tracking-widest text-white/90">
          <span>SLIDE 01 // LOGO</span>
          <span>{b.wordmark} • LOGOMARK</span>
        </div>
        <div className="my-auto relative z-10 flex flex-col items-center text-center">
          <LogoMark brand={brand} />
          <div className="font-nehomi text-4xl sm:text-6xl font-black tracking-tight leading-none mt-6" style={{ color: b.logoInk }}>
            {b.wordmark}
          </div>
          <p className="font-menutal text-sm mt-2 font-medium" style={{ color: b.logoInk, opacity: 0.75 }}>
            {b.tagline} — drawn on a grid, built to be remembered.
          </p>
        </div>
        <div className="flex justify-between items-center text-xs font-menutal relative z-10" style={{ color: b.logoInk, opacity: 0.75 }}>
          <span>BIG LOGOMARK ON THE BRAND COLOUR</span>
          <span>DRAG FOR MORE SLIDES &rarr;</span>
        </div>
      </div>

      {/* SLIDE 02 — FIGMA SYSTEM */}
      <div className="min-w-[82vw] sm:min-w-[560px] lg:min-w-[640px] h-[420px] sm:h-[500px] rounded-3xl bg-hovs-surface border border-hovs-border p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden">
        <div className="flex justify-between items-center text-xs font-menutal text-hovs-violet uppercase tracking-widest">
          <span>SLIDE 02 // FIGMA SYSTEM</span>
          <span>COLOURS • TYPE • TOKENS</span>
        </div>
        <div className="my-auto space-y-4">
          <div className="p-5 rounded-2xl bg-hovs-bg border border-hovs-border flex items-center justify-between">
            <div>
              <span className="text-[11px] font-menutal text-hovs-muted block">PRIMARY DISPLAY HEADING</span>
              <span className="font-nehomi text-2xl sm:text-3xl font-bold text-hovs-cream">Display Heavy &mdash; 64pt</span>
            </div>
            <span className="px-3 py-1 rounded-full bg-hovs-violet/20 text-hovs-violet text-xs font-menutal">Aa</span>
          </div>
          <div className="p-5 rounded-2xl bg-hovs-bg border border-hovs-border flex items-center justify-between">
            <div>
              <span className="text-[11px] font-menutal text-hovs-muted block">EDITORIAL &amp; UI BODY SYSTEM</span>
              <span className="font-menutal text-base sm:text-lg font-medium text-hovs-cream">Body Regular &mdash; 16pt / 150%</span>
            </div>
            <span className="px-3 py-1 rounded-full bg-hovs-coral/20 text-hovs-coral text-xs font-menutal">Body</span>
          </div>
          <div className="grid grid-cols-4 gap-3 pt-2">
            {b.systemColors.map((c) => (
              <div
                key={c.name}
                className="p-3 rounded-xl font-nehomi font-bold text-[11px] text-center leading-tight"
                style={{ backgroundColor: c.hex, color: c.ink }}
              >
                {c.name}
                <span className="block font-menutal font-normal text-[9px] opacity-80 mt-0.5">{c.hex}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="text-xs font-menutal text-hovs-muted">{b.systemNote} Figma variables &amp; components included.</div>
      </div>

      {/* SLIDE 03 — BRAND IN USE */}
      <div className="min-w-[82vw] sm:min-w-[520px] lg:min-w-[580px] h-[420px] sm:h-[500px] rounded-3xl bg-hovs-surface border border-hovs-border p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden">
        <div className="text-xs font-menutal text-hovs-coral uppercase tracking-widest">SLIDE 03 // BRAND IN USE</div>
        <div className="my-auto">
          <InUseMock brand={brand} />
          <p className="font-menutal text-sm text-hovs-muted mt-8 text-center leading-relaxed max-w-sm mx-auto">
            The same identity, everywhere — packaging, posters and social, all from one Figma file.
          </p>
        </div>
        <div className="text-xs font-menutal text-hovs-muted text-center">PACKAGING • POSTER • SOCIAL MOCKUP</div>
      </div>
    </>
  );
}

const BRAND_ORDER: BrandKey[] = ["noor", "kinetix", "botanica"];
const PILL: Record<string, string> = {
  warm: "bg-hovs-coral text-white",
  emerald: "bg-hovs-emerald text-hovs-bg",
  lime: "bg-hovs-lime text-hovs-bg",
};

function ProjectCarousel({
  index,
  onOpenCase,
}: {
  index: number;
  onOpenCase: (idx: number) => void;
}) {
  const project = projects[index];
  const brand = BRAND_ORDER[index];
  const blockRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [progress, setProgress] = useState(0);
  const pausedRef = useRef(false);
  const dragRef = useRef({ isDown: false, startX: 0, scrollLeft: 0 });
  const slideCount = 3;

  const jumpToSlide = useCallback((slideIndex: number) => {
    setCurrentSlide(slideIndex);
    setProgress(0);
    const track = trackRef.current;
    if (!track) return;
    const child = track.children[slideIndex] as HTMLElement | undefined;
    if (child) {
      track.scrollTo({ left: child.offsetLeft - track.offsetLeft, behavior: "smooth" });
    }
  }, []);

  const slideProject = useCallback((direction: number) => {
    trackRef.current?.scrollBy({ left: direction * 650, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      if (pausedRef.current) return;
      setProgress((prev) => {
        const next = prev + 2;
        if (next >= 100) {
          const nextSlide = (currentSlide + 1) % slideCount;
          setTimeout(() => jumpToSlide(nextSlide), 0);
          return 0;
        }
        return next;
      });
    }, 90);
    return () => clearInterval(interval);
  }, [currentSlide, jumpToSlide]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set("[data-pc-topbar]", { y: 25, opacity: 0 });
      gsap.set("[data-pc-slider]", { y: 35, opacity: 0 });
      gsap.set("[data-pc-caption]", { y: 25, opacity: 0 });
      gsap.set("[data-pc-thumbs]", { x: 25, opacity: 0 });

      gsap.to("[data-pc-topbar]", { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", scrollTrigger: { trigger: blockRef.current, start: "top 82%" } });
      gsap.to("[data-pc-slider]", { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: blockRef.current, start: "top 78%" } });
      gsap.to("[data-pc-caption]", { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: blockRef.current, start: "top 60%" } });
      gsap.to("[data-pc-thumbs]", { x: 0, opacity: 1, duration: 0.7, ease: "power2.out", scrollTrigger: { trigger: blockRef.current, start: "top 58%" } });
    }, blockRef);
    return () => ctx.revert();
  }, []);

  const onMouseDown = (e: React.MouseEvent) => {
    const track = trackRef.current;
    if (!track) return;
    dragRef.current = { isDown: true, startX: e.pageX - track.offsetLeft, scrollLeft: track.scrollLeft };
    track.style.transform = "scale(0.99) skewX(-1.5deg)";
  };
  const onMouseUp = () => {
    dragRef.current.isDown = false;
    if (trackRef.current) trackRef.current.style.transform = "scale(1) skewX(0deg)";
  };
  const onMouseMove = (e: React.MouseEvent) => {
    if (!dragRef.current.isDown) return;
    e.preventDefault();
    const track = trackRef.current;
    if (!track) return;
    const x = e.pageX - track.offsetLeft;
    track.scrollLeft = dragRef.current.scrollLeft - (x - dragRef.current.startX) * 1.8;
  };

  return (
    <section ref={blockRef} id={`work-0${index + 1}`} className="overflow-hidden">
      <div data-pc-topbar className="editorial-container mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className={`px-2.5 py-1 rounded font-nehomi font-black text-xs ${PILL[project.accentColor] ?? "bg-hovs-coral text-white"}`}>
            {project.number} / {project.total}
          </span>
          <span className="font-menutal text-xs uppercase tracking-widest text-hovs-muted">{project.category}</span>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => slideProject(-1)} className="w-10 h-10 rounded-full border border-hovs-border hover:border-hovs-coral flex items-center justify-center text-hovs-cream transition" aria-label="Previous slide">&larr;</button>
          <button onClick={() => slideProject(1)} className="w-10 h-10 rounded-full border border-hovs-border hover:border-hovs-coral flex items-center justify-center text-hovs-cream transition" aria-label="Next slide">&rarr;</button>
        </div>
      </div>

      <div data-pc-slider className="editorial-container">
        <div
          ref={trackRef}
          className="gallery-track flex gap-6 overflow-x-auto pb-2 select-none"
          onMouseEnter={() => (pausedRef.current = true)}
          onMouseLeave={() => { pausedRef.current = false; onMouseUp(); }}
          onTouchStart={() => (pausedRef.current = true)}
          onTouchEnd={() => (pausedRef.current = false)}
          onMouseDown={onMouseDown}
          onMouseUp={onMouseUp}
          onMouseMove={onMouseMove}
        >
          <ProjectSlides brand={brand} />
        </div>
      </div>

      <div className="editorial-container mt-4">
        <div className="grid grid-cols-3 gap-4">
          {project.slides.map((slide, idx) => (
            <button key={slide.label} onClick={() => jumpToSlide(idx)} className="group py-2 text-left">
              <div className="flex justify-between text-[11px] font-menutal text-hovs-muted mb-1.5">
                <span className="group-hover:text-hovs-coral transition">{slide.label}</span>
                <span>{String(idx + 1).padStart(2, "0")}</span>
              </div>
              <div className="w-full h-1 bg-hovs-border rounded-full overflow-hidden">
                <div
                  className="slide-progress-fill"
                  style={{ width: idx < currentSlide ? "100%" : idx === currentSlide ? `${progress}%` : "0%" }}
                />
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="editorial-container pt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div data-pc-caption className="lg:col-span-7 space-y-4">
          <div className="text-xs font-menutal uppercase tracking-widest text-hovs-coral">{project.caption.tag}</div>
          <h2 className="font-nehomi section-heading font-extrabold text-hovs-cream">{project.caption.title}</h2>
          <p className="font-menutal text-base text-hovs-muted leading-relaxed max-w-2xl">
            {project.caption.description}
          </p>
          <button onClick={() => onOpenCase(index)} className="inline-flex items-center gap-2 font-nehomi font-bold text-sm text-hovs-coral hover:underline">
            <span>View project details &amp; Figma specs</span><span>&rarr;</span>
          </button>
        </div>
        <div data-pc-thumbs className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {project.thumbs.map((thumb) => (
            <div key={thumb.title} className="rounded-2xl bg-hovs-surface border border-hovs-border p-5 flex flex-col justify-between">
              <div className={`h-28 rounded-xl bg-hovs-bg border border-hovs-border flex items-center justify-center font-nehomi text-xl font-bold ${thumb.titleColor}`}>{thumb.title}</div>
              <p className="font-menutal text-xs text-hovs-muted mt-3 leading-relaxed">{thumb.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════
   MAIN EXPORT
   ════════════════════════════════════════════════ */

export default function ProjectShowcase({ onOpenCase }: ProjectShowcaseProps) {
  return (
    <div className="space-y-28 sm:space-y-36">
      <div className="editorial-container">
        <p className="text-center text-[11px] font-menutal text-hovs-muted uppercase tracking-widest">
          Selected work shown with fictional placeholder brands — real projects can replace them.
        </p>
        <h2 className="font-nehomi section-heading font-black text-hovs-cream text-center mt-4">
          Selected Work — <span className="text-hovs-coral">Logo</span>,{" "}
          <span className="text-hovs-violet">Figma System</span> &amp;{" "}
          <span className="text-hovs-emerald">Brand in Use</span>.
        </h2>
        <p className="font-menutal text-sm text-hovs-muted text-center mt-3 max-w-xl mx-auto leading-relaxed">
          Every project opens as a 3-slide carousel: first the logomark, then the
          Figma colour &amp; type system, then the brand in real use — packaging,
          posters and social.
        </p>
      </div>
      <ProjectCarousel index={0} onOpenCase={onOpenCase} />
      <ProjectCarousel index={1} onOpenCase={onOpenCase} />
      <ProjectCarousel index={2} onOpenCase={onOpenCase} />
    </div>
  );
}
