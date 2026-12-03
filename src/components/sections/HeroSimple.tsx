"use client";

import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { gsap } from "@/lib/gsap";

/* Full-viewport hero — portrait centred BEHIND the type, heading on top.
   PORTRAIT SLOT: /images/portrait.png (already exists).
   Load animation: page starts from black; portrait rises into place
   behind the heading while the heading fades/rises in. No WebGL. */
export default function HeroSimple() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set("[data-hero-portrait]", { y: 80, opacity: 0 });
      gsap.set("[data-hero-el]", { y: 32, opacity: 0 });
      gsap.to("[data-hero-portrait]", {
        y: 0,
        opacity: 1,
        duration: 1.1,
        ease: "power3.out",
      });
      gsap.to("[data-hero-el]", {
        y: 0,
        opacity: 1,
        duration: 0.9,
        stagger: 0.12,
        delay: 0.25,
        ease: "power3.out",
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden min-h-[100svh] flex flex-col bg-[#0e0e0e]"
    >
      <div className="hero-grid-bg absolute inset-0 pointer-events-none" />

      {/* Portrait behind the type, cropped at the bottom */}
      <div
        data-hero-portrait
        className="absolute bottom-0 left-1/2 -translate-x-1/2 z-0 w-[min(460px,84vw)] h-[58vh] sm:h-[64vh] overflow-hidden [mask-image:linear-gradient(to_bottom,black_82%,transparent)]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/portrait.png"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-top grayscale opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e0e]/60 via-transparent to-[#0e0e0e]/30" />
      </div>

      {/* Scroll cue: thin outlined circle with a centre dot, left edge */}
      <div
        data-hero-el
        className="hidden md:flex absolute left-6 lg:left-10 top-1/2 -translate-y-1/2 z-20 items-center justify-center"
        aria-hidden="true"
      >
        <span className="w-9 h-9 rounded-full border border-[#4a4a4a] flex items-center justify-center">
          <span className="w-1.5 h-1.5 rounded-full bg-[#f5f5f5]" />
        </span>
      </div>

      {/* Heading + subtext, centred over the portrait */}
      <div className="editorial-container relative z-10 flex-1 flex flex-col items-center justify-center text-center pt-28 pb-56 sm:pb-64">
        <h1
          data-hero-el
          className="font-light tracking-[-0.04em] leading-[1.02] text-[clamp(2.9rem,8vw,6.5rem)]"
        >
          Figma &amp; Graphic
          <br />
          Design Specialist
        </h1>
        <p
          data-hero-el
          className="mt-7 max-w-xl text-base sm:text-lg leading-relaxed text-[#a8a8a8]"
        >
          5+ years of Figma, logos, brand identities and packaging for small
          brands — simple, honest design that is easy to use and easy to
          remember.
        </p>
        <div data-hero-el className="mt-9">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#f5f5f5] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0e0e0e] hover:bg-white transition-colors"
          >
            Contact
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Bottom corners: availability left, signature right */}
      <div className="absolute bottom-6 left-0 right-0 z-20">
        <div className="editorial-container flex items-end justify-between gap-6">
          <p data-hero-el className="text-xs sm:text-sm text-[#a8a8a8]">
            Available for brand projects
          </p>
          <div data-hero-el className="text-right">
            <p className="signature text-3xl sm:text-4xl leading-none text-[#f5f5f5]">
              Humaira Shaheen
            </p>
            <p className="mt-1.5 text-[11px] uppercase tracking-[0.2em] text-[#a8a8a8]">
              Figma &amp; Graphic Designer
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
