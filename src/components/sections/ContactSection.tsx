"use client";

import { useState, type FormEvent } from "react";
import { Clock, Mail, Phone } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
} from "@/lib/contact";

/* Contact section for the one-page homepage (also reused by /contact).
   Submit stays disabled until Name is filled and the email looks
   valid. On submit a pre-addressed email opens in the visitor's mail
   app (mailto — no backend, no API route). */

const serviceOptions = [
  "Hiring a Designer",
  "Figma UI/UX",
  "Graphic Design",
  "Brand Strategy",
  "Long-term Collaboration",
] as const;

const inputClass =
  "w-full rounded-xl border border-[#333333] bg-[#0e0e0e] px-4 py-3 text-base text-[#f5f5f5] outline-none transition-colors placeholder:text-[#5c5c5c] focus:border-[#bdf532]";
const labelClass =
  "mb-2 block text-xs uppercase tracking-[0.18em] text-[#a8a8a8]";

interface ContactSectionProps {
  showHeading?: boolean;
}

export default function ContactSection({
  showHeading = true,
}: ContactSectionProps) {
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
    <section id="contact" className="border-t border-[#262626] py-24 sm:py-32">
      <div className="editorial-container grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <Reveal>
            {showHeading ? (
              <>
                <p className="eyebrow">Contact</p>
                <h2 className="section-heading mt-4">
                  Let&apos;s work <span className="accent-gradient-text">together</span>
                </h2>
                <p className="mt-5 max-w-md text-base leading-relaxed text-[#a8a8a8]">
                  Tell me about your brand — a logo, packaging, or a full
                  Figma design system — and I&apos;ll reply with the next steps.
                </p>
              </>
            ) : (
              <>
                <p className="eyebrow">Direct Contact</p>
                <h2 className="section-heading mt-4">Reach me directly</h2>
              </>
            )}

            <div className="mt-10 space-y-4">
              <a href={`mailto:${CONTACT_EMAIL}`} className="flat-card block p-6">
                <Mail className="h-5 w-5 text-[#bdf532]" />
                <h3 className="mt-4 text-xl font-medium tracking-tight">Email</h3>
                <p className="mt-2 break-all text-sm leading-relaxed text-[#a8a8a8]">
                  {CONTACT_EMAIL}
                </p>
              </a>
              <a href={CONTACT_PHONE_TEL} className="flat-card block p-6">
                <Phone className="h-5 w-5 text-[#bdf532]" />
                <h3 className="mt-4 text-xl font-medium tracking-tight">Phone</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#a8a8a8]">
                  {CONTACT_PHONE_DISPLAY}
                </p>
              </a>
              <div className="flat-card p-6">
                <Clock className="h-5 w-5 text-[#bdf532]" />
                <h3 className="mt-4 text-xl font-medium tracking-tight">
                  Response Time
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#a8a8a8]">
                  Usually replies within 2 working days.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal delay={80}>
            <div className="flat-card p-8 sm:p-10">
              {submitted ? (
                <div className="py-8 text-center">
                  <p className="eyebrow">Message Sent</p>
                  <h2 className="section-heading mt-4">
                    Thank you — I&apos;ll get back to you soon.
                  </h2>
                  <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-[#a8a8a8]">
                    Your message has been noted. You can also reach me
                    directly by email any time.
                  </p>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="btn-outline mt-8">
                    {CONTACT_EMAIL}
                  </a>
                  <div className="mt-6">
                    <button
                      onClick={resetForm}
                      className="text-xs uppercase tracking-[0.18em] text-[#a8a8a8] underline underline-offset-4 transition-colors hover:text-[#bdf532]"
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
                    <div className="grid gap-6 sm:grid-cols-2">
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
                      <legend className={labelClass}>What do you need?</legend>
                      <div className="flex flex-wrap gap-2">
                        {serviceOptions.map((option) => {
                          const isSelected = selected.includes(option);
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => toggleOption(option)}
                              aria-pressed={isSelected}
                              className={`rounded-full border px-4 py-2.5 text-xs font-medium tracking-wide transition-colors ${
                                isSelected
                                  ? "border-[#bdf532] bg-[#bdf532] text-[#0e0e0e]"
                                  : "border-[#333333] text-[#a8a8a8] hover:border-[#bdf532] hover:text-[#f5f5f5]"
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
                      className="inline-flex items-center rounded-full bg-[#bdf532] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0e0e0e] transition-colors hover:bg-[#d4ff70] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-[#bdf532]"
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
        </div>
      </div>
    </section>
  );
}
