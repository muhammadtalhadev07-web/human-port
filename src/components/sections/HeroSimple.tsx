"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { PORTRAIT_CUTOUT_SRC } from "@/lib/portrait";

/* One-page hero — editorial split layout with a lime/purple
   accent. Copy and calls to action sit left; Humaira's colour portrait
   sits in a softly lit arch panel right. The portrait remains an
   embedded WebP data URI because the GitHub snapshot push cannot
   carry binary files. Entrance motion stays subtle and is skipped
   for reduced-motion visitors. */
const specialties = [
  "Figma UI/UX",
  "Brand Identity",
  "Logo Design",
  "Packaging",
];

export default function HeroSimple() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-hero-portrait]", {
        y: 36,
        opacity: 0,
        scale: 0.985,
        duration: 1.05,
        ease: "power3.out",
      });
      gsap.from("[data-hero-line]", {
        yPercent: 115,
        duration: 1,
        stagger: 0.12,
        delay: 0.18,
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
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      id="home"
      className="relative overflow-hidden border-b border-[#262626] bg-[#0e0e0e]"
    >
      {/* Lime and purple colour wash + faint grid — flat colour, no shadows. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="hero-grid-bg absolute inset-0 opacity-70" />
        <div className="absolute -left-40 top-16 h-96 w-96 rounded-full bg-[#bdf532]/10 blur-3xl" />
        <div className="absolute -right-32 top-0 h-[30rem] w-[30rem] rounded-full bg-[#7a38e4]/15 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-[#bdf532]/[0.07] blur-3xl" />
      </div>

      <div className="editorial-container relative z-10 grid items-center gap-14 py-16 sm:py-20 lg:min-h-[calc(100svh-88px)] lg:grid-cols-12 lg:gap-10 lg:py-14">
        <div className="lg:col-span-7">
          <div
            data-hero-el
            className="inline-flex items-center gap-2.5 rounded-full border border-[#bdf532]/35 bg-[#bdf532]/10 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#e7ffb0]"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#bdf532]" />
            Available for brand projects
          </div>

          <p data-hero-el className="eyebrow mt-8">
            Humaira Shaheen — Figma &amp; Graphic Designer
          </p>

          <h1 className="mt-5 max-w-3xl text-[clamp(3.1rem,8vw,6.4rem)] font-light leading-[0.98] tracking-[-0.055em]">
            <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
              <span data-hero-line className="block">
                I design <span className="accent-gradient-text">brands</span>
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
              <span data-hero-line className="block">
                people remember.
              </span>
            </span>
          </h1>

          <p
            data-hero-el
            className="mt-7 max-w-xl text-base leading-relaxed text-[#b8b8b8] sm:text-lg"
          >
            5+ years of Figma, logos, brand identities and packaging for
            small brands — simple, honest design that is easy to use and
            easy to remember.
          </p>

          <div data-hero-el className="mt-9 flex flex-wrap gap-3">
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

          <div data-hero-el className="mt-9 flex flex-wrap gap-2">
            {specialties.map((specialty) => (
              <span
                key={specialty}
                className="rounded-full border border-[#333333] bg-white/[0.03] px-3.5 py-2 text-[11px] uppercase tracking-[0.14em] text-[#c9c9c9]"
              >
                {specialty}
              </span>
            ))}
          </div>

          <dl
            data-hero-el
            className="mt-11 grid max-w-xl grid-cols-3 gap-5 border-t border-[#2b2b2b] pt-6"
          >
            <div>
              <dt className="text-2xl font-light text-[#f5f5f5] sm:text-3xl">5+</dt>
              <dd className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#8f8f8f]">
                Years experience
              </dd>
            </div>
            <div>
              <dt className="text-2xl font-light text-[#f5f5f5] sm:text-3xl">5</dt>
              <dd className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#8f8f8f]">
                Real client projects
              </dd>
            </div>
            <div>
              <dt className="text-2xl font-light text-[#f5f5f5] sm:text-3xl">13</dt>
              <dd className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#8f8f8f]">
                Portfolio projects
              </dd>
            </div>
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-[520px] lg:col-span-5">
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] border border-[#bdf532]/35"
          />
          <div
            data-hero-portrait
            className="relative overflow-hidden rounded-[2rem] border border-[#bdf532]/25 bg-[radial-gradient(circle_at_50%_18%,rgba(122,56,228,0.38),rgba(189,245,50,0.16)_42%,rgba(23,23,23,0.96)_78%)]"
          >
            <div aria-hidden="true" className="hero-grid-bg absolute inset-0 opacity-60" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={PORTRAIT_CUTOUT_SRC}
              alt="Humaira Shaheen, Figma and graphic designer"
              className="relative aspect-[4/5] w-full object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0e0e0e]/85 to-transparent"
            />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
              <div>
                <p className="signature text-3xl leading-none text-[#f5f5f5] sm:text-4xl">
                  Humaira Shaheen
                </p>
                <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-[#e7ffb0]">
                  Figma • Branding • Logo
                </p>
              </div>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#bdf532]/45 bg-[#0e0e0e]/70 text-[#bdf532]">
                <Sparkles className="h-5 w-5" />
              </span>
            </div>
          </div>

          <div
            data-hero-el
            className="absolute -left-2 top-8 rounded-2xl border border-[#bdf532]/30 bg-[#171717]/95 px-4 py-3 sm:-left-8"
          >
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#bdf532]">
              Figma UI/UX
            </p>
            <p className="mt-1 text-sm text-[#f5f5f5]">Clean design systems</p>
          </div>
          <div
            data-hero-el
            className="absolute -right-2 bottom-24 rounded-2xl border border-[#bdf532]/30 bg-[#171717]/95 px-4 py-3 sm:-right-6"
          >
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#bdf532]">
              Brand Identity
            </p>
            <p className="mt-1 text-sm text-[#f5f5f5]">Logo • Packaging • Print</p>
          </div>
        </div>
      </div>
    </section>
  );
}
