// ── Client Reviews ──
// Fictional placeholder clients — replace with real testimonials when available.
export const reviews = [
  {
    quote:
      "Humaira turned our rough idea into a logo and brand we are proud to show everywhere — the Figma files were so clean our printer and our social team could use them straight away.",
    name: "Ayesha Khan",
    role: "Founder, Glow Skin Studio (Skincare Brand)",
  },
  {
    quote:
      "From the logo to the menu cards and packaging, everything finally looks like one brand. Our café feels completely different now — customers notice it every day.",
    name: "Bilal Ahmed",
    role: "Owner, Chai & Co. Café",
  },
  {
    quote:
      "The brand book, the social media kit and the packaging all arrived on time and perfectly organised. Working in Figma meant we could see every step and give feedback easily.",
    name: "Sana Malik",
    role: "Founder, Sana's Boutique",
  },
] as const;

// ── Horizontal Slider Projects ──

export interface ProjectSlide {
  title: string;
  subtitle: string;
  content: React.ReactNode;
}

export interface ProjectData {
  id: string;
  number: string;
  total: string;
  accentColor: "lime" | "emerald" | "warm";
  category: string;
  slides: {
    label: string;
    sublabel: string;
  }[];
  caption: {
    tag: string;
    title: string;
    description: string;
  };
  thumbs: {
    title: string;
    titleColor: string;
    description: string;
  }[];
}

export const projects: ProjectData[] = [
  {
    id: "slider-1",
    number: "01",
    total: "03",
    accentColor: "lime",
    category: "FIGMA DESIGN SYSTEM & BRAND IDENTITY",
    slides: [
      {
        label: "01 // ORBIT TELEMETRY",
        sublabel: "01",
      },
      {
        label: "02 // FIGMA TOKENS",
        sublabel: "02",
      },
      {
        label: "03 // FLIGHT PATCHES",
        sublabel: "03",
      },
    ],
    caption: {
      tag: "Brand Identity, Figma UI/UX System",
      title:
        "AETHER — Branding & Figma Design System for Orbital Telemetry",
      description:
        "A fictional brand identity built around deep-space exploration: the logomark reflects elliptical orbital dips, the Figma design system holds the typography, colour tokens and components, and the print work covers embroidered mission patches and launch graphics.",
    },
    thumbs: [
      {
        title: "[ AETHER // 01 ]",
        titleColor: "text-hovs-lime",
        description: "The mission type identifier and logomark lockup.",
      },
      {
        title: "❖ 320+ Tokens",
        titleColor: "text-hovs-emerald",
        description: "Figma Smart-Animate brand widgets and tokens.",
      },
    ],
  },
  {
    id: "slider-2",
    number: "02",
    total: "03",
    accentColor: "emerald",
    category: "PRODUCT DESIGN, BRAND IDENTITY & PACKAGING",
    slides: [
      {
        label: "01 // VISUAL ENGINE",
        sublabel: "01",
      },
      {
        label: "02 // MASCOT VECTOR",
        sublabel: "02",
      },
      {
        label: "03 // BRAND PRINT",
        sublabel: "03",
      },
    ],
    caption: {
      tag: "Brand Identity, Figma Product Design",
      title:
        "KINETIX — Building a Peaceful Oasis Within the Chaos of the Internet",
      description:
        "A fictional product brand designed end to end in Figma: the complete product design, the custom mascot illustration, and an editorial typography pairing — bold display for expressive cards and a refined sans-serif for frictionless reading — plus print postcards and packaging.",
    },
    thumbs: [
      {
        title: "A Better Place.",
        titleColor: "text-hovs-emerald",
        description: "Editorial campaign slogan & print postcard series.",
      },
      {
        title: "The Mind Guy™",
        titleColor: "text-hovs-lime",
        description: "Our beloved vector mascot & enamel pin.",
      },
    ],
  },
  {
    id: "slider-3",
    number: "03",
    total: "03",
    accentColor: "warm",
    category: "GRAPHIC POSTER DESIGN, BRANDING & PACKAGING",
    slides: [
      {
        label: "01 // SWISS POSTERS",
        sublabel: "01",
      },
      {
        label: "02 // PACKAGING SYSTEM",
        sublabel: "02",
      },
      {
        label: "03 // PRINT EDITION",
        sublabel: "03",
      },
    ],
    caption: {
      tag: "Graphic Design, Brand Identity & Packaging",
      title:
        "AD ASTRA & BOTANICA — Graphic Poster Systems & Packaging Identity",
      description:
        "Combining classic Swiss typographic poster design with custom packaging dielines and print-ready artwork. Every headline uses bold display type with archival specifications, and every pack is built on a precise dieline.",
    },
    thumbs: [
      {
        title: "LOS // POSTER",
        titleColor: "text-hovs-warm",
        description: "Limited museum-grade screenprint series.",
      },
      {
        title: "500 PRINTS ↗",
        titleColor: "text-hovs-emerald",
        description: "Foil-stamped packaging & print edition.",
      },
    ],
  },
];

