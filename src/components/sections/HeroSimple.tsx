"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { TECBE_SHOWCASE_SRC } from "@/lib/tecbe";
import { DENTAL_SHOWCASE_SRC } from "@/lib/dental-practice";
import { PLANT_SHOWCASE_SRC } from "@/lib/plant-care";

/* One-page hero — editorial split layout with a lime green accent.
   The right side is a studio work board made from Humaira's real
   client projects: printed cards, tape, crop marks and a hand-written
   process note, rather than a portrait. Scrolling gently moves the
   cards at different speeds (parallax) and fills a progress line.
   Motion is skipped for reduced-motion visitors. */
const specialties = [
  "Figma UI/UX",
  "Brand Identity",
  "Logo Design",
  "Packaging",
];

const heroWork = [
  {
    src: TECBE_SHOWCASE_SRC,
    alt: "Tecbe website design, a real client project by Humaira Shaheen",
    caption: "Tecbe — website UI",
    wrapperClassName: "left-[4%] top-[13%] w-[76%]",
    cardClassName: "-rotate-2",
    imageClassName: "aspect-[4/3]",
    scrollY: -54,
  },
  {
    src: DENTAL_SHOWCASE_SRC,
    alt: "Dental Practice booking dashboard, a real client project by Humaira Shaheen",
    caption: "Dental Practice — dashboard",
    wrapperClassName: "right-[1%] top-[47%] w-[60%]",
    cardClassName: "rotate-[2.5deg]",
    imageClassName: "aspect-[16/10]",
    scrollY: 38,
  },
  {
    src: PLANT_SHOWCASE_SRC,
    alt: "Plant Care mobile app design, a real client project by Humaira Shaheen",
    caption: "Plant Care — app UI",
    wrapperClassName: "bottom-[2%] left-[2%] w-[44%]",
    cardClassName: "-rotate-3",
    imageClassName: "aspect-[4/3]",
    scrollY: -30,
  },
];

export default function HeroSimple() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-hero-card-inner]", {
        y: 42,
        opacity: 0,
        duration: 0.95,
        stagger: 0.14,
        ease: "power3.out",
      });
      gsap.from("[data-hero-note]", {
        y: -18,
        opacity: 0,
        rotate: 8,
        duration: 0.8,
        delay: 0.45,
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

      /* Scroll-based parallax: each printed card drifts at its own
         speed while the hero scrolls away, the copy eases back, and
         the lime progress line fills along the bottom edge. */
      const scrollTrigger = {
        trigger: ref.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      } as const;

      gsap.utils
        .toArray<HTMLElement>("[data-hero-card]")
        .forEach((card, index) => {
          gsap.to(card, {
            y: heroWork[index]?.scrollY ?? -32,
            ease: "none",
            scrollTrigger,
          });
        });
      gsap.to("[data-hero-note-wrap]", {
        y: 26,
        ease: "none",
        scrollTrigger,
      });
      gsap.to("[data-hero-copy]", {
        y: 34,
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
      className="relative overflow-hidden border-b border-[#262626] bg-[#0e0e0e]"
    >
      {/* Lime green colour wash + faint grid — flat colour, no shadows. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="hero-grid-bg absolute inset-0 opacity-70" />
        <div className="absolute -left-40 top-16 h-96 w-96 rounded-full bg-[#bdf532]/10 blur-3xl" />
        <div className="absolute -right-32 top-0 h-[30rem] w-[30rem] rounded-full bg-[#bdf532]/15 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-[#bdf532]/[0.07] blur-3xl" />
      </div>

      <div className="editorial-container relative z-10 grid items-center gap-14 py-16 sm:py-20 lg:min-h-[calc(100svh-88px)] lg:grid-cols-12 lg:gap-10 lg:py-14">
        <div data-hero-copy className="lg:col-span-7">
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

        {/* Studio work board: real project prints pinned up with tape,
            crop marks and a hand-written note — work first, no portrait. */}
        <div className="relative mx-auto h-[540px] w-full max-w-[540px] sm:h-[610px] lg:col-span-5 lg:h-[660px]">
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-[1.75rem] border border-[#2c2c2c] bg-[#121212]"
          >
            <div className="hero-grid-bg absolute inset-0 opacity-50" />
            <span className="absolute left-4 top-3 text-sm text-[#5c5c5c]">+</span>
            <span className="absolute right-4 top-3 text-sm text-[#5c5c5c]">+</span>
            <span className="absolute bottom-3 left-4 text-sm text-[#5c5c5c]">+</span>
            <span className="absolute bottom-3 right-4 text-sm text-[#5c5c5c]">+</span>
            <p className="absolute left-6 top-5 text-[10px] uppercase tracking-[0.22em] text-[#8f8f8f]">
              Selected work — 01 / 03
            </p>
            <p className="absolute right-6 top-5 hidden text-[10px] uppercase tracking-[0.22em] text-[#bdf532] sm:block">
              Real client projects
            </p>
          </div>

          {heroWork.map((work) => (
            <figure
              key={work.caption}
              data-hero-card
              className={`absolute ${work.wrapperClassName}`}
            >
              <div
                data-hero-card-inner
                className={`relative border border-[#d8d8d8] bg-[#f5f5f5] p-2 pb-9 ${work.cardClassName}`}
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 -rotate-2 bg-[#e7ffb0]/80"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={work.src}
                  alt={work.alt}
                  className={`${work.imageClassName} w-full object-cover object-top`}
                />
                <figcaption className="signature absolute bottom-1.5 left-3 text-xl leading-none text-[#262626]">
                  {work.caption}
                </figcaption>
              </div>
            </figure>
          ))}

          <div data-hero-note-wrap className="absolute right-[4%] top-[7%] w-36 sm:w-40">
            <div
              data-hero-note
              className="relative rotate-3 bg-[#bdf532] px-4 pb-4 pt-5 text-[#0e0e0e]"
            >
              <span
                aria-hidden="true"
                className="absolute -top-3 left-1/2 h-6 w-16 -translate-x-1/2 rotate-2 bg-[#f5f5f5]/70"
              />
              <p className="signature text-2xl leading-tight">
                sketch first,
                <br />
                pixels second
              </p>
              <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.18em]">
                Sketch → Figma → Handoff
              </p>
            </div>
          </div>

          <div
            data-hero-el
            className="absolute bottom-[4%] right-[5%] flex items-center gap-2 rounded-full border border-[#333333] bg-[#0e0e0e]/90 px-3.5 py-2"
            aria-label="Brand colours: black, lime green and off-white"
          >
            <span className="h-3.5 w-3.5 rounded-full border border-[#555555] bg-[#0e0e0e]" />
            <span className="h-3.5 w-3.5 rounded-full bg-[#bdf532]" />
            <span className="h-3.5 w-3.5 rounded-full bg-[#f5f5f5]" />
            <span className="ml-1 text-[10px] uppercase tracking-[0.18em] text-[#a8a8a8]">
              Brand colours
            </span>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        data-hero-progress
        className="absolute bottom-0 left-0 z-20 h-[3px] w-full origin-left scale-x-0 bg-[#bdf532]"
      />
    </section>
  );
}
