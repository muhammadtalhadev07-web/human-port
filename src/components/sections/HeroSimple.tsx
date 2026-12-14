"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { instrumentSerif, spaceGrotesk } from "@/lib/fonts";

/* Typographic hero — no images at all. The strategy: the hero itself
   is the designer's canvas. A Figma-like grid with rulers, guides, a
   selection box around the serif word, type/colour annotations and a
   giant outlined HS watermark say "designer" before a single project
   is shown. Space Grotesk carries the headline; Instrument Serif
   italic sets one word apart. Scroll moves the watermark and fills
   the lime progress line. Motion is skipped for reduced-motion. */
const specialties = [
  "Figma UI/UX",
  "Brand Identity",
  "Logo Design",
  "Packaging",
];

const stats = [
  { value: "6", label: "Years experience" },
  { value: "5", label: "Real client projects" },
  { value: "4", label: "Design tools" },
];

export default function HeroSimple() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-hero-line]", {
        yPercent: 115,
        duration: 1.05,
        stagger: 0.13,
        delay: 0.15,
        ease: "power4.out",
      });
      gsap.from("[data-hero-el]", {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        delay: 0.55,
        ease: "power3.out",
      });
      gsap.from("[data-hero-annotation]", {
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        delay: 0.9,
        ease: "power2.out",
      });

      const scrollTrigger = {
        trigger: ref.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      } as const;

      gsap.to("[data-hero-watermark]", {
        y: -90,
        ease: "none",
        scrollTrigger,
      });
      gsap.to("[data-hero-copy]", {
        y: 36,
        opacity: 0.45,
        ease: "none",
        scrollTrigger,
      });
      gsap.fromTo(
        "[data-hero-progress]",
        { scaleX: 0 },
        { scaleX: 1, ease: "none", scrollTrigger },
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      id="home"
className="relative overflow-hidden border-b border-[#262626] bg-black"
    >
      {/* Designer canvas background: grid, lime washes, guides and a
          giant outlined HS watermark. Flat colour, no shadows. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {/* Reference background, rebuilt in pure CSS (no image asset):
            black base, vertical column stripes that fade in toward the
            bottom, and a deep purple glow rising from the lower right. */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 55% at 78% 108%, rgba(109,40,217,0.55) 0%, rgba(76,29,149,0.32) 42%, rgba(0,0,0,0) 72%), radial-gradient(45% 40% at 55% 112%, rgba(124,58,237,0.28) 0%, rgba(0,0,0,0) 70%), linear-gradient(180deg, #000000 0%, #030208 55%, #0a0618 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "repeating-linear-gradient(90deg, rgba(255,255,255,0.035) 0px, rgba(255,255,255,0.035) 72px, rgba(0,0,0,0.28) 72px, rgba(0,0,0,0.28) 144px)",
            maskImage:
              "linear-gradient(180deg, rgba(0,0,0,0) 8%, rgba(0,0,0,0.35) 42%, rgba(0,0,0,1) 78%)",
            WebkitMaskImage:
              "linear-gradient(180deg, rgba(0,0,0,0) 8%, rgba(0,0,0,0.35) 42%, rgba(0,0,0,1) 78%)",
          }}
        />
        <div className="absolute left-1/2 top-0 h-80 w-[52rem] -translate-x-1/2 rounded-full bg-[#bdf532]/8 blur-3xl" />
        <span className="absolute inset-3 rounded-[2rem] border border-[#bdf532]/45 sm:inset-5" style={{ boxShadow: "inset 0 0 90px rgba(189,245,50,0.10), inset 0 1px 0 rgba(212,255,112,0.35), 0 40px 100px rgba(0,0,0,0.9), 0 0 40px rgba(189,245,50,0.12)" }} />
      </div>



      <div
        data-hero-copy
        className="editorial-container relative z-10 flex flex-col items-center justify-center py-16 text-center sm:py-20 lg:min-h-[calc(100svh-88px)] lg:py-14"
      >
        <div className="flex flex-wrap items-center justify-center gap-4">
          <div
            data-hero-el
            className="inline-flex items-center gap-2.5 rounded-full border border-[#bdf532]/35 bg-[#bdf532]/10 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#e7ffb0]"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#bdf532]" />
            Available for brand projects
          </div>
        </div>

        <p data-hero-el className="eyebrow mt-10">
          Humaira Shaheen — UI/UX &amp; Graphic Designer
        </p>

        <h1
          className={`${spaceGrotesk.className} mt-5 font-semibold uppercase leading-[0.92] tracking-[-0.02em] text-[#f5f5f5]`}
        >
          <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
            <span data-hero-line className="block bg-gradient-to-b from-white via-white to-[#9a9a9a] bg-clip-text text-[clamp(3.2rem,9.5vw,7.8rem)] text-transparent">
              I design
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.14em] -mb-[0.1em]">
            <span data-hero-line className="block">
              <span className="relative inline-block">
                <span
                  className={`${instrumentSerif.className} text-[clamp(3.8rem,11vw,9rem)] font-normal lowercase italic leading-[0.95] tracking-normal text-[#bdf532]`}
                >
                  brands
                </span>
                <svg aria-hidden="true" viewBox="0 0 300 14" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full">
                  <path d="M4 10 C 80 2, 220 2, 296 8" fill="none" stroke="#bdf532" strokeWidth="5" strokeLinecap="round" />
                </svg>
              </span>
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <span data-hero-line className="block text-[clamp(3.2rem,9.5vw,7.8rem)]">
              people{" "}
              <span
                className="text-transparent"
                style={{ WebkitTextStroke: "2px #f5f5f5" }}
              >
                remember.
              </span>
            </span>
          </span>
        </h1>

        <div className="mt-10">
          <div>
            <p
              data-hero-el
              className="mx-auto max-w-xl text-base leading-relaxed text-[#b8b8b8] sm:text-lg"
            >
              6 years of Figma, logos, brand identities and packaging for
              small brands — simple, honest design that is easy to use and
              easy to remember.
            </p>
            <div data-hero-el className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-[#bdf532] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0e0e0e] transition-colors hover:bg-[#d4ff70]"
              >
                View Projects
                <ArrowDown className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#444444] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#f5f5f5] transition-colors hover:border-[#bdf532] hover:text-[#bdf532]"
              >
                Let&apos;s Talk
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div aria-hidden="true" data-hero-el className="mx-auto mt-10 h-[3px] w-full max-w-3xl rounded-full" style={{ background: "linear-gradient(90deg, rgba(189,245,50,0) 0%, #84cc16 18%, #d4ff70 38%, #ffffff 50%, #d4ff70 62%, #84cc16 82%, rgba(189,245,50,0) 100%)", boxShadow: "0 0 14px 3px rgba(189,245,50,0.65), 0 0 44px 12px rgba(132,204,22,0.30)" }} />
            <div data-hero-el className="mt-8 flex flex-wrap justify-center gap-2">
              {specialties.map((specialty) => (
                <span
                  key={specialty}
                  className="rounded-full border border-[#333333] bg-white/[0.03] px-3.5 py-2 text-[11px] uppercase tracking-[0.14em] text-[#c9c9c9]"
                >
                  {specialty}
                </span>
              ))}
            </div>
          </div>

        </div>

        <dl
          data-hero-el
          className="mt-12 grid w-full max-w-2xl grid-cols-3 gap-5 border-t border-[#bdf532]/40 pt-6"
        >
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt
                className={`${spaceGrotesk.className} text-2xl font-medium text-[#f5f5f5] sm:text-3xl`}
              >
                {stat.value}
              </dt>
              <dd className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#8f8f8f]">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Lime marquee strip along the hero's bottom */}
      <div aria-hidden="true" className="relative z-10 overflow-hidden border-t border-[#262626] bg-[#bdf532] py-2.5">
        <div className="animate-ticker-slow flex w-max">
          {[0, 1].map((copy) => (
            <span key={copy} className="flex shrink-0 items-center whitespace-nowrap">
              {specialties.concat(specialties).map((item, i) => (
                <span
                  key={`${copy}-${i}`}
                  className={`${spaceGrotesk.className} flex items-center text-sm font-semibold uppercase tracking-[0.18em] text-[#0e0e0e]`}
                >
                  <span className="px-6">{item}</span>
                  <span>✦</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <div
        aria-hidden="true"
        data-hero-progress
        className="absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 bg-[#bdf532]"
      />
    </section>
  );
}
