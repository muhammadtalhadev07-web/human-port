"use client";

import { X } from "lucide-react";
import { usePathname } from "next/navigation";

interface RepertoireDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

/* Full-screen mobile overlay menu.
   HS logo top left, X top right, large centred links in order:
   Resume, Projects, About, Services, Contact — staggered rise-in.
   The current page's link is white; the others are grey. */
const links = [
  { label: "Resume", href: "/resume" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export default function RepertoireDrawer({
  isOpen,
  onClose,
}: RepertoireDrawerProps) {
  const pathname = usePathname();

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#0e0e0e] overflow-y-auto flex flex-col p-6 sm:p-10 ${
        isOpen ? "drawer-open menu-open" : "drawer-closed"
      }`}
      aria-hidden={!isOpen}
    >
      <div className="flex items-center justify-between">
        <a href="/" onClick={onClose} className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-full border border-[#333333] flex items-center justify-center text-sm font-medium tracking-tight">
            HS
          </span>
          <span className="text-sm font-medium tracking-tight">
            Humaira Shaheen
          </span>
        </a>
        <button
          onClick={onClose}
          className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#333333] hover:border-[#f5f5f5] transition-colors"
          aria-label="Close menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="my-auto py-10 flex flex-col items-center text-center">
        {links.map((link, i) => (
          <a
            key={link.label}
            href={link.href}
            onClick={onClose}
            className={`menu-link py-3 text-4xl sm:text-5xl font-light tracking-tight transition-colors ${
              pathname === link.href
                ? "text-[#f5f5f5]"
                : "text-[#5c5c5c] hover:text-[#a8a8a8]"
            }`}
            style={{ transitionDelay: `${120 + i * 70}ms` }}
          >
            {link.label}
          </a>
        ))}
      </nav>

      <div className="flex flex-wrap items-center justify-between gap-4 text-xs uppercase tracking-[0.18em] text-[#a8a8a8] border-t border-[#262626] pt-4">
        <span>Figma • Graphic • Branding</span>
        <a href="mailto:hello@humairashaheen.design" className="hover:text-[#f5f5f5]">
          hello@humairashaheen.design
        </a>
      </div>
    </div>
  );
}
