"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/* Hero — eyebrow, very large light H1, short muted intro.
   Faint grid-line overlay only; no gradient blobs, no WebGL. */
export default function HeroSimple() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set("[data-hero-el]", { y: 24, opacity: 0 });
      gsap.to("[data-hero-el]", {
        y: 0,
        opacity: 1,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative overflow-hidden pt-20 sm:pt-28 pb-20 sm:pb-28">
      <div className="hero-grid-bg absolute inset-0 pointer-events-none" />
      <div className="editorial-container relative">
        <p data-hero-el className="eyebrow">
          About — Humaira Shaheen
        </p>
        <h1 data-hero-el className="hero-display mt-6 max-w-4xl">
          Crafting Brands with Clarity and Care
        </h1>
        <p
          data-hero-el
          className="mt-8 max-w-xl text-base sm:text-lg leading-relaxed text-[#a8a8a8]"
        >
          I&apos;m Humaira Shaheen, a Figma &amp; graphic designer. I design
          logos, brand identities, packaging and Figma design systems for
          small brands — simple, honest work that is easy to use and easy to
          remember.
        </p>
        <div data-hero-el className="mt-10 flex flex-wrap gap-3">
          <a href="#projects" className="btn-outline">
            View Projects
          </a>
          <a href="#contact" className="btn-outline">
            Let&apos;s Connect
          </a>
        </div>
      </div>
    </section>
  );
}
