"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { logoItems } from "@/lib/logo-items";
import { logoImages } from "@/lib/logo-showcase";

/* Logo & brand identity section — grid of logo projects below the
   graphic design showcase. Click opens the full logo page. */
export default function LogoShowcase() {
  return (
    <div className="mt-28">
      <Reveal>
        <p className="eyebrow">Logo Design</p>
        <h3 className="mt-4 text-4xl font-medium tracking-tight text-white sm:text-5xl">
          Logo &amp; Brand Identity
        </h3>
        <p className="mt-4 max-w-2xl text-base font-light leading-relaxed text-[#a8a8a8]">
          Logos and complete brand identities — marks, wordmarks, colour
          systems and mockups, from fashion labels to tech startups. Click
          any logo to see the full identity.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {logoItems.map((item, i) => (
          <Reveal key={item.id} delay={(i % 3) * 80}>
            <Link href={`/logos/${item.id}`} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#262626] bg-[#111114]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={logoImages[item.id]}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white opacity-0 backdrop-blur transition-all duration-300 group-hover:bg-[#5f48ed] group-hover:opacity-100">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4 px-1">
                <h4 className="text-lg font-medium text-white transition-colors group-hover:text-[#8b7bff]">
                  {item.title}
                </h4>
                <span className="shrink-0 text-xs uppercase tracking-[0.14em] text-[#a8a8a8]">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
