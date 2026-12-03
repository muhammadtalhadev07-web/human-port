"use client";

interface RepertoireDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const links = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Clients", href: "#clients" },
  { label: "Contact", href: "#contact" },
];

export default function RepertoireDrawer({
  isOpen,
  onClose,
}: RepertoireDrawerProps) {
  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#0e0e0e] overflow-y-auto flex flex-col p-6 sm:p-10 border-b border-[#262626] ${
        isOpen ? "drawer-open" : "drawer-closed"
      }`}
    >
      <div className="flex items-center justify-between border-b border-[#262626] pb-6">
        <span className="text-sm font-medium tracking-tight">Humaira Shaheen</span>
        <button
          onClick={onClose}
          className="px-4 py-2 rounded-full border border-[#333333] hover:border-[#f5f5f5] text-xs uppercase tracking-[0.14em] transition-colors"
        >
          Close ×
        </button>
      </div>

      <nav className="my-auto py-10 space-y-2">
        {links.map((link, i) => (
          <a
            key={link.label}
            href={link.href}
            onClick={onClose}
            className="flex items-baseline gap-4 py-3 border-b border-[#1a1a1a] text-3xl sm:text-5xl font-light tracking-tight hover:text-white text-[#f5f5f5] transition-colors"
          >
            <span className="text-xs tracking-[0.2em] text-[#a8a8a8]">
              0{i + 1}
            </span>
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
