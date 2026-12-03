"use client";

import { Menu } from "lucide-react";

interface HeaderProps {
  onMenuToggle: () => void;
}

/* Minimal dark bar.
   Desktop (lg+): HS monogram + name left, plain text links centre/right,
   white RESUME pill linking to /resume.
   Mobile (<lg): only the hamburger; it opens the full-screen overlay. */
export default function Header({ onMenuToggle }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full bg-[#0e0e0e]/90 backdrop-blur-md py-4">
      <div className="editorial-container flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3">
          {/* LOGO SLOT: "HS" monogram — replace with a logo image file
              (e.g. /images/logo.png) when Humaira supplies one. */}
          <span className="w-9 h-9 rounded-full border border-[#333333] flex items-center justify-center text-sm font-medium tracking-tight">
            HS
          </span>
          <span className="text-sm font-medium tracking-tight">
            Humaira Shaheen
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-8 text-xs uppercase tracking-[0.18em] text-[#a8a8a8]">
          <a href="#projects" className="hover:text-[#f5f5f5] transition-colors">
            Projects
          </a>
          <a href="#about" className="hover:text-[#f5f5f5] transition-colors">
            About
          </a>
          <a href="#services" className="hover:text-[#f5f5f5] transition-colors">
            Services
          </a>
          <a href="#contact" className="hover:text-[#f5f5f5] transition-colors">
            Contact
          </a>
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href="/resume"
            className="inline-flex items-center rounded-full bg-[#f5f5f5] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0e0e0e] hover:bg-white transition-colors"
          >
            Resume
          </a>
        </div>

        <button
          onClick={onMenuToggle}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#333333] hover:border-[#f5f5f5] transition-colors"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}
