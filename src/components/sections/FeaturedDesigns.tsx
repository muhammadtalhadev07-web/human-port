"use client";

import { useEffect, useMemo, useState } from "react";
import { X, Expand } from "lucide-react";
import { designImages } from "@/lib/design-showcase";

type Category = "All" | "Website Design" | "Ads & Campaigns" | "Brand & Social";

interface DesignItem {
  id: string;
  title: string;
  category: Exclude<Category, "All">;
  tag: string;
  description: string;
}

const items: DesignItem[] = [
  { id: "crisp", title: "Design Components — UI System", category: "Website Design", tag: "UI Design", description: "A clean UI component system — search, calendar, graphs and cards organised in one light, grid-based design, ready to reuse in the next project." },
  { id: "investing", title: "Investing — Ad Campaign Design", category: "Ads & Campaigns", tag: "Ad Design", description: "A bold ad campaign for a market-news app — dark creative, orange highlights and clear calls to action across every screen size." },
  { id: "memeup", title: "MemeUP — Landing Page Design", category: "Website Design", tag: "Web Design", description: "A playful landing page for a meme-coin presale — big typography, a cartoon mascot and a live countdown in one bright yellow system." },
  { id: "blizzard", title: "Gaming Website — Hero Design", category: "Website Design", tag: "Web Design", description: "A dramatic gaming website hero — huge display type, game artwork and banners for each title in one dark, cinematic design." },
  { id: "record-data", title: "Record Recharge — Website Design", category: "Website Design", tag: "Web Design", description: "A dark, orange-accented website for a customer-data platform — stats, product screens and a strong hero in one system." },
  { id: "record-vehicle", title: "Vehicle Campaign — Poster Design", category: "Ads & Campaigns", tag: "Campaign", description: "A vehicle-data campaign — lifestyle photography, big headlines and callouts across city, beach and home posters." },
  { id: "sasha", title: "Sasha Indigo — Sports Social Design", category: "Brand & Social", tag: "Social Media", description: "A sports social-media design — player profile, next match, latest scores and win statistics in one clean bento layout." },
  { id: "serein", title: "Serein — Product Website Design", category: "Website Design", tag: "Web Design", description: "A calm product website for a nature-sounds device — full-screen photography, soft type and a floating product card." },
  { id: "serenity", title: "Serenity Yoga — Website Design", category: "Website Design", tag: "Web Design", description: "A soft yoga-studio website — classes, instructors, workshops and testimonials in a light lavender system." },
  { id: "sneaker", title: "Sneaker Sale — Social Campaign", category: "Brand & Social", tag: "Social Media", description: "A sneaker sale campaign — bold product shots, discount badges and coupon codes across social-media formats." },
];

const tabs: Category[] = ["All", "Website Design", "Ads & Campaigns", "Brand & Social"];

/* Graphic Design Showcase — tabbed gallery of design work.
   Click a card to view the full design in a lightbox. */
export default function FeaturedDesigns() {
  const [tab, setTab] = useState<Category>("All");
  const [open, setOpen] = useState<DesignItem | null>(null);

  const shown = useMemo(
    () => (tab === "All" ? items : items.filter((i) => i.category === tab)),
    [tab],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="mt-24 sm:mt-32">
      <p className="eyebrow">Graphic Design</p>
      <h2 className="section-heading mt-4">Featured Design Showcase</h2>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-[#a8a8a8]">
        Website designs, ad campaigns and social media graphics — pick a tab
        to explore, and click any design to view it full size.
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

      <div key={tab} className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((item) => (
          <button
            key={item.id}
            onClick={() => setOpen(item)}
            className="group overflow-hidden rounded-2xl border border-[#262626] bg-[#0a0a0c] text-left transition-colors hover:border-[#5f48ed]/60"
            aria-label={`View ${item.title} full size`}
          >
            <span className="relative block overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={designImages[item.id]}
                alt={item.title}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white opacity-0 transition-opacity group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </span>
            </span>
            <span className="block px-5 py-4">
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#5f48ed]">
                {item.tag}
              </span>
              <span className="mt-1 block text-base font-medium leading-snug text-[#f5f5f5]">
                {item.title}
              </span>
              <span className="mt-2 block text-sm leading-relaxed text-[#a8a8a8]">
                {item.description}
              </span>
            </span>
          </button>
        ))}
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-4 sm:p-10"
          onClick={() => setOpen(null)}
          role="dialog"
          aria-modal="true"
          aria-label={open.title}
        >
          <button
            onClick={() => setOpen(null)}
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#444444] bg-black/60 text-white transition-colors hover:border-[#5f48ed]"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
          <figure className="max-h-full" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={designImages[open.id]}
              alt={open.title}
              className="max-h-[72vh] w-auto rounded-xl object-contain"
            />
            <figcaption className="mx-auto mt-4 max-w-2xl text-center">
              <span className="block text-base font-medium text-white">{open.title}</span>
              <span className="mt-1 block text-sm leading-relaxed text-[#c9c9c9]">
                {open.description}
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
