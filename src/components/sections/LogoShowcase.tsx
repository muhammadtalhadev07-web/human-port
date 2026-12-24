"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import type { DesignItem } from "@/lib/design-items";
import { logoItems } from "@/lib/logo-items";
import { logoImages } from "@/lib/logo-showcase";

/* Logo & brand identity section — two sliders moving in opposite
   directions below the graphic design showcase. Hover pauses a row,
   click opens the full logo page. */
function LogoCard({ item }: { item: DesignItem }) {
  return (
    <Link
      href={`/logos/${item.id}`}
      className="group block w-[280px] shrink-0 sm:w-[340px]"
      aria-label={`Open ${item.title}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#262626] bg-[#111114]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logoImages[item.id]}
          alt={item.title}
          loading="lazy"
          draggable={false}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white opacity-0 backdrop-blur transition-all duration-300 group-hover:bg-[#5f48ed] group-hover:opacity-100">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </div>
      <h4 className="mt-3 px-1 text-base font-medium text-white transition-colors group-hover:text-[#8b7bff]">
        {item.title}
      </h4>
    </Link>
  );
}

function LogoRow({
  items,
  reverse = false,
  duration,
}: {
  items: DesignItem[];
  reverse?: boolean;
  duration: number;
}) {
  const loop = [...items, ...items];
  return (
    <div className="logo-marquee overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
      <div
        className="logo-marquee-track flex w-max gap-6 pr-6"
        style={{
          animation: `logo-marquee ${duration}s linear infinite${reverse ? " reverse" : ""}`,
        }}
      >
        {loop.map((item, i) => (
          <LogoCard key={`${item.id}-${i}`} item={item} />
        ))}
      </div>
    </div>
  );
}

export default function LogoShowcase() {
  const half = Math.ceil(logoItems.length / 2);
  const rowOne = logoItems.slice(0, half);
  const rowTwo = logoItems.slice(half);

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

      <div className="mt-12 space-y-8">
        <LogoRow items={rowOne} duration={55} />
        <LogoRow items={rowTwo} duration={60} reverse />
      </div>
    </div>
  );
}
