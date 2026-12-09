"use client";

import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
} from "@/lib/contact";

/* Resume page for Humaira Shaheen — Sosa-style dark minimal.
   Printable: use the Print button (browser Print → Save as PDF). */

export default function ResumePage() {
  return (
    <main className="editorial-container py-20">
      <Link href="/#top" className="text-xs uppercase tracking-[0.18em] text-[#a8a8a8] transition-colors hover:text-[#2dd4bf]">
        ← Back to Home
      </Link>

      <Reveal>
        <header className="mt-10 border-b border-[#262626] pb-10">
          <p className="text-xs uppercase tracking-[0.2em] text-[#a8a8a8]">Resume — Figma &amp; Graphic Designer</p>
          <h1 className="mt-4 text-5xl md:text-6xl font-light tracking-tight">Humaira Shaheen</h1>
          <p className="mt-4 max-w-xl text-[#a8a8a8] leading-relaxed">
            Figma &amp; graphic designer with 5+ years of experience. I design logos, brand
            identities, packaging and Figma design systems for small brands — simple,
            honest work that is easy to use and easy to remember.
          </p>
          <p className="mt-4 text-sm text-[#a8a8a8]">
            <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-[#f5f5f5] transition-colors">
              {CONTACT_EMAIL}
            </a>
            <span className="mx-2">•</span>
            <a href={CONTACT_PHONE_TEL} className="hover:text-[#f5f5f5] transition-colors">
              {CONTACT_PHONE_DISPLAY}
            </a>
          </p>
          <button
            onClick={() => window.print()}
            className="mt-6 inline-flex items-center rounded-full bg-[#f5f5f5] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0e0e0e] hover:bg-white transition-colors"
          >
            Print / Save as PDF
          </button>
        </header>
      </Reveal>

      <Reveal delay={80}>
        <section className="py-10 border-b border-[#262626]">
          <h2 className="text-xs uppercase tracking-[0.2em] text-[#a8a8a8]">Services</h2>
          <ul className="mt-4 space-y-2 text-lg">
            <li>01 — Figma UI/UX Design</li>
            <li>02 — Graphic Design</li>
            <li>03 — Branding &amp; Logo Design</li>
            <li>04 — Illustration</li>
            <li>05 — Packaging</li>
          </ul>
        </section>
      </Reveal>

      <Reveal delay={160}>
        <section className="py-10 border-b border-[#262626]">
          <h2 className="text-xs uppercase tracking-[0.2em] text-[#a8a8a8]">Selected Projects</h2>
          <ul className="mt-4 space-y-2 text-lg">
            <li>NOOR — Luxury skincare brand identity</li>
            <li>KINETIX — Figma UI for a reading app</li>
            <li>BOTANICA — Packaging &amp; poster system</li>
            <li>AURELLE — Jewellery logo &amp; identity</li>
            <li>ZEST — Coffee packaging</li>
            <li>MONO — Festival brand identity</li>
            <li>LUMEN — Fitness app UI in Figma</li>
            <li>SOLACE — Tea brand &amp; labels</li>
          </ul>
        </section>
      </Reveal>

      <Reveal delay={240}>
        <section className="py-10">
          <h2 className="text-xs uppercase tracking-[0.2em] text-[#a8a8a8]">Skills</h2>
          <p className="mt-4 text-lg text-[#f5f5f5]">Figma · Brand Identity · Logo Design · Packaging · Print · Social Media</p>
          <p className="mt-4 text-sm text-[#a8a8a8]">5+ Years in Design · 60+ Brand Projects · 40+ Happy Clients</p>
        </section>
      </Reveal>
    </main>
  );
}
