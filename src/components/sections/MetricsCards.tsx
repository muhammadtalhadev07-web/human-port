import { metrics } from "@/lib/data";

/* Metrics — 3 equal dark cards. Values are fictional placeholders. */
export default function MetricsCards() {
  return (
    <section className="py-24 sm:py-28 border-t border-[#262626]">
      <div className="editorial-container">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {metrics.map((metric) => (
            <div key={metric.label} className="flat-card p-8">
              <span className="block text-5xl sm:text-6xl font-light tracking-tight">
                {metric.value}
              </span>
              <span className="block mt-4 text-base font-medium">
                {metric.label}
              </span>
              <p className="mt-2 text-sm leading-relaxed text-[#a8a8a8]">
                {metric.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