// ── Experience Timeline Roles ──
export interface TimelineRole {
  period: string;
  badge: string;
  badgeStyle: "emerald" | "cream" | "warm";
  title: string;
  description: string;
  dotColor: string;
  hoverBorder: string;
}

export const timelineRoles: TimelineRole[] = [
  {
    period: "2023 — PRESENT",
    badge: "SENIOR FIGMA & BRAND DESIGNER",
    badgeStyle: "emerald",
    title: "Humaira Shaheen — Senior Figma & Brand Designer",
    description:
      "Leading brand identity, logo design and Figma design systems for small brands and studios — from first sketch to a complete brand book, packaging and social media kit.",
    dotColor: "bg-hovs-emerald shadow-[0_0_15px_#00E599]",
    hoverBorder: "hover:border-hovs-emerald",
  },
  {
    period: "2021 — 2023",
    badge: "BRAND & GRAPHIC DESIGNER",
    badgeStyle: "cream",
    title: "Kinetix Studio — Lead Figma Systems & Brand Designer",
    description:
      "Built multi-brand Figma token libraries, logo systems and packaging for growing studios, keeping every brand consistent across print and digital.",
    dotColor: "bg-hovs-lime",
    hoverBorder: "hover:border-hovs-emerald",
  },
  {
    period: "2019 — 2021",
    badge: "GRAPHIC & VISUAL DESIGNER",
    badgeStyle: "warm",
    title:
      "Monolith Press — Brand Identity, Typography & Exhibition Systems",
    description:
      "Created bespoke logomarks, Swiss editorial posters, custom packaging dielines, and digital art direction for cultural and technology brands.",
    dotColor: "bg-hovs-warm",
    hoverBorder: "hover:border-hovs-warm",
  },
];

// ── Mastery Bars ──
export const masteryBars = [
  {
    label: "Figma UI/UX & Design Systems",
    value: 98,
    gradient: "from-hovs-lime to-hovs-emerald",
  },
  {
    label: "Logo & Brand Identity",
    value: 97,
    gradient: "from-hovs-warm to-hovs-lime",
  },
  {
    label: "Graphic Design & Print",
    value: 96,
    gradient: "from-hovs-emerald to-hovs-lime",
  },
  {
    label: "Packaging & Social Media",
    value: 94,
    gradient: "from-hovs-lime to-hovs-warm",
  },
] as const;

