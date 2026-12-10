"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp, Mail, Phone } from "lucide-react";
import LogoMark from "@/components/ui/LogoMark";
import Reveal from "@/components/ui/Reveal";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
} from "@/lib/contact";

const navLinks = [
  { label: "Home", href: "/#top" },
  { label: "Projects", href: "/#projects" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Contact", href: "/#contact" },
];

/* Footer, rebuilt on the reference footers' pattern (Sosa): one job
   per block, strict hierarchy, and every piece of information exactly
   once — no giant wordmark (the logo already carries the name), no
   repeated email/phone row, one Back to top control.
   Order: circular back-to-top on the top border → logo + "Let's
   Connect" CTA (email / phone / resume pills, each once, plus the
   availability line) → nav + tagline → copyright line.
   Dark with one lime green accent, flat, no shadows. No social links:
   no real URLs were ever provided for them. */
export default function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const scrollToTop = () => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <footer className="relative border-t border-[#262626]">
      {/* Back to top — small circular control centred on the top border,
          the only back-to-top control in the footer. */}
      <button
        onClick={scrollToTop}
        aria-label="Back to top"
        className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full border border-[#333333] bg-[#0e0e0e] flex items-center justify-center text-[#a8a8a8] transition-colors hover:border-[#bdf532] hover:text-[#bdf532]"
      >
        <ArrowUp className="w-4 h-4" />
      </button>

      {/* Logo + CTA */}
      <div className="editorial-container pt-16 sm:pt-20 pb-14">
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-10 md:gap-16 items-center">
            {/* Logo — the only place the name appears as a mark. */}
            <LogoMark className="h-16 w-auto mx-auto md:mx-0 sm:h-20" />

            <div className="text-center md:text-left">
              <p className="eyebrow">
                Hiring a designer or starting a project?
              </p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="section-heading mt-4 inline-block transition-colors hover:text-[#bdf532]"
              >
                Let&apos;s Connect
              </a>
              <p className="text-[#a8a8a8] text-base leading-relaxed max-w-md mt-4 mx-auto md:mx-0">
                Tell me about your brand — logo, packaging, or a full Figma
                design system. I&apos;ll reply with the next steps.
              </p>
              <p className="mt-4 text-sm text-[#f5f5f5]">
                <span
                  aria-hidden="true"
                  className="mr-2 inline-block w-2 h-2 rounded-full bg-[#bdf532] align-middle"
                />
                Available for brand projects
              </p>
              {/* Email, phone and resume — each appears once, here. */}
              <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-3">
                <a href={`mailto:${CONTACT_EMAIL}`} className="btn-outline">
                  <Mail className="w-4 h-4" />
                  {CONTACT_EMAIL}
                </a>
                <a href={CONTACT_PHONE_TEL} className="btn-outline">
                  <Phone className="w-4 h-4" />
                  {CONTACT_PHONE_DISPLAY}
                </a>
                <a
                  href="/resume.pdf"
                  download="Humaira_Shaheen_Resume.pdf"
                  className="btn-outline"
                >
                  Download Resume
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Nav + tagline */}
      <div className="border-t border-[#262626]">
        <div className="editorial-container py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-xs uppercase tracking-[0.18em] text-[#a8a8a8]">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="transition-colors hover:text-[#bdf532]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <p className="text-xs text-[#a8a8a8]/70">
            Figma • Graphic Design • Branding • Logo
          </p>
        </div>
      </div>

      {/* Copyright — the only text line naming the brand. */}
      <div className="border-t border-[#262626]">
        <div className="editorial-container py-6">
          <p className="text-xs text-[#a8a8a8]/70 text-center sm:text-left">
            © {year} Humaira Shaheen — Figma &amp; Graphic Designer. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
