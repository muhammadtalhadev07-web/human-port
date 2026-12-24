"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Header from "@/components/layout/Header";
import RepertoireDrawer from "@/components/layout/RepertoireDrawer";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/ui/Reveal";
import { designGalleries, designImages } from "@/lib/design-showcase";
import type { DesignItem } from "@/lib/design-items";

interface Props {
  item: DesignItem;
  next: DesignItem;
  number: number;
  images?: Record<string, string>;
  galleries?: Record<string, string[]>;
  backLabel?: string;
  eyebrowLabel?: string;
  nextLabel?: string;
  nextHrefPrefix?: string;
}

/* Full design page — title, description and the complete image
   shown at its natural ratio, nothing cropped. */
export default function DesignCaseClient({
  item,
  next,
  number,
  images = designImages,
  galleries = designGalleries,
  backLabel = "All Designs",
  eyebrowLabel = "Design",
  nextLabel = "Next Design",
  nextHrefPrefix = "/designs",
}: Props) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#000001] text-[#f5f5f5]">
      <RepertoireDrawer isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      <Header onMenuToggle={() => setMenuOpen((prev) => !prev)} />

      <main>
        <section className="pb-12 pt-24 sm:pb-16 sm:pt-32">
          <div className="editorial-container">
            <Reveal>
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#a8a8a8] transition-colors hover:text-[#f5f5f5]"
              >
                <ArrowLeft className="h-4 w-4" />
                {backLabel}
              </Link>
              <p className="eyebrow mt-8">
                {eyebrowLabel} // {String(number).padStart(2, "0")} — {item.category}
              </p>
              <h1 className="hero-display mt-5 max-w-4xl">{item.title}</h1>
              <p className="mt-6 max-w-2xl text-lg font-light leading-relaxed text-[#c9c9c9]">
                {item.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {item.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-[#333333] px-4 py-1.5 text-xs uppercase tracking-[0.14em] text-[#f5f5f5] transition-colors hover:border-[#5f48ed]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section className="pb-16 sm:pb-24">
          <div className="editorial-container">
            <div className="space-y-8">
              {(galleries[item.id] ?? [item.id]).map((imageId, i) => (
                <Reveal key={imageId}>
                  <div className="overflow-hidden rounded-2xl border border-[#262626] bg-[#0a0a0c]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={images[imageId]}
                      alt={`${item.title} — visual ${i + 1}`}
                      loading={i === 0 ? "eager" : "lazy"}
                      className="h-auto w-full object-contain"
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-[#262626]">
          <div className="editorial-container py-14 sm:py-20">
            <p className="eyebrow">{nextLabel}</p>
            <Link
              href={`${nextHrefPrefix}/${next.id}`}
              className="group mt-4 flex flex-wrap items-center justify-between gap-6"
            >
              <span className="text-3xl font-medium tracking-tight text-white transition-colors group-hover:text-[#8b7bff] sm:text-5xl">
                {next.title}
              </span>
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#444444] transition-colors group-hover:border-[#5f48ed] group-hover:bg-[#5f48ed]">
                <ArrowRight className="h-5 w-5" />
              </span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
