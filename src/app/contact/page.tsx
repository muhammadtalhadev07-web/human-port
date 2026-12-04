"use client";

import { useState, type FormEvent } from "react";
import { Clock, Mail, Phone } from "lucide-react";
import Header from "@/components/layout/Header";
import RepertoireDrawer from "@/components/layout/RepertoireDrawer";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/ui/Reveal";
import Marquee from "@/components/sections/Marquee";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
} from "@/lib/contact";

/* /contact — centred hero, marquee, then a dark form card.
   Submit stays disabled until Name is filled and the email looks
   valid. On submit the thank-you state is shown AND a pre-addressed
   email opens in the visitor's mail app (mailto — no backend, no
   API route). No captcha. */

const serviceOptions = [
  "Hiring a Designer",
  "Figma UI/UX",
  "Graphic Design",
  "Brand Strategy",
  "Long-term Collaboration",
] as const;

const inputClass =
  "w-full bg-[#0e0e0e] border border-[#333333] rounded-xl px-4 py-3 text-base text-[#f5f5f5] placeholder:text-[#5c5c5c] outline-none focus:border-[#f5f5f5] transition-colors";
const labelClass =
  "block text-xs uppercase tracking-[0.18em] text-[#a8a8a8] mb-2";

export default function ContactPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const canSubmit = name.trim().length > 0 && emailValid;

  const toggleOption = (option: string) => {
    setSelected((prev) =>
      prev.includes(option)
        ? prev.filter((item) => item !== option)
        : [...prev, option],
    );
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!canSubmit) return;
    // Open a pre-addressed email in the visitor's mail app — the
    // message actually reaches Humaira (no backend involved).
    const subject = `New project enquiry — ${name.trim()}`;
    const bodyLines = [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      company.trim() ? `Company: ${company.trim()}` : null,
      `Interested in: ${selected.length ? selected.join(", ") : "—"}`,
      "",
      message.trim() ? message.trim() : "—",
    ].filter((line): line is string => line !== null);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
    setSubmitted(true);
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setCompany("");
    setSelected([]);
    setMessage("");
    setSubmitted(false);
  };

  return (
    <div className="bg-[#0e0e0e] text-[#f5f5f5] min-h-screen">
      <RepertoireDrawer isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      <Header onMenuToggle={() => setMenuOpen((prev) => !prev)} />

      <main>
        {/* Hero — centred, no button, no image */}
        <section className="pt-24 sm:pt-32 pb-16 sm:pb-20 text-center">
          <Reveal>
            <div className="editorial-container">
              <p className="eyebrow">Contact</p>
              <h1 className="hero-display mt-5">
                Let&apos;s Work
                <br />
                Together
              </h1>
              <p className="mt-6 max-w-xl mx-auto text-base sm:text-lg leading-relaxed text-[#a8a8a8]">
                Tell me about your brand — a logo, packaging, or a full Figma
                design system — and I&apos;ll reply with the next steps.
              </p>
            </div>
          </Reveal>
        </section>

        {/* Marquee below the hero */}
        <Marquee
          variant="cta"
          items={[
            "Figma Designer",
            "Let's Connect",
            "Graphic Designer",
            "Let's Connect",
          ]}
        />

        {/* Contact form card */}
        <section className="py-20 sm:py-28">
          <div className="editorial-container">
            <Reveal>
              <div className="flat-card max-w-2xl mx-auto p-8 sm:p-10">
                {submitted ? (
                  <div className="text-center py-8">
                    <p className="eyebrow">Message Sent</p>
                    <h2 className="section-heading mt-4">
                      Thank you — I&apos;ll get back to you soon.
                    </h2>
                    <p className="mt-4 max-w-md mx-auto text-base leading-relaxed text-[#a8a8a8]">
                      Your message has been noted. You can also reach me
                      directly by email any time.
                    </p>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="btn-outline mt-8"
                    >
                      {CONTACT_EMAIL}
                    </a>
                    <div className="mt-6">
                      <button
                        onClick={resetForm}
                        className="text-xs uppercase tracking-[0.18em] text-[#a8a8a8] hover:text-[#f5f5f5] underline underline-offset-4 transition-colors"
                      >
                        Send another message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    <p className="eyebrow">Start a Project</p>
                    <h2 className="section-heading mt-3">Send a Message</h2>

                    <div className="mt-8 space-y-6">
                      <div>
                        <label htmlFor="contact-name" className={labelClass}>
                          Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(event) => setName(event.target.value)}
                          placeholder="Your name"
                          required
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-email" className={labelClass}>
                          Email *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(event) => setEmail(event.target.value)}
                          placeholder="you@example.com"
                          required
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-company" className={labelClass}>
                          Company / Business
                        </label>
                        <input
                          id="contact-company"
                          type="text"
                          value={company}
                          onChange={(event) => setCompany(event.target.value)}
                          placeholder="Your company (optional)"
                          className={inputClass}
                        />
                      </div>

                      <fieldset>
                        <legend className={labelClass}>
                          What do you need?
                        </legend>
                        <div className="flex flex-wrap gap-2">
                          {serviceOptions.map((option) => {
                            const isSelected = selected.includes(option);
                            return (
                              <button
                                key={option}
                                type="button"
                                onClick={() => toggleOption(option)}
                                aria-pressed={isSelected}
                                className={`px-4 py-2.5 rounded-full border text-xs font-medium tracking-wide transition-colors ${
                                  isSelected
                                    ? "bg-[#f5f5f5] border-[#f5f5f5] text-[#0e0e0e]"
                                    : "border-[#333333] text-[#a8a8a8] hover:border-[#f5f5f5] hover:text-[#f5f5f5]"
                                }`}
                              >
                                {option}
                              </button>
                            );
                          })}
                        </div>
                      </fieldset>

                      <div>
                        <label htmlFor="contact-message" className={labelClass}>
                          Message
                        </label>
                        <textarea
                          id="contact-message"
                          value={message}
                          onChange={(event) => setMessage(event.target.value)}
                          placeholder="Tell me a little about your project (optional)"
                          rows={5}
                          className={`${inputClass} resize-y`}
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={!canSubmit}
                        className="inline-flex items-center rounded-full bg-[#f5f5f5] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0e0e0e] hover:bg-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-[#f5f5f5]"
                      >
                        Submit
                      </button>
                      {!canSubmit && (
                        <p className="text-xs text-[#a8a8a8]">
                          Add your name and a valid email to send the message.
                        </p>
                      )}
                    </div>
                  </form>
                )}
              </div>
            </Reveal>

            {/* Contact-info cards */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-3xl mx-auto">
              <Reveal>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="flat-card block p-8 h-full"
                >
                  <Mail className="w-5 h-5 text-[#f5f5f5]" />
                  <h3 className="mt-4 text-xl font-medium tracking-tight">
                    Email
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#a8a8a8] break-all">
                    {CONTACT_EMAIL}
                  </p>
                </a>
              </Reveal>
              <Reveal delay={80}>
                <a
                  href={CONTACT_PHONE_TEL}
                  className="flat-card block p-8 h-full"
                >
                  <Phone className="w-5 h-5 text-[#f5f5f5]" />
                  <h3 className="mt-4 text-xl font-medium tracking-tight">
                    Phone
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#a8a8a8]">
                    {CONTACT_PHONE_DISPLAY}
                  </p>
                </a>
              </Reveal>
              <Reveal delay={160}>
                <div className="flat-card p-8 h-full">
                  <Clock className="w-5 h-5 text-[#f5f5f5]" />
                  <h3 className="mt-4 text-xl font-medium tracking-tight">
                    Response Time
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#a8a8a8]">
                    Usually replies within 2 working days.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
