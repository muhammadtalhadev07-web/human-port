// ── Humaira Shaheen — portfolio data ──
// All brands below are fictional placeholders. Replace them with real
// client work when available; do not present them as real clients.

// ── Latest Projects (3 cards) ──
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

// ── Services — numbered list 01–05 ──
export const services = [
  {
    number: "01",
    title: "Figma UI/UX Design",
    description:
      "Design systems, components and high-fidelity prototypes — clean Figma files your team can build from.",
  },
  {
    number: "02",
    title: "Logo & Brand Identity",
    description:
      "Logomarks, colour and type systems, and brand guidelines that make a company easy to recognise.",
  },
  {
    number: "03",
    title: "Graphic Design & Print",
    description:
      "Posters, brochures, business cards and print systems with careful typography and layout.",
  },
  {
    number: "04",
    title: "Packaging & Social Media",
    description:
      "Packaging dielines, labels and social media kits that keep a brand consistent everywhere.",
  },
  {
    number: "05",
    title: "Brand Guidelines & Handover",
    description:
      "A complete brand book with print-ready files and organised Figma handover — nothing left unclear.",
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
