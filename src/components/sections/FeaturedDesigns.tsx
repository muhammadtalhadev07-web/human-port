"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { designImages } from "@/lib/design-showcase";
import { designItems, type DesignCategory } from "@/lib/design-items";

type Tab = "All" | DesignCategory;
const tabs: Tab[] = ["All", "Website Design", "Ads & Campaigns", "Brand & Social"];

/* Graphic Design Showcase — stacked deck, like a pile of design sheets.
   The front sheet slides away to the back of the pile and the next
   design comes to the front, with the sheets behind peeking out.
   Clicking the front sheet opens its page at /designs/<slug>. */
export default function FeaturedDesigns() {
  const [tab, setTab] = useState<Tab>("All");
  const shown = useMemo(
    () => (tab === "All" ? designItems : designItems.filter((i) => i.category === tab)),
    [tab],
  );
  const [order, setOrder] = useState<string[]>(designItems.map((i) => i.id));
  const [paused, setPaused] = useState(false);
  const [leavingId, setLeavingId] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const deck = useMemo(() => {
    const ids = order.filter((id) => shown.some((i) => i.id === id));
    const missing = shown.filter((i) => !ids.includes(i.id)).map((i) => i.id);
    return [...ids, ...missing]
      .map((id) => shown.find((i) => i.id === id)!)
      .filter(Boolean);
  }, [order, shown]);

  const front = deck[0];

  const next = () => {
    if (leavingId) return;
    setLeavingId(front.id);
    window.setTimeout(() => {
      setOrder((prev) => {
        const ids = prev.filter((id) => shown.some((i) => i.id === id));
        const rest = prev.filter((id) => !shown.some((i) => i.id === id));
        return [...ids.slice(1), ids[0], ...rest];
      });
      setLeavingId(null);
    }, 380);
  };

  useEffect(() => {
    if (paused || deck.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer.current = setInterval(next, 1500);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused, tab, deck.length]);

  const sheetStyle = (pos: number, id: string): React.CSSProperties => {
    if (id === leavingId)
      return {
        transform: "translate(-90px, 36px) rotate(-9deg) scale(0.94)",
        zIndex: 50,
        opacity: 0.25,
      };
    if (pos === 0)
      return { transform: "translate(0, 0) rotate(-2deg) scale(1)", zIndex: 40, opacity: 1 };
    if (pos === 1)
      return { transform: "translate(34px, -10px) rotate(2.5deg) scale(0.97)", zIndex: 30, opacity: 1 };
    if (pos === 2)
      return { transform: "translate(66px, -18px) rotate(5deg) scale(0.94)", zIndex: 20, opacity: 0.9 };
    if (pos === 3)
      return { transform: "translate(94px, -24px) rotate(7deg) scale(0.91)", zIndex: 10, opacity: 0.7 };
    return { transform: "translate(94px, -24px) rotate(7deg) scale(0.91)", zIndex: 0, opacity: 0 };
  };

  return (
    <div className="mt-24 sm:mt-32">
      <p className="eyebrow">Graphic Design</p>
      <h2 className="section-heading mt-4">Featured Design Showcase</h2>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-[#a8a8a8]">
        Website designs, ad campaigns and social media graphics — the sheets
        keep turning on their own. Open any design to see it full size.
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

      <div
        className="mt-16 grid items-center gap-16 lg:grid-cols-12 lg:gap-20"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* The deck */}
        <div className="relative mx-auto w-full max-w-[540px] pr-16 sm:pr-24 lg:col-span-6">
          <div className="relative aspect-[4/3]">
            {deck.map((item, pos) => (
              <div
                key={item.id}
                style={sheetStyle(pos, item.id)}
                className="absolute inset-0 overflow-hidden rounded-3xl border border-[#333333] bg-[#111114] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                aria-hidden={pos !== 0}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={designImages[item.id]}
                  alt={pos === 0 ? item.title : ""}
                  loading={pos < 4 ? "eager" : "lazy"}
                  className="h-full w-full object-cover"
                />
                {pos > 0 && <span className="absolute inset-0 bg-black/35" />}
              </div>
            ))}
          </div>
        </div>

        {/* Front design info + controls */}
        <div className="relative z-10 lg:col-span-6">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#b7adff]">
            {front.category} · {front.tag}
          </p>
          <h3
            key={front.id}
            className="mt-4 text-3xl font-medium leading-tight tracking-tight text-white sm:text-4xl"
          >
            {front.title}
          </h3>
          <p className="mt-4 max-w-md text-base leading-relaxed text-[#a8a8a8]">
            {front.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={`/designs/${front.id}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#5f48ed] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#8b7bff]"
            >
              View Full Design
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 flex items-center gap-2">
            {shown.map((item) => (
              <button
                key={item.id}
                aria-label={`Show ${item.title}`}
                onClick={() =>
                  setOrder((old) => {
                    const ids = old.filter((id) => shown.some((i) => i.id === id));
                    const rest = old.filter((id) => !shown.some((i) => i.id === id));
                    const at = ids.indexOf(item.id);
                    return [...ids.slice(at), ...ids.slice(0, at), ...rest];
                  })
                }
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  item.id === front.id ? "w-10 bg-[#5f48ed]" : "w-4 bg-[#3a3a3a] hover:bg-[#666666]"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
