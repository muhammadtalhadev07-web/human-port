// ── Humaira Shaheen — portfolio data ──
// All brands below are fictional placeholders. Replace them with real
// client work when available; do not present them as real clients.

// ── Featured Projects (8 rows) ──
export interface ProjectData {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  /** Drop the project image into /public/images/<file> to show it. */
  imageFile: string;
  tags: string[];
}

export const projects: ProjectData[] = [
  {
    id: "noor",
    number: "01",
    title: "NOOR — Luxury Skincare Brand Identity",
    category: "Brand Identity, Logo Design & Packaging",
    description:
      "A fictional luxury skincare brand, designed from the first sketch: a soft, glowing logomark, a warm Figma colour and type system, and packaging that feels calm and premium on the shelf — jars, boxes and labels, all in one identity.",
    imageFile: "noor.jpg",
    tags: ["Logo", "Figma", "Packaging"],
  },
  {
    id: "kinetix",
    number: "02",
    title: "KINETIX — Figma UI/UX for a Calm Reading App",
    category: "Brand Identity, Figma Product Design",
    description:
      "A fictional calm reading app, designed end to end in Figma: the app screens and components, the custom mascot illustration, and an editorial typography pairing — bold display for expressive cards and a refined sans-serif for easy reading.",
    imageFile: "kinetix.jpg",
    tags: ["Figma", "UI/UX", "Brand Identity"],
  },
  {
    id: "botanica",
    number: "03",
    title: "BOTANICA — Packaging & Poster System",
    category: "Graphic Design, Brand Identity & Packaging",
    description:
      "A fictional botanical brand: a leaf logomark, a fresh Figma colour and type system, and a full packaging dieline — foil-stamped boxes, embossed sleeves and a Swiss poster series, all printed on archival paper.",
    imageFile: "botanica.jpg",
    tags: ["Packaging", "Logo", "Print"],
  },
  {
    id: "aurelle",
    number: "04",
    title: "AURELLE — Jewellery Logo & Identity",
    category: "Logo Design, Brand Identity & Print",
    description:
      "A fictional jewellery studio: a fine, delicate logomark, a quiet colour palette and an elegant type system, applied to cards, boxes, tissue and a simple brand book — understated, so the pieces themselves shine.",
    imageFile: "aurelle.jpg",
    tags: ["Logo", "Brand Identity", "Print"],
  },
  {
    id: "zest",
    number: "05",
    title: "ZEST — Coffee Packaging",
    category: "Packaging, Logo Design & Print",
    description:
      "A fictional coffee roaster: a bold, friendly logomark and a warm packaging system — bags, labels and cups that stand out on a café shelf, with a short, clear story on every pack.",
    imageFile: "zest.jpg",
    tags: ["Packaging", "Logo", "Print"],
  },
  {
    id: "mono",
    number: "06",
    title: "MONO — Festival Brand Identity",
    category: "Brand Identity, Graphic Design & Print",
    description:
      "A fictional design festival: a strong monochrome identity, a flexible poster system and a full set of passes, lanyards and social templates — one clear system that stretches across every touchpoint.",
    imageFile: "mono.jpg",
    tags: ["Brand Identity", "Graphic Design", "Print"],
  },
  {
    id: "lumen",
    number: "07",
    title: "LUMEN — Fitness App UI in Figma",
    category: "Figma UI/UX, Brand Identity",
    description:
      "A fictional fitness app, designed in Figma from wireframes to a complete component library: workout screens, progress views and a clean, motivating type system that stays readable at a glance.",
    imageFile: "lumen.jpg",
    tags: ["Figma", "UI/UX", "Brand Identity"],
  },
  {
    id: "solace",
    number: "08",
    title: "SOLACE — Tea Brand & Labels",
    category: "Packaging, Logo Design & Brand Identity",
    description:
      "A fictional tea brand: a calm, hand-drawn logomark, soft colours and a label system for every blend — boxes, tins and tags that feel quiet, warm and easy to find on the shelf.",
    imageFile: "solace.jpg",
    tags: ["Packaging", "Logo", "Brand Identity"],
  },
];

// ── Client / logo grid — fictional wordmarks only, no image files needed ──
export const logoBrands = [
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
    value: "5+",
    label: "Years in Design",
    description: "Figma UI/UX and graphic design for brands, from first sketch to final files.",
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
