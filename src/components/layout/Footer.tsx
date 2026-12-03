"use client";

import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#top" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer id="contact" className="border-t border-[#262626]">
      {/* Hiring CTA */}
      <div className="editorial-container pt-24 pb-16 text-center">
        <div className="mx-auto w-14 h-14 rounded-full border border-[#333333] flex items-center justify-center text-lg font-medium">
          HS
        </div>
        {/* Small badge / seal */}
        <div className="mx-auto mt-4 w-8 h-8 rounded-full border border-[#333333] flex items-center justify-center text-xs text-[#a8a8a8]">
          ✦
        </div>
        <p className="eyebrow mt-8">
          Hiring a designer or starting a project?
        </p>
        <a
          href="mailto:hello@humairashaheen.design"
          className="section-heading mt-4 inline-block hover:text-white transition-colors"
        >
          Let&apos;s Connect
        </a>
        <p className="text-[#a8a8a8] text-base leading-relaxed max-w-md mx-auto mt-4">
          Tell me about your brand — logo, packaging, or a full Figma design
          system. I&apos;ll reply with the next steps.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="mailto:hello@humairashaheen.design" className="btn-outline">
            hello@humairashaheen.design
          </a>
          <a href="/resume" className="btn-outline">
            Download Resume
          </a>
        </div>
      </div>

      {/* Simple footer */}
      <div className="border-t border-[#262626]">
        <div className="editorial-container py-8">
          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-xs uppercase tracking-[0.18em] text-[#a8a8a8]">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="hover:text-[#f5f5f5] transition-colors">
                {link.label}
              </a>
            ))}
            <a href="#" className="hover:text-[#f5f5f5] transition-colors">
              LinkedIn
            </a>
          </nav>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#a8a8a8]/70">
            <p>© {year} Humaira Shaheen — Figma &amp; Graphic Designer. All rights reserved.</p>
            <p>Figma • Graphic Design • Branding • Logo</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
