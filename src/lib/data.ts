import { TECBE_PREVIEW_SRC, TECBE_SHOWCASE_SRC } from "./tecbe";
import { DENTAL_PREVIEW_SRC, DENTAL_SHOWCASE_SRC } from "./dental-practice";
import { PLANT_PREVIEW_SRC, PLANT_SHOWCASE_SRC } from "./plant-care";
import { MUSICIAN_PREVIEW_SRC, MUSICIAN_SHOWCASE_SRC } from "./musician";
import { DEVNOTE_PREVIEW_SRC, DEVNOTE_SHOWCASE_SRC } from "./devnote-ai";

// ── Humaira Shaheen — portfolio data ──
// TECBE, DENTAL PRACTICE, PLANT CARE, MUSICIAN and DEVNOTE AI are real
// client projects (images embedded in src/lib/<slug>.ts).
// The other brands below are fictional placeholders. Replace them with
// real client work when available; do not present them as real clients.

// ── Featured Projects (13 rows) ──
export interface ProjectData {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  /** Drop the project image into /public/images/<file> to show it. */
  imageFile: string;
  /** Embedded image (data URI) — used instead of imageFile when set. */
  imageSrc?: string;
  /** Second embedded image shown on the case-study page, when set. */
  detailImageSrc?: string;
  /** True for real client work; the case-study page says so instead of "fictional". */
  real?: boolean;
  tags: string[];
}

