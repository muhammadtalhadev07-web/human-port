"use client";

import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { heroBg } from "@/lib/hero-bg";

/* Minimal hero per Muhammad's reference: only the heading,
   description and a Contact button over the background image.
   Heading in Nohemi, description in Neue Montreal (globals.css). */
export default function HeroSimple() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-hero-el]", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        delay: 0.15,
        ease: "power3.out",
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      id="home"
      className="relative overflow-hidden border-b border-[#262626] bg-black"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={heroBg}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-bottom"
        />
        <div className="absolute inset-0 bg-black/25" />
      </div>

      <div className="editorial-container relative z-10 flex flex-col items-center justify-center py-20 text-center sm:py-24 lg:min-h-[calc(100svh-88px)]">
        <h1
          data-hero-el
          className="max-w-5xl text-[clamp(2.8rem,7.5vw,6rem)] font-medium leading-[1.05] tracking-[-0.02em] text-white"
        >
          UI/UX &amp; Graphic
          <br />
          Design Specialist
        </h1>

        <p
          data-hero-el
          className="mt-7 max-w-3xl text-base leading-relaxed text-[#e8e8e8] sm:text-lg"
        >
          UX/UI and graphic designer with 6 years of design experience across
          websites, apps and brands. I take complicated workflows and make
          them simple to use.
        </p>

        <a
          data-hero-el
          href="#contact"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-black transition-colors hover:bg-[#d6d0ff]"
        >
          Contact
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
