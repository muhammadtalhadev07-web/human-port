"use client";

interface MarqueeProps {
  items: string[];
  /** small: thin strip • skills: two large rows, opposite directions • cta: one large strip */
  variant?: "small" | "skills" | "cta";
}

/* Scrolling strips. Skills variant: two offset rows of large white text
   scrolling in opposite directions, separated by a star glyph. */
export default function Marquee({ items, variant = "small" }: MarqueeProps) {
  if (variant === "skills") {
    const row = (reverse: boolean) => {
      const line = (key: string) => (
        <span key={key} className="flex items-center shrink-0">
          {items.map((item) => (
            <span key={`${key}-${item}`} className="flex items-center whitespace-nowrap">
              <span className="px-6 text-4xl sm:text-6xl font-light tracking-tight text-[#f5f5f5]">
                {item}
              </span>
              <span className="text-[#2dd4bf] text-2xl sm:text-3xl">✦</span>
            </span>
          ))}
        </span>
      );
      return (
        <div className="overflow-hidden py-3">
          <div className={reverse ? "animate-ticker-reverse" : "animate-ticker-slow"}>
            {line("a")}
            {line("b")}
          </div>
        </div>
      );
    };
    return (
      <div className="border-y border-[#262626] py-4 overflow-hidden">
        {row(false)}
        {row(true)}
      </div>
    );
  }

  if (variant === "cta") {
    const line = (key: string) => (
      <span key={key} className="flex items-center shrink-0">
        {items.map((item) => (
          <span key={`${key}-${item}`} className="flex items-center whitespace-nowrap">
            <span className="px-6 text-4xl sm:text-6xl font-light tracking-tight text-[#f5f5f5]">
              {item}
            </span>
            <span className="text-[#2dd4bf] text-2xl sm:text-3xl">✦</span>
          </span>
        ))}
      </span>
    );
    return (
      <div className="border-y border-[#262626] py-6 overflow-hidden">
        <div className="animate-ticker-slow">
          {line("a")}
          {line("b")}
        </div>
      </div>
    );
  }

  const row = [...items, ...items];
  const line = (
    <span className="flex items-center gap-8 shrink-0 pr-8">
      {row.map((item, i) => (
        <span key={i} className="flex items-center gap-8 whitespace-nowrap">
          <span className="text-sm font-light tracking-wide text-[#f5f5f5]">
            {item}
          </span>
          <span className="text-[#2dd4bf] text-xs">✦</span>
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
