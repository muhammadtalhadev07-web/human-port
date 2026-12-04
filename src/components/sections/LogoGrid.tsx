import { logoBrands } from "@/lib/data";

/* Client / logo grid — 11 monochrome TEXT wordmarks: five real clients
   plus six fictional brands. No image files needed; no other
   real client logos are used. */
export default function LogoGrid() {
  return (
    <section id="clients" className="py-24 sm:py-28 border-t border-[#262626]">
      <div className="editorial-container">
        <p className="eyebrow">Selected Clients</p>
        <h2 className="section-heading mt-4">Brands I&apos;ve Designed For</h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-[#a8a8a8]">
          Five real clients and six fictional placeholder brands, showing the
          range of identities — AI platform, dental, plant app, music, code
          plugin, skincare, apps, botanical, jewellery, café and studio.
        </p>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-4">
          {logoBrands.map((brand) => (
            <div
              key={brand.name}
              className="flat-card aspect-[3/2] flex flex-col items-center justify-center gap-1.5"
            >
              <span className="text-xl sm:text-2xl font-medium tracking-[0.18em]">
                {brand.name}
              </span>
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#a8a8a8]">
                {brand.note}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
