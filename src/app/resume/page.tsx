import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
} from "@/lib/contact";

/* Resume page for Humaira Shaheen — mirrors her supplied resume PDF
   (2026-12-10). The download button serves that exact PDF file. */

const experience = [
  {
    role: "UI/UX Designer",
    place: "Invex Tech Software House · Okara, Pakistan",
    period: "May 2023 — Present",
    points: [
      "Designed responsive interfaces for the company website and a restaurant website, focusing on clear navigation, usability, and accessibility.",
      "Created user flows, wireframes, interactive prototypes, and high-fidelity designs for web and mobile applications.",
      "Worked with developers to maintain design consistency during implementation and created branded social media graphics for the company.",
    ],
  },
];

const clientProjects = [
  {
    role: "Mobile UI/UX Design — Digital Quran App",
    place: "Remote",
    period: "February 2026 — Present",
    points: [
      "Designed the app interface from wireframes to high-fidelity mobile screens, with readable typography and clear navigation.",
      "Created custom icons and interface components in Figma and Adobe Illustrator.",
    ],
  },
  {
    role: "Social Media Brand Manager — Online Trading Brand",
    place: "Remote",
    period: "February 2026 — Present",
    points: [
      "Designed posts and banners, scheduled content, and used engagement data to refine social media content.",
    ],
  },
  {
    role: "Video Editing and Creative Design — Diamond Supreme Foam, Sahiwal Gallery",
    place: "Client project",
    period: "January 2026 — Present",
    points: [
      "Produced and edited promotional videos for social media ads, recorded and integrated voice-overs, and designed supporting graphics.",
    ],
  },
];

function Entry({
  role,
  place,
  period,
  points,
}: {
  role: string;
  place: string;
  period: string;
  points: string[];
}) {
  return (
    <article className="mt-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-xl font-light text-[#f5f5f5]">{role}</h3>
        <p className="text-xs uppercase tracking-[0.16em] text-[#8f8f8f]">
          {period}
        </p>
      </div>
      <p className="mt-1 text-sm text-[#bdf532]">{place}</p>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#a8a8a8]">
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </article>
  );
}

export default function ResumePage() {
  return (
    <main className="editorial-container py-20">
      <Link
        href="/#top"
        className="text-xs uppercase tracking-[0.18em] text-[#a8a8a8] transition-colors hover:text-[#bdf532]"
      >
        ← Back to Home
      </Link>

      <Reveal>
        <header className="mt-10 border-b border-[#262626] pb-10">
          <p className="text-xs uppercase tracking-[0.2em] text-[#a8a8a8]">
            Resume — UI/UX Designer
          </p>
          <h1 className="mt-4 text-5xl font-light tracking-tight md:text-6xl">
            Humaira Shaheen
          </h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-[#a8a8a8]">
            UI/UX designer with 6 years of experience across digital design
            and creative work. Designs responsive websites and mobile apps
            in Figma, from user flows and wireframes to interactive
            prototypes and high-fidelity interfaces. Holds a BS in Software
            Engineering and works with developers to carry design decisions
            through implementation.
          </p>
          <p className="mt-4 text-sm text-[#a8a8a8]">
            Okara, Pakistan
            <span className="mx-2">•</span>
            <a
              href={CONTACT_PHONE_TEL}
              className="transition-colors hover:text-[#f5f5f5]"
            >
              {CONTACT_PHONE_DISPLAY}
            </a>
            <span className="mx-2">•</span>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="transition-colors hover:text-[#f5f5f5]"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
          <a
            href="/resume.pdf"
            download="Humaira_Shaheen_Resume.pdf"
            className="mt-6 inline-flex items-center rounded-full bg-[#bdf532] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#0e0e0e] transition-colors hover:bg-[#d4ff70]"
          >
            Download Resume PDF
          </a>
        </header>
      </Reveal>

      <Reveal delay={80}>
        <section className="border-b border-[#262626] py-10">
          <h2 className="text-xs uppercase tracking-[0.2em] text-[#bdf532]">
            Skills &amp; Tools
          </h2>
          <div className="mt-5 grid gap-6 sm:grid-cols-3">
            <div>
              <h3 className="text-sm font-medium text-[#f5f5f5]">UX and UI</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#a8a8a8]">
                User research, interaction design, user flows, wireframing,
                prototyping, responsive web design, mobile app design,
                accessibility, typography
              </p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-[#f5f5f5]">Tools</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#a8a8a8]">
                Figma, Adobe Illustrator, Adobe Photoshop, Photopea
              </p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-[#f5f5f5]">Creative</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#a8a8a8]">
                Visual design, branding, social media design, video editing,
                voice-over recording
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal delay={160}>
        <section className="border-b border-[#262626] py-10">
          <h2 className="text-xs uppercase tracking-[0.2em] text-[#bdf532]">
            Professional Experience
          </h2>
          {experience.map((entry) => (
            <Entry key={entry.role} {...entry} />
          ))}
        </section>
      </Reveal>

      <Reveal delay={240}>
        <section className="border-b border-[#262626] py-10">
          <h2 className="text-xs uppercase tracking-[0.2em] text-[#bdf532]">
            Selected Client Projects
          </h2>
          {clientProjects.map((entry) => (
            <Entry key={entry.role} {...entry} />
          ))}
        </section>
      </Reveal>

      <Reveal delay={320}>
        <section className="grid gap-8 py-10 sm:grid-cols-2">
          <div>
            <h2 className="text-xs uppercase tracking-[0.2em] text-[#bdf532]">
              Education
            </h2>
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
          </div>
          <div>
            <h2 className="text-xs uppercase tracking-[0.2em] text-[#bdf532]">
              Languages
            </h2>
            <p className="mt-4 text-sm text-[#a8a8a8]">
              English · Urdu · Punjabi
            </p>
          </div>
        </section>
      </Reveal>
    </main>
  );
}
