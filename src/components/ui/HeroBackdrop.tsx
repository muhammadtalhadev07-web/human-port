"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/**
 * HeroBackdrop — warm editorial hero background.
 * Soft coral / violet / lime gradient blobs, a dotted Figma-style grid,
 * and floating design-tool shapes (frame, pen, colour swatches) with
 * gentle GSAP float + mouse parallax. CSS + GSAP only — no WebGL canvas,
 * so it is light and never fights the headline for attention.
 */
export default function HeroBackdrop() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.set("[data-bd-blob]", { opacity: 0, scale: 0.85 });
      gsap.set("[data-bd-tool]", { scale: 0, opacity: 0, rotate: -12 });
      gsap.set("[data-bd-grid]", { opacity: 0 });

      gsap.to("[data-bd-grid]", { opacity: 1, duration: 1.6, ease: "power2.out" });
      gsap.to("[data-bd-blob]", {
        opacity: 1,
        scale: 1,
        duration: 1.8,
        stagger: 0.18,
        ease: "power3.out",
      });
      gsap.to("[data-bd-tool]", {
        scale: 1,
        opacity: 1,
        rotate: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "elastic.out(1, 0.55)",
        delay: 0.5,
      });

      const tools = gsap.utils.toArray<HTMLElement>("[data-bd-tool]");
      tools.forEach((tool, i) => {
        gsap.to(tool, {
          y: "random(-10, 10)",
          rotation: "random(-6, 6)",
          duration: "random(3.5, 5.5)",
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: i * 0.4,
        });
      });
    }, root);

    const handleMouseMove = (e: MouseEvent) => {
      const cx = e.clientX - window.innerWidth / 2;
      const cy = e.clientY - window.innerHeight / 2;
      const tools = root.querySelectorAll<HTMLElement>("[data-bd-tool]");
      tools.forEach((tool, i) => {
        const depth = 0.02 + (i % 3) * 0.014;
        gsap.to(tool, {
          x: cx * depth,
          duration: 0.9,
          ease: "power2.out",
          overwrite: "auto",
        });
      });
      const blobs = root.querySelectorAll<HTMLElement>("[data-bd-blob]");
      blobs.forEach((blob, i) => {
        const depth = 0.012 + (i % 2) * 0.008;
        gsap.to(blob, {
          x: cx * depth,
          y: cy * depth,
          duration: 1.2,
          ease: "power2.out",
          overwrite: "auto",
        });
      });
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="hero-backdrop absolute inset-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      {/* Soft gradient blobs */}
      <div
        data-bd-blob
        className="hero-blob hero-blob-drift left-[-8%] top-[-12%] h-[52vh] w-[52vh] bg-hovs-coral/45"
      />
      <div
        data-bd-blob
        className="hero-blob hero-blob-drift-slow right-[-6%] top-[6%] h-[46vh] w-[46vh] bg-hovs-violet/45"
      />
      <div
        data-bd-blob
        className="hero-blob hero-blob-drift left-[38%] bottom-[-22%] h-[44vh] w-[60vh] bg-hovs-lime/30"
      />
      <div
        data-bd-blob
        className="hero-blob hero-blob-drift-slow left-[62%] bottom-[8%] h-[30vh] w-[30vh] bg-hovs-emerald/30"
      />

      {/* Dotted Figma-style grid */}
      <div data-bd-grid className="hero-dot-grid absolute inset-0" />

      {/* Floating design-tool shapes */}
      <div
        data-bd-tool
        className="absolute left-[6%] top-[22%] hidden lg:flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-dashed border-hovs-coral/70 bg-hovs-surface/60 backdrop-blur-sm"
        title="Figma frame"
      >
        <span className="font-nehomi text-lg font-black text-hovs-coral">▣</span>
      </div>
      <div
        data-bd-tool
        className="absolute right-[7%] top-[18%] hidden lg:flex h-14 w-14 rotate-12 items-center justify-center rounded-full bg-hovs-violet text-white shadow-xl"
        title="Pen tool"
      >
        <span className="font-nehomi text-lg font-black">✎</span>
      </div>
      <div
        data-bd-tool
        className="absolute left-[10%] bottom-[20%] hidden lg:flex items-center gap-1.5 rounded-full bg-hovs-surface/70 border border-hovs-border/50 px-3 py-2 backdrop-blur-sm"
        title="Colour swatches"
      >
        <span className="h-4 w-4 rounded-full bg-hovs-coral" />
        <span className="h-4 w-4 rounded-full bg-hovs-violet" />
        <span className="h-4 w-4 rounded-full bg-hovs-lime" />
        <span className="h-4 w-4 rounded-full bg-hovs-emerald" />
      </div>
      <div
        data-bd-tool
        className="absolute right-[11%] bottom-[24%] hidden lg:flex h-16 w-16 -rotate-6 items-center justify-center rounded-2xl bg-hovs-lime font-nehomi text-xl font-black text-hovs-bg shadow-xl"
        title="Type tool"
      >
        Aa
      </div>
      <div
        data-bd-tool
        className="absolute left-[46%] top-[12%] hidden xl:flex items-center gap-2 rounded-full bg-hovs-surface/70 border border-hovs-border/50 px-3.5 py-2 backdrop-blur-sm"
        title="Figma component"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-hovs-emerald" />
        <span className="font-menutal text-[10px] uppercase tracking-[0.18em] text-hovs-muted">
          Figma • Auto-Layout
        </span>
      </div>
    </div>
  );
}