export const projects: ProjectData[] = [
  {
    id: "tecbe",
    number: "01",
    title: "TECBE — Governance for Agentic AI Tools",
    category: "Figma UI/UX, Website Design",
    description:
      "A real client project: a dark, blue-lit website designed in Figma for Tecbe, a governance platform for agentic AI tools — “Explore. Vet. Monitor.” The design covers the full landing page: the hero with the Tecbe wordmark and Try Now button, audience cards for professionals, students, developers and businesses, the “Seamless Living with AI” story, machine-learning feature sections and a stats band — desktop and tablet, in one system.",
    imageFile: "tecbe-showcase.webp",
    imageSrc: TECBE_SHOWCASE_SRC,
    detailImageSrc: TECBE_PREVIEW_SRC,
    real: true,
    tags: ["Figma", "UI/UX", "Website Design"],
  },
  {
    id: "dental-practice",
    number: "02",
    title: "DENTAL PRACTICE — Patient Booking Dashboard in Figma",
    category: "Figma UI/UX, Dashboard Design",
    description:
      "A real client project: a clean booking dashboard designed in Figma for a dental practice — “Dashboard, Up to Date.” The design covers the full flow: a sidebar with calendar, messages and payments, stat cards for bookings and weekly revenue, and upcoming and recently added booking tables with client, dentist, service and contact details — desktop, in one light, calm system.",
    imageFile: "dental-practice-showcase.webp",
    imageSrc: DENTAL_SHOWCASE_SRC,
    detailImageSrc: DENTAL_PREVIEW_SRC,
    real: true,
    tags: ["Figma", "UI/UX", "Dashboard"],
  },
  {
    id: "plant-care",
    number: "03",
    title: "PLANT CARE — Plant Lovers App in Figma",
    category: "Figma UI/UX, Mobile App Design",
    description:
      "A real client project: a fresh green mobile app designed in Figma for plant lovers. The design covers the full journey: a welcome screen, log in, create account and forgot password, plus “Discover your type of plant” tips and a community screen to connect with other plant lovers — every screen in one calm, green system.",
    imageFile: "plant-care-showcase.webp",
    imageSrc: PLANT_SHOWCASE_SRC,
    detailImageSrc: PLANT_PREVIEW_SRC,
    real: true,
    tags: ["Figma", "UI/UX", "Mobile App"],
  },
  {
    id: "musician",
    number: "04",
    title: "MUSICIAN — Unlimited Freedom for Musicians",
    category: "Figma UI/UX, Website Design",
    description:
      "A real client project: a purple, music-first website designed in Figma for musicians — “Unlimited Freedom For Musicians.” The design covers the full site: a hero with the featured artist, top songs, popular artists and top albums, a musicians community section and the player — desktop, tablet and mobile, in one system.",
    imageFile: "musician-showcase.webp",
    imageSrc: MUSICIAN_SHOWCASE_SRC,
    detailImageSrc: MUSICIAN_PREVIEW_SRC,
    real: true,
    tags: ["Figma", "UI/UX", "Website Design"],
  },
  {
    id: "devnote-ai",
    number: "05",
    title: "DEVNOTE AI — AI-Powered Code Plugin Website",
    category: "Figma UI/UX, Website Design",
    description:
      "A real client project: a dark green website designed in Figma for DevNote AI, an AI-powered code plugin — “Helping Your Daily with AI Powered Code Plugin.” The design covers the full landing page: the hero with the code editor, rapid prototyping, simple pricing, testimonials and a stats band — desktop, in one system.",
    imageFile: "devnote-ai-showcase.webp",
    imageSrc: DEVNOTE_SHOWCASE_SRC,
    detailImageSrc: DEVNOTE_PREVIEW_SRC,
    real: true,
    tags: ["Figma", "UI/UX", "Website Design"],
  },
  {
    id: "noor",
    number: "06",
    title: "NOOR — Luxury Skincare Brand Identity",
    category: "Brand Identity, Logo Design & Packaging",
    description:
      "A fictional luxury skincare brand, designed from the first sketch: a soft, glowing logomark, a warm Figma colour and type system, and packaging that feels calm and premium on the shelf — jars, boxes and labels, all in one identity.",
    imageFile: "noor.jpg",
    tags: ["Logo", "Figma", "Packaging"],
  },
  {
    id: "kinetix",
    number: "07",
    title: "KINETIX — Figma UI/UX for a Calm Reading App",
    category: "Brand Identity, Figma Product Design",
    description:
      "A fictional calm reading app, designed end to end in Figma: the app screens and components, the custom mascot illustration, and an editorial typography pairing — bold display for expressive cards and a refined sans-serif for easy reading.",
    imageFile: "kinetix.jpg",
    tags: ["Figma", "UI/UX", "Brand Identity"],
  },
  {
    id: "botanica",
    number: "08",
    title: "BOTANICA — Packaging & Poster System",
    category: "Graphic Design, Brand Identity & Packaging",
    description:
      "A fictional botanical brand: a leaf logomark, a fresh Figma colour and type system, and a full packaging dieline — foil-stamped boxes, embossed sleeves and a Swiss poster series, all printed on archival paper.",
    imageFile: "botanica.jpg",
    tags: ["Packaging", "Logo", "Print"],
  },
  {
    id: "aurelle",
    number: "09",
    title: "AURELLE — Jewellery Logo & Identity",
    category: "Logo Design, Brand Identity & Print",
    description:
      "A fictional jewellery studio: a fine, delicate logomark, a quiet colour palette and an elegant type system, applied to cards, boxes, tissue and a simple brand book — understated, so the pieces themselves shine.",
    imageFile: "aurelle.jpg",
    tags: ["Logo", "Brand Identity", "Print"],
  },
  {
    id: "zest",
    number: "10",
    title: "ZEST — Coffee Packaging",
    category: "Packaging, Logo Design & Print",
    description:
      "A fictional coffee roaster: a bold, friendly logomark and a warm packaging system — bags, labels and cups that stand out on a café shelf, with a short, clear story on every pack.",
    imageFile: "zest.jpg",
    tags: ["Packaging", "Logo", "Print"],
  },
  {
    id: "mono",
    number: "11",
    title: "MONO — Festival Brand Identity",
    category: "Brand Identity, Graphic Design & Print",
    description:
      "A fictional design festival: a strong monochrome identity, a flexible poster system and a full set of passes, lanyards and social templates — one clear system that stretches across every touchpoint.",
    imageFile: "mono.jpg",
    tags: ["Brand Identity", "Graphic Design", "Print"],
  },
  {
    id: "lumen",
    number: "12",
    title: "LUMEN — Fitness App UI in Figma",
    category: "Figma UI/UX, Brand Identity",
    description:
      "A fictional fitness app, designed in Figma from wireframes to a complete component library: workout screens, progress views and a clean, motivating type system that stays readable at a glance.",
    imageFile: "lumen.jpg",
    tags: ["Figma", "UI/UX", "Brand Identity"],
  },
  {
    id: "solace",
    number: "13",
    title: "SOLACE — Tea Brand & Labels",
    category: "Packaging, Logo Design & Brand Identity",
    description:
      "A fictional tea brand: a calm, hand-drawn logomark, soft colours and a label system for every blend — boxes, tins and tags that feel quiet, warm and easy to find on the shelf.",
    imageFile: "solace.jpg",
    tags: ["Packaging", "Logo", "Brand Identity"],
  },
];

