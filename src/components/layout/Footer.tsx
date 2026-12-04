"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Mail, Phone } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
} from "@/lib/contact";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/* Footer — hiring CTA, large wordmark, contact row (real email +
   phone), nav, and a bottom bar with copyright + Back to top.
   Monochrome, flat, no shadows. No social links: the old LinkedIn
   link pointed nowhere (href="#") so it was removed, not invented. */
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
    <footer id="contact" className="border-t border-[#262626]">
      {/* Hiring CTA */}
      <div className="editorial-container pt-20 sm:pt-24 pb-16 text-center">
        <Reveal>
          {/* Small badge / seal — the logo now appears only once in the
              footer, as the large wordmark below, so nothing is doubled. */}
          <div className="mx-auto w-8 h-8 rounded-full border border-[#333333] flex items-center justify-center text-xs text-[#a8a8a8]">
            ✦
          </div>
          <p className="eyebrow mt-8">
            Hiring a designer or starting a project?
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="section-heading mt-4 inline-block hover:text-white transition-colors"
          >
            Let&apos;s Connect
          </a>
          <p className="text-[#a8a8a8] text-base leading-relaxed max-w-md mx-auto mt-4">
            Tell me about your brand — logo, packaging, or a full Figma design
            system. I&apos;ll reply with the next steps.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${CONTACT_EMAIL}`} className="btn-outline">
              <Mail className="w-4 h-4" />
              {CONTACT_EMAIL}
            </a>
            <a href={CONTACT_PHONE_TEL} className="btn-outline">
              <Phone className="w-4 h-4" />
              {CONTACT_PHONE_DISPLAY}
            </a>
            <a href="/resume" className="btn-outline">
              Download Resume
            </a>
          </div>
        </Reveal>
      </div>

      {/* Large wordmark + contact row */}
      <div className="border-t border-[#262626]">
        <div className="editorial-container py-14 sm:py-16">
          <Reveal>
            <p className="text-center font-light tracking-[-0.04em] leading-none whitespace-nowrap text-[clamp(2.4rem,8vw,6rem)]">
              HUMAIRA SHAHEEN
            </p>
            <p className="mt-3 text-center text-xs uppercase tracking-[0.24em] text-[#a8a8a8]">
              Figma &amp; Graphic Designer
            </p>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center sm:text-left">
              <div>
                <p className="eyebrow">Email</p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="mt-2 inline-block text-base text-[#f5f5f5] hover:text-white transition-colors break-all"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
              <div>
                <p className="eyebrow">Phone</p>
                <a
                  href={CONTACT_PHONE_TEL}
                  className="mt-2 inline-block text-base text-[#f5f5f5] hover:text-white transition-colors"
                >
                  {CONTACT_PHONE_DISPLAY}
                </a>
              </div>
              <div>
                <p className="eyebrow">Status</p>
                <p className="mt-2 text-base text-[#f5f5f5]">
                  <span
                    aria-hidden="true"
                    className="mr-2 inline-block w-2 h-2 rounded-full bg-[#f5f5f5] align-middle"
                  />
                  Available for brand projects
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Nav + bottom bar */}
      <div className="border-t border-[#262626]">
        <div className="editorial-container py-8">
          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-xs uppercase tracking-[0.18em] text-[#a8a8a8]">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-[#f5f5f5] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#a8a8a8]/70">
            <p>
              © {year} Humaira Shaheen — Figma &amp; Graphic Designer. All
              rights reserved.
            </p>
            <p>Figma • Graphic Design • Branding • Logo</p>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#a8a8a8] hover:text-[#f5f5f5] transition-colors"
            >
              Back to top
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
