/* Connect banner — wide dark card, large H2, pill outline button. */
export default function ConnectBanner() {
  return (
    <section className="py-24 sm:py-28 border-t border-[#262626]">
      <div className="editorial-container">
        <div className="flat-card px-8 py-14 sm:px-14 sm:py-20 text-center">
          <p className="eyebrow">Start a Project</p>
          <h2 className="section-heading mt-4 max-w-2xl mx-auto">
            Have a project in mind?
          </h2>
          <p className="mt-3 text-lg font-light text-[#f5f5f5]">
            Let&apos;s connect.
          </p>
          <p className="mt-4 max-w-lg mx-auto text-base leading-relaxed text-[#a8a8a8]">
            Send a short message about what you need — I&apos;ll reply with
            the next steps and a clear plan.
          </p>
          <a href="#contact" className="btn-outline mt-8">
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
}
