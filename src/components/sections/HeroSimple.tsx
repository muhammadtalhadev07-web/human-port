"use client";

import { useEffect, useRef, useState } from "react";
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
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null);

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
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setCursor({
          x: Math.round(event.clientX - rect.left),
          y: Math.round(event.clientY - rect.top),
        });
      }}
      onMouseLeave={() => setCursor(null)}
      className="relative overflow-hidden border-b border-[#262626] bg-[#0e0e0e]"
    >
      {/* Designer canvas background: grid, lime washes, guides and a
          giant outlined HS watermark. Flat colour, no shadows. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="hero-grid-bg absolute inset-0 opacity-80" />
        <span className="absolute -left-40 top-16 h-96 w-96 rounded-full border border-[#bdf532]/15" />
        <span className="absolute -left-24 top-32 h-64 w-64 rounded-full border border-[#bdf532]/10" />
        <span className="absolute -right-32 bottom-24 h-[26rem] w-[26rem] rounded-full border border-white/[0.06]" />
        <span className="absolute left-0 top-[62%] h-px w-[130%] origin-left -rotate-6 bg-gradient-to-r from-transparent via-[#bdf532]/25 to-transparent" />
        <span
          data-hero-watermark
          className={`${spaceGrotesk.className} absolute -right-8 top-1/2 hidden -translate-y-1/2 select-none text-[26rem] font-bold leading-none tracking-tighter text-transparent lg:block`}
          style={{ WebkitTextStroke: "1px rgba(189,245,50,0.16)" }}
        >
          HS
        </span>
        <span className="absolute inset-y-0 left-[6%] w-px bg-[#bdf532]/10" />
        <span className="absolute inset-y-0 right-[6%] w-px bg-[#bdf532]/10" />
        <span className="absolute inset-x-0 top-[18%] h-px bg-white/[0.04]" />
        <span className="absolute inset-x-0 top-0 flex justify-between px-6 pt-1 text-[9px] tracking-widest text-[#5c5c5c]">
          {Array.from({ length: 13 }, (_, i) => (
            <span key={i}>{i * 100}</span>
          ))}
        </span>
      </div>

      {/* Mouse crosshair with live coordinates — the canvas follows
          the visitor, like guides in a design tool. Desktop only. */}
      {cursor && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[5] hidden lg:block">
          <span className="absolute inset-y-0 w-px bg-[#bdf532]/20" style={{ left: cursor.x }} />
          <span className="absolute inset-x-0 h-px bg-[#bdf532]/20" style={{ top: cursor.y }} />
          <span
            className="absolute bg-[#bdf532] px-2 py-0.5 font-mono text-[10px] font-medium text-[#0e0e0e]"
            style={{ left: cursor.x + 14, top: cursor.y + 14 }}
          >
            x {cursor.x} · y {cursor.y}
          </span>
        </div>
      )}

      {/* Rotating circular badge */}
      <div
        aria-hidden="true"
        data-hero-annotation
        className="absolute right-[7%] top-24 z-[6] hidden h-28 w-28 items-center justify-center rounded-full border border-[#bdf532]/40 bg-[#0e0e0e] lg:flex"
      >
        <svg viewBox="0 0 100 100" className="spin-seal absolute inset-0 h-full w-full p-1.5">
          <defs>
            <path id="hero-badge-circle" d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0" />
          </defs>
          <text className="fill-[#c9c9c9]" style={{ fontSize: "9px", letterSpacing: "2.4px" }}>
            <textPath href="#hero-badge-circle">UI/UX • BRANDING • LOGO •</textPath>
          </text>
        </svg>
        <span className="text-xl text-[#bdf532]">✦</span>
      </div>

      <div
        data-hero-copy
        className="editorial-container relative z-10 flex flex-col justify-center py-16 sm:py-20 lg:min-h-[calc(100svh-88px)] lg:py-14"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            data-hero-el
            className="inline-flex items-center gap-2.5 rounded-full border border-[#bdf532]/35 bg-[#bdf532]/10 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#e7ffb0]"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#bdf532]" />
            Available for brand projects
          </div>
          <p
            data-hero-annotation
            className="hidden font-mono text-[11px] uppercase tracking-[0.2em] text-[#8f8f8f] sm:block"
          >
            Portfolio ©2026 — Okara, Pakistan
          </p>
        </div>

        <p data-hero-el className="eyebrow mt-10">
          Humaira Shaheen — UI/UX &amp; Graphic Designer
        </p>

        <h1
          className={`${spaceGrotesk.className} mt-5 font-semibold uppercase leading-[0.92] tracking-[-0.02em] text-[#f5f5f5]`}
        >
          <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
            <span data-hero-line className="block text-[clamp(2.9rem,8.5vw,7rem)]">
              I design
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.14em] -mb-[0.1em]">
            <span data-hero-line className="block">
              <span className="relative inline-block border border-[#bdf532]/70 px-3 sm:px-5">
                <span className="absolute -left-1 -top-1 h-2 w-2 bg-[#bdf532]" />
                <span className="absolute -right-1 -top-1 h-2 w-2 bg-[#bdf532]" />
                <span className="absolute -bottom-1 -left-1 h-2 w-2 bg-[#bdf532]" />
                <span className="absolute -bottom-1 -right-1 h-2 w-2 bg-[#bdf532]" />
                <span className="absolute -top-6 left-0 whitespace-nowrap bg-[#bdf532] px-2 py-0.5 font-mono text-[10px] font-medium normal-case tracking-normal text-[#0e0e0e]">
                  brand-identity.fig
                </span>
                <span
                  className={`${instrumentSerif.className} text-[clamp(3.4rem,10vw,8.2rem)] font-normal lowercase italic leading-[0.95] tracking-normal text-[#bdf532]`}
                >
                  brands
                </span>
              </span>
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <span data-hero-line className="block text-[clamp(2.9rem,8.5vw,7rem)]">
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

        <div className="mt-10 grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p
              data-hero-el
              className="max-w-xl text-base leading-relaxed text-[#b8b8b8] sm:text-lg"
            >
              6 years of Figma, logos, brand identities and packaging for
              small brands — simple, honest design that is easy to use and
              easy to remember.
            </p>
            <div data-hero-el className="mt-8 flex flex-wrap gap-3">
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
            <div data-hero-el className="mt-8 flex flex-wrap gap-2">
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

          <div
            data-hero-annotation
            className="hidden font-mono text-[11px] leading-loose text-[#8f8f8f] lg:col-span-5 lg:block lg:justify-self-end"
          >
            <p>
              <span className={`${instrumentSerif.className} text-2xl italic text-[#f5f5f5]`}>
                Aa
              </span>{" "}
              Space Grotesk / Instrument Serif
            </p>
            <p className="mt-2 flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#bdf532]" />
              #BDF532
              <span className="ml-3 h-3 w-3 rounded-full bg-[#f5f5f5]" />
              #F5F5F5
              <span className="ml-3 h-3 w-3 rounded-full border border-[#444444] bg-[#0e0e0e]" />
              #0E0E0E
            </p>
            <p className="mt-2">Figma · Illustrator · Photoshop · Photopea</p>
            <p>Grid 8pt — sketch first, pixels second</p>
          </div>
        </div>

        <dl
          data-hero-el
          className="mt-12 grid max-w-2xl grid-cols-3 gap-5 border-t border-[#2b2b2b] pt-6"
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
