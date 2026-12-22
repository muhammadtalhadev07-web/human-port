"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { designImages } from "@/lib/design-showcase";
import { designItems, type DesignCategory } from "@/lib/design-items";

type Tab = "All" | DesignCategory;
const tabs: Tab[] = ["All", "Website Design", "Ads & Campaigns", "Brand & Social"];

/* Graphic Design Showcase — big sticky preview on the left, design
   index list on the right. Hovering/tapping a title swaps the preview;
   clicking opens the design's own page at /designs/<slug>. */
export default function FeaturedDesigns() {
  const [tab, setTab] = useState<Tab>("All");
  const shown = useMemo(
    () => (tab === "All" ? designItems : designItems.filter((i) => i.category === tab)),
    [tab],
  );
  const [activeId, setActiveId] = useState(designItems[0].id);
  const active = shown.find((i) => i.id === activeId) ?? shown[0];

  return (
    <div className="mt-24 sm:mt-32">
      <p className="eyebrow">Graphic Design</p>
      <h2 className="section-heading mt-4">Featured Design Showcase</h2>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-[#a8a8a8]">
        Website designs, ad campaigns and social media graphics — move over a
        title to preview it, and open any design to see it full size.
      </p>

      <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Design categories">
        {tabs.map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={
              tab === t
                ? "rounded-full bg-[#5f48ed] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors"
                : "rounded-full border border-[#333333] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#c9c9c9] transition-colors hover:border-[#5f48ed] hover:text-white"
            }
          >
            {t}
          </button>
        ))}
      </div>

      <div key={tab} className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Big preview */}
        <div className="lg:col-span-7">
          <div className="lg:sticky lg:top-28">
            <Link
              href={`/designs/${active.id}`}
              className="group relative block overflow-hidden rounded-3xl border border-[#262626] transition-colors hover:border-[#5f48ed]/60"
              aria-label={`Open ${active.title}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={active.id}
                src={designImages[active.id]}
                alt={active.title}
                className="aspect-[4/3] w-full object-cover"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-6 pt-20 sm:p-8 sm:pt-24">
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#b7adff]">
                  {active.category} · {active.tag}
                </span>
                <span className="mt-2 flex items-end justify-between gap-4">
                  <span className="text-2xl font-medium leading-tight text-white sm:text-3xl">
                    {active.title}
                  </span>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#5f48ed] text-white transition-transform group-hover:scale-110">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </span>
                <span className="mt-3 block max-w-lg text-sm leading-relaxed text-[#d8d8d8]">
                  {active.description}
                </span>
              </span>
            </Link>
          </div>
        </div>

        {/* Index list */}
        <div className="lg:col-span-5">
          {shown.map((item, index) => {
            const isActive = item.id === active.id;
            return (
              <Link
                key={item.id}
                href={`/designs/${item.id}`}
                onMouseEnter={() => setActiveId(item.id)}
                onFocus={() => setActiveId(item.id)}
                className={`group flex items-baseline gap-5 border-t border-[#262626] py-5 transition-colors last:border-b ${
                  isActive ? "" : "opacity-55 hover:opacity-100"
                }`}
              >
                <span
                  className={`text-sm font-semibold ${
                    isActive ? "text-[#5f48ed]" : "text-[#777777]"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex-1">
                  <span
                    className={`block text-xl font-medium leading-snug tracking-tight transition-colors sm:text-2xl ${
                      isActive ? "text-white" : "text-[#c9c9c9]"
                    }`}
                  >
                    {item.title}
                  </span>
                  <span className="mt-1 block text-[11px] uppercase tracking-[0.16em] text-[#8f8f8f]">
                    {item.category}
                  </span>
                </span>
                <ArrowUpRight
                  className={`h-5 w-5 shrink-0 self-center transition-all ${
                    isActive ? "text-[#5f48ed]" : "text-[#555555]"
                  }`}
                />
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
