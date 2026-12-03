"use client";

import { Menu } from "lucide-react";

interface HeaderProps {
  onMenuToggle: () => void;
}

/* Minimal dark bar: small HS monogram left, Index button right.
   No theme toggle, no border/shadow. */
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

        <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.18em] text-[#a8a8a8]">
          <a href="#about" className="hover:text-[#f5f5f5] transition-colors">
            About
          </a>
          <a href="#services" className="hover:text-[#f5f5f5] transition-colors">
            Services
          </a>
          <a href="#projects" className="hover:text-[#f5f5f5] transition-colors">
            Projects
          </a>
          <a href="#contact" className="hover:text-[#f5f5f5] transition-colors">
            Contact
          </a>
        </nav>

        <button
          onClick={onMenuToggle}
          className="inline-flex items-center gap-2 rounded-full border border-[#333333] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] hover:border-[#f5f5f5] transition-colors"
          aria-label="Open index menu"
        >
          <span>Index</span>
          <Menu className="w-3.5 h-3.5" />
        </button>
      </div>
    </header>
  );
}