// ── Client / logo grid — five real clients + fictional wordmarks ──
export const logoBrands = [
  { name: "TECBE", note: "AI Platform" },
  { name: "DENTAL PRACTICE", note: "Dental" },
  { name: "PLANT CARE", note: "Plant App" },
  { name: "MUSICIAN", note: "Music" },
  { name: "DEVNOTE AI", note: "Code Plugin" },
  { name: "NOOR", note: "Skincare" },
  { name: "KINETIX", note: "Reading App" },
  { name: "BOTANICA", note: "Botanical" },
  { name: "AURELLE", note: "Jewellery" },
  { name: "ZEST", note: "Café" },
  { name: "MONO", note: "Studio" },
] as const;

// ── Services — numbered list 01–05, clickable rows ──
export const services = [
  {
    number: "01",
    title: "Figma UI/UX",
    description:
      "Design systems, components and high-fidelity prototypes — clean Figma files your team can build from.",
  },
  {
    number: "02",
    title: "Graphic Design",
    description:
      "Posters, brochures, business cards and print systems with careful typography and layout.",
  },
  {
    number: "03",
    title: "Branding",
    description:
      "Logomarks, colour and type systems, and brand guidelines that make a company easy to recognise.",
  },
  {
    number: "04",
    title: "Illustration",
    description:
      "Custom illustrations, icons and mascot art that give a brand a warm, human voice.",
  },
  {
    number: "05",
    title: "Packaging",
    description:
      "Packaging dielines, labels and social media kits that keep a brand consistent everywhere.",
  },
] as const;

// ── Metrics — fictional placeholders ──
export const metrics = [
  {
    value: "6",
    label: "Years in Design",
    description: "UI/UX and graphic design across digital products and brands, from first sketch to final files.",
  },
  {
    value: "60+",
    label: "Brand Projects",
    description: "Logos, identities, packaging and Figma systems delivered for small brands.",
  },
  {
    value: "40+",
    label: "Happy Clients",
    description: "Founders and small teams who came back for their next brand project.",
  },
] as const;

// ── Project Estimate — 6 steps ──
export const estimateSteps = [
  {
    number: "01",
    title: "Initial Consultation",
    description: "A short call about your brand, your goals and what you need — logo, packaging or a full Figma system.",
  },
  {
    number: "02",
    title: "Discovery & Strategy",
    description: "I study your audience and competitors, then set the direction: tone, colours and the story to tell.",
  },
  {
    number: "03",
    title: "Design & Figma",
    description: "Concepts become real work in Figma — logomarks, screens, layouts and a shared design system.",
  },
  {
    number: "04",
    title: "Review & Feedback",
    description: "You review the work, we talk through what fits and what needs to change — no surprises later.",
  },
  {
    number: "05",
    title: "Refinement",
    description: "The chosen direction is polished: details, files and print-ready artwork, checked twice.",
  },
  {
    number: "06",
    title: "Project Launch",
    description: "Final files, a brand book and organised Figma handover — your brand is ready to go live.",
  },
] as const;

// ── Service detail blocks (Services page) — design-only deliverables ──
export interface ServiceDetail {
  number: string;
  icon: "figma" | "pen" | "palette" | "image" | "package";
  category: string;
  title: string;
  description: string;
  deliverables: string[];
}

