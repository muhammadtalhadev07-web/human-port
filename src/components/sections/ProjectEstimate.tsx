import { estimateSteps } from "@/lib/data";
import Reveal from "@/components/ui/Reveal";

/* Project Estimate — 6 numbered dark cards, one serif accent word
   in the heading (rest light sans). */
export default function ProjectEstimate() {
  return (
    <section className="py-24 sm:py-32 border-t border-[#262626]">
      <div className="editorial-container">
        <Reveal>
          <p className="eyebrow">Project Estimate</p>
          <h2 className="section-heading mt-4 max-w-3xl">
            From first chat to <span className="font-serif-accent">launch</span>,
            step by step.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#a8a8a8]">
            Every project follows the same clear path — so you always know
            what happens next, and what it will cost.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {estimateSteps.map((step, i) => (
            <Reveal key={step.number} delay={(i % 3) * 80}>
              <div className="flat-card p-8 h-full">
                <span className="block text-sm text-[#a8a8a8]">{step.number}</span>
                <h3 className="mt-4 text-xl font-medium tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#a8a8a8]">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
