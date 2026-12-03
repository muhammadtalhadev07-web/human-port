import ImageSlot from "@/components/ui/ImageSlot";

/* About — portrait left (~1/3), large H2 + copy right, rotating badge.
   PORTRAIT SLOT: /images/portrait.png (already exists in /public/images/). */
export default function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-4 relative">
          <div className="rounded-2xl overflow-hidden border border-[#262626]">
            {/* PORTRAIT SLOT: replace /images/portrait.png with Humaira's
                real photo when available; same filename, same crop. */}
            <ImageSlot
              src="/images/portrait.png"
              file="portrait.png"
              alt="Humaira Shaheen, Figma & Graphic Designer"
              fill
              className="aspect-[3/4] w-full"
              imgClassName="object-cover object-top"
            />
          </div>
          {/* Rotating circular text badge */}
          <div className="absolute -bottom-8 -right-4 sm:-right-8 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#0e0e0e] border border-[#333333] flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="spin-seal absolute inset-0 w-full h-full p-1.5">
              <defs>
                <path id="badge-circle" d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0" />
              </defs>
              <text className="fill-[#a8a8a8]" style={{ fontSize: "9.5px", letterSpacing: "2.5px" }}>
                <textPath href="#badge-circle">FIGMA • BRANDING • LOGO •</textPath>
              </text>
            </svg>
            <span className="text-lg">✦</span>
          </div>
        </div>

        <div className="lg:col-span-8">
          <p className="eyebrow">About Me</p>
          <h2 className="section-heading mt-4 max-w-2xl">
            I&apos;m Humaira, a Figma &amp; graphic designer who turns small
            ideas into clear, complete brands.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#a8a8a8]">
            I work in Figma from the first sketch to the final file — logos,
            colour and type systems, packaging, print and social media kits.
            My goal is simple: a brand that looks good everywhere, and files
            that are organised enough for anyone to use.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#a8a8a8]">
            No clutter, no jargon. Just careful typography, honest colours
            and layouts that let the work speak.
          </p>
          <p className="mt-8 text-lg font-light text-[#f5f5f5]">
            Let&apos;s create something unforgettable.
          </p>
        </div>
      </div>
    </section>
  );
}