export const serviceDetails: ServiceDetail[] = [
  {
    number: "01",
    icon: "figma",
    category: "Figma UI/UX Design",
    title: "Figma UI/UX Design",
    description:
      "Clean, organised Figma files your team can build from — screens, components and a design system that stays consistent as the product grows.",
    deliverables: [
      "Wireframes & user flows",
      "High-fidelity UI screens",
      "Design system & colour tokens",
      "Reusable components & variants",
      "Interactive prototypes",
      "Responsive layouts",
      "Developer handoff files",
      "Usability & layout notes",
    ],
  },
  {
    number: "02",
    icon: "pen",
    category: "Graphic Design",
    title: "Graphic Design",
    description:
      "Posters, brochures, business cards and print systems with careful typography and layout — design that reads clearly at a glance.",
    deliverables: [
      "Posters & flyers",
      "Brochures & leaflets",
      "Business cards & stationery",
      "Social media templates",
      "Presentation decks",
      "Print-ready artwork",
      "Layout & typography systems",
      "File set for print & digital",
    ],
  },
  {
    number: "03",
    icon: "palette",
    category: "Branding & Logo Design",
    title: "Branding & Logo Design",
    description:
      "Logomarks, colour and type systems, and brand guidelines that make a company easy to recognise — and easy to use everywhere.",
    deliverables: [
      "Primary & secondary logomarks",
      "Colour palette & type system",
      "Logo variations & lockups",
      "Brand guidelines document",
      "Brand book (PDF)",
      "Icon & monogram set",
      "Business card & letterhead",
      "Social profile kit",
    ],
  },
  {
    number: "04",
    icon: "image",
    category: "Illustration",
    title: "Illustration",
    description:
      "Custom illustrations, icons and mascot art that give a brand a warm, human voice — drawn to match the identity, not borrowed from stock.",
    deliverables: [
      "Custom illustrations",
      "Icon sets",
      "Mascot & character art",
      "Spot illustrations",
      "Pattern & texture work",
      "Editorial illustrations",
      "SVG & PNG file sets",
      "Illustration style guide",
    ],
  },
  {
    number: "05",
    icon: "package",
    category: "Packaging",
    title: "Packaging",
    description:
      "Packaging dielines, labels and social media kits that keep a brand consistent from the shelf to the feed — and ready for the printer.",
    deliverables: [
      "Packaging dielines",
      "Labels & sleeves",
      "Boxes, bags & tins",
      "Shelf & display design",
      "Print-ready artwork",
      "Mockups for review",
      "Social media kit",
      "Printer-ready file set",
    ],
  },
];

// ── FAQ (Services page) — about Humaira's design work ──
export const faqs = [
  {
    question: "How does a project start?",
    answer:
      "With a short conversation — a call or a message about your brand, what you need, and when you need it. After that I send a clear plan with the scope, the timeline and the price, so you know everything before any design starts.",
  },
  {
    question: "How long does a logo or brand identity take?",
    answer:
      "A logo on its own usually takes one to two weeks. A full brand identity — logo, colours, type and a brand book — usually takes three to four weeks, depending on how many rounds of feedback we do together.",
  },
  {
    question: "What files do I receive at the end?",
    answer:
      "Everything you need to use the brand: the Figma source files, logos as SVG, PNG and PDF, print-ready artwork, and a brand book that explains the colours, type and rules. The files are organised and labelled, so anyone on your team can find what they need.",
  },
  {
    question: "How many revisions are included?",
    answer:
      "Two rounds of revisions are included in every project. We review the work together after each round, and I adjust the design based on your notes. Extra rounds are possible — we agree on them before the work starts.",
  },
  {
    question: "How much does a project cost?",
    answer:
      "It depends on the scope — a single logo costs less than a full identity with packaging. After our first conversation I send a fixed quote, so there are no surprises later. A small deposit starts the work, and the rest is due when the final files are delivered.",
  },
] as const;

// ── Testimonials — fictional quotes only ──
export const testimonials = [
  {
    quote:
      "Humaira turned a rough idea into a brand we are proud of. The logo, the colours, the packaging — everything feels like one calm, clear story.",
    name: "Ayesha R.",
    company: "Founder, NOOR",
  },
  {
    quote:
      "The Figma files were so organised our developers built the app without a single extra question. That has never happened before.",
    name: "Bilal K.",
    company: "Product Lead, KINETIX",
  },
  {
    quote:
      "Our packaging finally looks like the product inside — fresh, honest and easy to spot. Sales at our first market were our best yet.",
    name: "Sara M.",
    company: "Owner, BOTANICA",
  },
  {
    quote:
      "She listened first and designed second. The identity is delicate, exact and completely ours — our customers mention it constantly.",
    name: "Hina T.",
    company: "Founder, AURELLE",
  },
  {
    quote:
      "Fast, clear and kind to work with. Every round of feedback came back better, and the final files were ready to print on day one.",
    name: "Danish A.",
    company: "Owner, ZEST",
  },
] as const;
