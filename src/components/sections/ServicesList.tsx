"use client";

import { useState } from "react";
import { services } from "@/lib/data";

/* Services — clickable numbered rows. Clicking a row sets it active
   (bright white); the others stay dimmed grey. */
export default function ServicesList() {
  const [active, setActive] = useState(0);

  return (
    <section id="services" className="py-24 sm:py-32 border-t border-[#262626]">
      <div className="editorial-container">
        <p className="eyebrow">What I Do</p>
        <h2 className="section-heading mt-4">Services</h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-[#a8a8a8]">
          Five clear services, from the first idea to the finished brand book.
          Tap a service to see what it covers.
        </p>

        <div className="mt-12 border-t border-[#262626]">
          {services.map((service, i) => {
            const isActive = i === active;
            return (
              <button
                key={service.number}
                onClick={() => setActive(i)}
                aria-pressed={isActive}
                className={`w-full grid grid-cols-12 gap-4 py-8 border-b border-[#262626] items-start text-left transition-colors duration-300 ${
                  isActive ? "text-[#f5f5f5]" : "text-[#5c5c5c] hover:text-[#a8a8a8]"
                }`}
              >
                <span
                  className={`col-span-2 sm:col-span-1 text-sm pt-1 ${
                    isActive ? "text-[#f2b36d]" : ""
                  }`}
                >
                  {service.number}
                </span>
                <h3
                  className={`col-span-10 sm:col-span-5 text-2xl sm:text-3xl font-light tracking-tight ${
                    isActive ? "text-[#ffd29a]" : ""
                  }`}
                >
                  {service.title}
                </h3>
                <p
                  className={`col-span-10 col-start-3 sm:col-span-6 sm:col-start-7 text-sm sm:text-base leading-relaxed transition-colors duration-300 ${
                    isActive ? "text-[#a8a8a8]" : "text-[#5c5c5c]"
                  }`}
                >
                  {service.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
