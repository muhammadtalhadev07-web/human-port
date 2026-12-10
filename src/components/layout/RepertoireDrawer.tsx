"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { usePathname } from "next/navigation";
import LogoMark from "@/components/ui/LogoMark";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
} from "@/lib/contact";

interface RepertoireDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

/* Full-screen mobile overlay menu.
   HS logo top left, X top right, large centred links in order:
   Resume, Projects, About, Services, Contact — staggered rise-in.
   Portfolio links scroll to their one-page homepage sections. */
const links: { label: string; href: string; download?: boolean }[] = [
  { label: "Resume", href: "/resume.pdf", download: true },
  { label: "Projects", href: "/#projects" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Contact", href: "/#contact" },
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
        <Link href="/#top" onClick={onClose} className="flex items-center gap-3">
          <LogoMark className="h-11 w-auto" />
          <span className="text-sm font-medium tracking-tight">
            Humaira Shaheen
          </span>
        </Link>
        <button
          onClick={onClose}
          className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#333333] transition-colors hover:border-[#bdf532] hover:text-[#bdf532]"
          aria-label="Close menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="my-auto py-10 flex flex-col items-center text-center">
        {links.map((link, i) => (
          <Link
            key={link.label}
            href={link.href}
            download={link.download ? "Humaira_Shaheen_Resume.pdf" : undefined}
            onClick={onClose}
            className={`menu-link py-3 text-4xl sm:text-5xl font-light tracking-tight transition-colors ${
              pathname === link.href ||
              (link.label === "Projects" && pathname.startsWith("/projects/"))
                ? "text-[#bdf532]"
                : "text-[#5c5c5c] hover:text-[#bdf532]"
            }`}
            style={{ transitionDelay: `${120 + i * 70}ms` }}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="flex flex-wrap items-center justify-between gap-4 text-xs uppercase tracking-[0.18em] text-[#a8a8a8] border-t border-[#262626] pt-4">
        <span>Figma • Graphic • Branding</span>
        <span className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-[#f5f5f5] normal-case tracking-normal">
            {CONTACT_EMAIL}
          </a>
          <a href={CONTACT_PHONE_TEL} className="hover:text-[#f5f5f5] normal-case tracking-normal">
            {CONTACT_PHONE_DISPLAY}
          </a>
        </span>
      </div>
    </div>
  );
}
