"use client";

import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#top" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { label: "Behance", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "LinkedIn", href: "#" },
];

export default function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer id="contact" className="border-t border-[#262626] pt-24 pb-10">
      <div className="editorial-container text-center">
        {/* LOGO SLOT: centred "HS" monogram — replace with a logo image
            file (e.g. /images/logo.png) when Humaira supplies one. */}
        <div className="mx-auto w-14 h-14 rounded-full border border-[#333333] flex items-center justify-center text-lg font-medium">
          HS
        </div>

        <p className="eyebrow mt-8">Have a brand in mind?</p>
        <h2 className="section-heading mt-4">Let&apos;s Connect</h2>
        <p className="text-[#a8a8a8] text-base leading-relaxed max-w-md mx-auto mt-4">
          Tell me about your brand — logo, packaging, or a full Figma design
          system. I&apos;ll reply with the next steps.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="mailto:hello@humairashaheen.design" className="btn-outline">
            hello@humairashaheen.design
          </a>
        </div>

        <nav className="mt-16 flex flex-wrap justify-center gap-x-8 gap-y-3 text-xs uppercase tracking-[0.18em] text-[#a8a8a8]">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="hover:text-[#f5f5f5] transition-colors">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs uppercase tracking-[0.18em] text-[#a8a8a8]">
          {socialLinks.map((s) => (
            <a key={s.label} href={s.href} className="hover:text-[#f5f5f5] transition-colors">
              {s.label}
            </a>
          ))}
        </div>

        <p className="mt-12 text-xs text-[#a8a8a8]/70">
          © {year} Humaira Shaheen — Figma &amp; Graphic Designer. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
