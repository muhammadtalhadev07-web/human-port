"use client";

interface MarqueeProps {
  items: string[];
}

/* Simple scrolling strip — small white/grey text, thin top/bottom rules. */
export default function Marquee({ items }: MarqueeProps) {
  const row = [...items, ...items];
  const line = (
    <span className="flex items-center gap-8 shrink-0 pr-8">
      {row.map((item, i) => (
        <span key={i} className="flex items-center gap-8 whitespace-nowrap">
          <span className="text-sm font-light tracking-wide text-[#f5f5f5]">
            {item}
          </span>
          <span className="text-[#a8a8a8] text-xs">•</span>
        </span>
      ))}
    </span>
  );

  return (
    <div className="border-y border-[#262626] py-4 overflow-hidden">
      <div className="animate-ticker">
        {line}
        {line}
      </div>
    </div>
  );
}
