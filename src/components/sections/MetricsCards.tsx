import CountUp from "@/components/ui/CountUp";
import { metrics } from "@/lib/data";

/* Metrics — 3 equal dark cards. Values are fictional placeholders.
   Each value counts up from 0 to its target when scrolled into view. */
export default function MetricsCards() {
  return (
    <section className="py-24 sm:py-28 border-t border-[#262626]">
      <div className="editorial-container">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {metrics.map((metric) => {
            // "5+" → target 5, suffix "+"; wording untouched.
            const target = parseInt(metric.value, 10);
            const suffix = metric.value.replace(/^\d+/, "");
            return (
              <div key={metric.label} className="flat-card p-8">
                <span className="accent-gradient-text block text-5xl sm:text-6xl font-light tracking-tight">
                  <CountUp value={target} suffix={suffix} />
                </span>
                <span className="block mt-4 text-base font-medium">
                  {metric.label}
                </span>
                <p className="mt-2 text-sm leading-relaxed text-[#a8a8a8]">
                  {metric.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
