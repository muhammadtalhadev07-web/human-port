import { testimonials } from "@/lib/data";

/* Testimonials — infinite auto-scrolling carousel of dark bordered
   cards. Quotes are fictional, from the fictional placeholder brands. */
export default function Testimonials() {
  const cards = (key: string) => (
    <div key={key} className="flex shrink-0">
      {testimonials.map((t) => (
        <figure
          key={`${key}-${t.name}`}
          className="flat-card w-[320px] sm:w-[380px] mx-2 p-8 text-center flex flex-col justify-between"
        >
          <blockquote className="text-base leading-relaxed text-[#f5f5f5] font-light">
            &ldquo;{t.quote}&rdquo;
          </blockquote>
          <figcaption className="mt-6">
            <span className="block text-sm font-medium">{t.name}</span>
            <span className="block mt-1 text-xs uppercase tracking-[0.18em] text-[#a8a8a8]">
              {t.company}
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  );

  return (
    <section className="py-24 sm:py-32 border-t border-[#262626] overflow-hidden">
      <div className="editorial-container">
        <p className="eyebrow">Testimonials</p>
        <h2 className="section-heading mt-4">Words from My Valued Clients</h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-[#a8a8a8]">
          Fictional placeholder quotes from the fictional brands above —
          replace with real client words when available.
        </p>
      </div>
      <div className="mt-12 overflow-hidden">
        <div className="animate-ticker-slow">
          {cards("a")}
          {cards("b")}
        </div>
      </div>
    </section>
  );
}
