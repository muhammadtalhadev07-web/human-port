import { services } from "@/lib/data";

/* Services — numbered full-width rows separated by thin rules. */
export default function ServicesList() {
  return (
    <section id="services" className="py-24 sm:py-32 border-t border-[#262626]">
      <div className="editorial-container">
        <p className="eyebrow">What I Do</p>
        <h2 className="section-heading mt-4">Services</h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-[#a8a8a8]">
          Five clear services, from the first idea to the finished brand book.
        </p>

        <div className="mt-12 border-t border-[#262626]">
          {services.map((service) => (
            <div
              key={service.number}
              className="grid grid-cols-12 gap-4 py-8 border-b border-[#262626] items-start"
            >
              <span className="col-span-2 sm:col-span-1 text-sm text-[#a8a8a8] pt-1">
                {service.number}
              </span>
              <h3 className="col-span-10 sm:col-span-5 text-2xl sm:text-3xl font-light tracking-tight">
                {service.title}
              </h3>
              <p className="col-span-10 col-start-3 sm:col-span-6 sm:col-start-7 text-sm sm:text-base leading-relaxed text-[#a8a8a8]">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