// ── Workflow Steps ──
export const workflowSteps = [
  {
    step: "01",
    rightLabel: "STRATEGY & BRAND",
    accentColor: "emerald" as const,
    title: "Discovery & Visual Direction",
    description:
      "Defining brand positioning, Swiss grid architecture, custom typography pairing, and the visual direction.",
    deliverable: "Moodboard & Identity",
    deliverableColor: "text-hovs-emerald",
  },
  {
    step: "02",
    rightLabel: "FIGMA SYSTEMS",
    accentColor: "emerald" as const,
    title: "Figma UI/UX & Prototyping",
    description:
      "Crafting responsive Auto-Layout 5.0 components, Dark/Light variables, and interactive prototypes.",
    deliverable: "Figma Master File",
    deliverableColor: "text-hovs-emerald",
  },
  {
    step: "03",
    rightLabel: "LOGO & BRAND CRAFT",
    accentColor: "warm" as const,
    title: "Logo & Brand Craft",
    description:
      "Drawing the logomark on a grid, building the identity system, packaging dielines and print artwork.",
    deliverable: "Logo & Brand Kit",
    deliverableColor: "text-hovs-warm",
  },
  {
    step: "04",
    rightLabel: "LAUNCH & GUIDELINES",
    accentColor: "emerald" as const,
    title: "Final Files & Brand Book",
    description:
      "Polishing every file, writing the brand guidelines, and handing over print-ready artwork and Figma files.",
    deliverable: "Brand Book ↗",
    deliverableColor: "text-hovs-emerald",
  },
] as const;

// ── Artifacts Archive ──
export const artifacts = [
  {
    title: "JPL // 80",
    titleColor: "text-hovs-lime",
    label: "Artifact 01 • Vector Badge",
    labelColor: "text-hovs-lime",
    description:
      "Commemorative anniversary emblem designed on a radial grid.",
  },
  {
    title: "SNEAKER.01",
    titleColor: "text-hovs-emerald",
    label: "Artifact 02 • Custom Concept",
    labelColor: "text-hovs-emerald",
    description:
      "Bespoke industrial footwear tag & technical blueprint packaging.",
  },
  {
    title: "MACBA // BCN",
    titleColor: "text-hovs-warm",
    label: "Artifact 03 • Book Cover",
    labelColor: "text-hovs-warm",
    description:
      "Exploratory architectural monograph cover with bold display typography.",
  },
  {
    title: "WAVE // OS",
    titleColor: "text-hovs-cream",
    label: "Artifact 04 • Figma UI Kit",
    labelColor: "text-hovs-lime",
    description:
      "Minimalist sound-wave brand pattern, poster and social kit.",
  },
  {
    title: "FOIL // CARD",
    titleColor: "text-hovs-emerald",
    label: "Artifact 05 • Print Identity",
    labelColor: "text-hovs-emerald",
    description:
      "Matte-black cotton business cards with acid-lime edge painting.",
  },
] as const;

// ── Services Bento Pillars ──
export const servicePillars = [
  {
    number: "01",
    accentColor: "emerald" as const,
    badge: "Auto-Layout 5.0",
    title: "Figma UI/UX Design",
    description:
      "Scalable multi-brand design systems, variable token architectures, interactive wireframes, and high-fidelity prototypes.",
    items: [
      "Design Systems & Tokens",
      "Interactive Smart Prototypes",
      "UX Research & Wireframing",
    ],
    hoverBorder: "hover:border-hovs-emerald",
  },
  {
    number: "02",
    accentColor: "warm" as const,
    badge: "Vector & Print",
    title: "Logo & Brand Identity",
    description:
      "Bespoke vector logomarks, memorable brand identities, and unmistakable brand guidelines for companies of every size.",
    items: [
      "Logo & Visual Identity",
      "Brand Guidelines & Books",
      "Company Logo Systems",
    ],
    hoverBorder: "hover:border-hovs-warm",
  },
  {
    number: "03",
    accentColor: "emerald" as const,
    badge: "Vector & Print",
    title: "Graphic Design & Print",
    description:
      "Swiss editorial posters, key art, brochures and print systems with bold typography and archival attention to detail.",
    items: [
      "Editorial Posters & Key Art",
      "Brochures & Print Systems",
      "Business Cards & Stationery",
    ],
    hoverBorder: "hover:border-hovs-emerald",
  },
  {
    number: "04",
    accentColor: "warm" as const,
    badge: "Packaging & Social",
    title: "Packaging & Social Media",
    description:
      "Tactile packaging dielines, foil-stamped boxes, and social media kits that keep a brand consistent everywhere.",
    items: [
      "Packaging Dielines & Boxes",
      "Social Media Kits & Posts",
      "Brand Collateral & Merch",
    ],
    hoverBorder: "hover:border-hovs-warm",
  },
] as const;
