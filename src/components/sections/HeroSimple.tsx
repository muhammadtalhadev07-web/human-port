"use client";

import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { PORTRAIT_CUTOUT_SRC } from "@/lib/portrait";

/* Full-viewport hero — big cutout portrait centred BEHIND the type.
   PORTRAIT: embedded WebP data URI (studio backdrop removed with
   GrabCut) — embedded because the GitHub snapshot push cannot carry
   binary files. No grid behind the portrait — clean black only.
   Heading sizes are deliberately capped (max 5.2rem, 2 lines ≈ 174px)
   with modest top/bottom padding so the full heading fits inside 100svh
   on desktop and on short viewports — it was clipping before.
   Entrance animation (GSAP, gsap.from so the hero stays visible even if
   GSAP fails): portrait clip-path reveals from the bottom while scaling
   1.12 → 1, heading lines rise one by one from behind an overflow-hidden
   mask, then subtext / button / corners fade in. */
export default function HeroSimple() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-hero-portrait]", {
        clipPath: "inset(100% 0% 0% 0%)",
        scale: 1.12,
        duration: 1.25,
        ease: "power4.out",
      });
      gsap.from("[data-hero-line]", {
        yPercent: 115,
        duration: 1.05,
        stagger: 0.13,
        delay: 0.3,
        ease: "power4.out",
      });
      gsap.from("[data-hero-el]", {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        delay: 0.75,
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
      {/* Portrait behind the type, bigger, cropped at the bottom.
          Centring lives on the outer wrapper so GSAP's scale transform
          on the inner element cannot un-centre it. */}
      <div className="absolute inset-x-0 bottom-0 z-0 flex justify-center pointer-events-none">
        <div
          data-hero-portrait
          className="w-[min(680px,92vw)] h-[70vh] overflow-hidden [mask-image:linear-gradient(to_bottom,black_85%,transparent)]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={PORTRAIT_CUTOUT_SRC}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-top grayscale"
          />
        </div>
      </div>

      {/* Scroll cue: thin outlined circle with a centre dot, left edge */}
      <div
        data-hero-el
        className="hidden md:flex absolute left-6 lg:left-10 top-[46%] z-20 items-center justify-center"
        aria-hidden="true"
      >
        <span className="w-9 h-9 rounded-full border border-[#4a4a4a] flex items-center justify-center">
          <span className="w-1.5 h-1.5 rounded-full bg-[#f5f5f5]" />
        </span>
      </div>

      {/* Heading + subtext, centred over the portrait.
          Content ≈ 336px + pt-24 (96px) + pb-40 (160px) ≈ 592px total,
          so it fits inside 100svh even on a ~600px-tall viewport. */}
      <div className="editorial-container relative z-10 flex-1 flex flex-col items-center justify-center text-center pt-24 pb-40">
        <h1 className="font-light tracking-[-0.04em] leading-[1.04] text-[clamp(2.6rem,7vw,5.2rem)]">
          <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <span data-hero-line className="block">
              Figma &amp; Graphic
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <span data-hero-line className="block">
              Design Specialist
            </span>
          </span>
        </h1>
        <p
          data-hero-el
          className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#a8a8a8]"
        >
          5+ years of Figma, logos, brand identities and packaging for small
          brands — simple, honest design that is easy to use and easy to
          remember.
        </p>
        <div data-hero-el className="mt-8">
          <a
            href="/contact"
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
