import { PORTRAIT_CUTOUT_SRC } from "@/lib/portrait";
import Reveal from "@/components/ui/Reveal";

/* About — portrait left (~1/3), resume-backed profile right.
   Experience, tools, education and languages match Humaira's
   supplied resume PDF (2026-12-10). */
const tools = ["Figma", "Adobe Illustrator", "Adobe Photoshop", "Photopea"];

const skills = [
  "User research",
  "Interaction design",
  "User flows",
  "Wireframing",
  "Prototyping",
  "Responsive web design",
  "Mobile app design",
  "Accessibility",
  "Typography",
  "Branding",
  "Social media design",
  "Video editing",
];

export default function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden border-t border-[#262626] py-20 sm:py-24">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-24 h-96 w-96 rounded-full bg-[#5f48ed]/10 blur-3xl" />
      <div className="editorial-container relative grid grid-cols-1 md:grid-cols-12 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <Reveal className="md:col-span-5 lg:col-span-4 relative">
          <div className="rounded-[2rem] overflow-hidden border border-[#5f48ed]/30 bg-[radial-gradient(circle_at_50%_15%,rgba(95,72,237,0.32),rgba(95,72,237,0.12)_45%,rgba(23,23,23,0.96)_76%)]">
            {/* Cutout portrait (studio backdrop removed) on black. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={PORTRAIT_CUTOUT_SRC}
              alt="Humaira Shaheen, UI/UX Designer"
              className="aspect-[3/4] w-full object-cover object-top"
            />
          </div>
          {/* Rotating circular text badge */}
          <div className="absolute -bottom-8 -right-4 sm:-right-8 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#000001] border border-[#5f48ed]/45 flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="spin-seal absolute inset-0 w-full h-full p-1.5">
              <defs>
                <path id="badge-circle" d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0" />
              </defs>
              <text className="fill-[#a8a8a8]" style={{ fontSize: "9.5px", letterSpacing: "2.5px" }}>
                <textPath href="#badge-circle">FIGMA • BRANDING • LOGO •</textPath>
              </text>
            </svg>
            <span className="text-lg text-[#5f48ed]">✦</span>
          </div>
          <div className="mt-16 flex items-center justify-between gap-4 px-1 pr-24 sm:pr-28">
            <div>
              <p className="text-base font-medium text-white">Humaira Shaheen</p>
              <p className="mt-0.5 text-xs uppercase tracking-[0.16em] text-[#8f8f8f]">UI/UX &amp; Graphic Designer</p>
            </div>
            <span className="shrink-0 whitespace-nowrap rounded-full border border-[#5f48ed]/40 bg-[#5f48ed]/10 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#d6d0ff]">6 Years</span>
          </div>
        </Reveal>

        <Reveal delay={100} className="md:col-span-7 lg:col-span-8">
          <p className="eyebrow">About Me — Okara, Pakistan</p>
          <h2 className="section-heading mt-4 max-w-2xl">
            I&apos;m Humaira, a UI/UX designer with <span className="accent-gradient-text">6 years</span> of experience across digital design and creative work.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#a8a8a8]">
            I design responsive websites, dashboards and mobile apps in
            Figma — from research and user flows to wireframes, interactive
            prototypes and polished high-fidelity interfaces. Every screen
            is built around clear hierarchy, consistent components and the
            small details that make a product feel effortless to use.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#a8a8a8]">
            Alongside UI/UX, I craft logos, brand identities and social
            media designs that give businesses a look people remember. With
            a BS in Software Engineering, I speak the developers&apos;
            language too — so my designs are not only beautiful, they are
            practical to build and stay consistent from the first mockup to
            the final release.
          </p>
          <p className="mt-8 text-lg font-light text-[#f5f5f5]">
            Let&apos;s create something{" "}
            <span className="accent-gradient-text">unforgettable.</span>
          </p>
        </Reveal>

        <Reveal className="md:col-span-6">
          <div className="h-full rounded-[1.75rem] border border-[#262626] bg-white/[0.02] p-7 sm:p-9">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#5f48ed]">
              Experience
            </p>
            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-xl font-light text-[#f5f5f5]">
                UI/UX Designer — Invex Tech Software House
              </h3>
              <p className="text-xs uppercase tracking-[0.16em] text-[#8f8f8f]">
                Okara · May 2023 — Present
              </p>
            </div>
            <ul className="mt-3 max-w-2xl list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#a8a8a8]">
              <li>
                Designed responsive interfaces for the company website and a
                restaurant website, focusing on clear navigation, usability
                and accessibility.
              </li>
              <li>
                Created user flows, wireframes, interactive prototypes and
                high-fidelity designs for web and mobile applications.
              </li>
              <li>
                Worked with developers to maintain design consistency during
                implementation and created branded social media graphics.
              </li>
            </ul>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#a8a8a8]">
              Selected client work includes the Digital Quran App (mobile
              UI/UX), social media brand management for an online trading
              brand, and video editing &amp; creative design for Diamond
              Supreme Foam and Sahiwal Gallery.
            </p>
          </div>

        </Reveal>

        <Reveal delay={100} className="md:col-span-6">
          <div className="flex h-full flex-col gap-6">
            <div className="rounded-[1.75rem] border border-[#262626] bg-white/[0.02] p-7 sm:p-9">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#5f48ed]">
                Tools
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-[#5f48ed]/35 bg-[#5f48ed]/10 px-3.5 py-2 text-[11px] uppercase tracking-[0.14em] text-[#d6d0ff]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-sm leading-relaxed text-[#a8a8a8]">
                {skills.join(" · ")}
              </p>
            </div>
            <div className="flex-1 rounded-[1.75rem] border border-[#262626] bg-white/[0.02] p-7 sm:p-9">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#5f48ed]">
                Education &amp; Languages
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#a8a8a8]">
                <span className="text-[#f5f5f5]">
                  BS in Software Engineering
                </span>{" "}
                — University of Okara, 2023 · GPA 3.30
                <br />
                <span className="text-[#f5f5f5]">
                  F.Sc. in Pre-Engineering
                </span>{" "}
                — Superior College, 2019
              </p>
              <p className="mt-4 text-sm text-[#a8a8a8]">
                Languages: English · Urdu · Punjabi
              </p>
              <a
                href="/resume.pdf"
                download="Humaira_Shaheen_Resume.pdf"
                className="mt-6 inline-flex items-center rounded-full bg-[#5f48ed] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#8b7bff]"
              >
                Download Resume
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
