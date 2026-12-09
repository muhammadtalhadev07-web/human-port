"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import LogoMark from "@/components/ui/LogoMark";

interface HeaderProps {
  onMenuToggle: () => void;
}

/* One-page navigation: the main portfolio lives on the homepage, so
   Projects / About / Services / Contact scroll to their sections.
   From a case-study page the same links return home and land on the
   matching section. Resume downloads Humaira's PDF directly. */
const links = [
  { label: "Projects", href: "/#projects", id: "projects" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Services", href: "/#services", id: "services" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

export default function Header({ onMenuToggle }: HeaderProps) {
  const pathname = usePathname();
  const [observedSection, setObservedSection] = useState<string | null>(null);
  const activeSection =
    pathname === "/"
      ? observedSection
      : pathname.startsWith("/projects/")
        ? "projects"
        : null;

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setObservedSection(visible.target.id);
      },
      { rootMargin: "-28% 0px -58% 0px", threshold: [0, 0.15, 0.35] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.04] bg-[#0e0e0e]/90 backdrop-blur-md py-2">
      <div className="editorial-container flex items-center justify-between">
        <Link href="/#top" className="flex items-center" aria-label="Humaira Shaheen — home">
          {/* Complete logo (monogram + name + tagline). */}
          <LogoMark className="h-[72px] w-auto" />
        </Link>

        <nav className="hidden lg:flex items-center gap-8 text-xs uppercase tracking-[0.18em]" aria-label="Portfolio sections">
          {links.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "true" : undefined}
                className={`relative py-2 transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-[#bdf532] after:transition-transform after:duration-300 ${
                  isActive
                    ? "text-[#bdf532] after:scale-x-100"
                    : "text-[#a8a8a8] after:scale-x-0 hover:text-[#f5f5f5] hover:after:scale-x-100"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href="/resume.pdf"
            download="Humaira_Shaheen_Resume.pdf"
            className="inline-flex items-center rounded-full bg-[#bdf532] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0e0e0e] transition-colors hover:bg-[#d4ff70]"
          >
            Resume
          </a>
        </div>

        <button
          onClick={onMenuToggle}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#333333] transition-colors hover:border-[#bdf532] hover:text-[#bdf532]"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}
