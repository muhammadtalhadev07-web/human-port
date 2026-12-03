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
    accentColor: "warm",
    category: "LUXURY SKINCARE • BRAND IDENTITY & LOGO",
    slides: [
      {
        label: "01 // LOGO",
        sublabel: "01",
      },
      {
        label: "02 // FIGMA SYSTEM",
        sublabel: "02",
      },
      {
        label: "03 // BRAND IN USE",
        sublabel: "03",
      },
    ],
    caption: {
      tag: "Brand Identity, Logo Design & Packaging",
      title: "NOOR — Luxury Skincare Brand Identity",
      description:
        "A fictional luxury skincare brand, designed from the first sketch: a soft, glowing logomark, a warm Figma colour and type system, and packaging that feels calm and premium on the shelf — jars, boxes and labels, all in one identity.",
    },
    thumbs: [
      {
        title: "[ NOOR // 01 ]",
        titleColor: "text-hovs-coral",
        description: "The NOOR logomark — a glowing drop drawn on a grid.",
      },
      {
        title: "❖ Figma System",
        titleColor: "text-hovs-violet",
        description: "Colour tokens, type scale and Figma components.",
      },
    ],
  },
  {
    id: "slider-2",
    number: "02",
    total: "03",
    accentColor: "emerald",
    category: "FIGMA UI/UX • BRAND IDENTITY & MASCOT",
    slides: [
      {
        label: "01 // LOGO",
        sublabel: "01",
      },
      {
        label: "02 // FIGMA SYSTEM",
        sublabel: "02",
      },
      {
        label: "03 // BRAND IN USE",
        sublabel: "03",
      },
    ],
    caption: {
      tag: "Brand Identity, Figma Product Design",
      title:
        "KINETIX — Figma UI/UX for a Calm Reading App",
      description:
        "A fictional calm reading app, designed end to end in Figma: the app screens and components, the custom mascot illustration, and an editorial typography pairing — bold display for expressive cards and a refined sans-serif for easy reading — plus the mascot poster and print postcards.",
    },
    thumbs: [
      {
        title: "A Better Place.",
        titleColor: "text-hovs-emerald",
        description: "Editorial campaign slogan & print postcard series.",
      },
      {
        title: "The Mind Guy™",
        titleColor: "text-hovs-violet",
        description: "Hand-drawn vector mascot, poster & enamel pin.",
      },
    ],
  },
  {
    id: "slider-3",
    number: "03",
    total: "03",
    accentColor: "lime",
    category: "PACKAGING • POSTER SYSTEM & BRAND IDENTITY",
    slides: [
      {
        label: "01 // LOGO",
        sublabel: "01",
      },
      {
        label: "02 // FIGMA SYSTEM",
        sublabel: "02",
      },
      {
        label: "03 // BRAND IN USE",
        sublabel: "03",
      },
    ],
    caption: {
      tag: "Graphic Design, Brand Identity & Packaging",
      title: "BOTANICA — Packaging & Poster System",
      description:
        "A fictional botanical brand: a leaf logomark, a fresh Figma colour and type system, and a full packaging dieline — foil-stamped boxes, embossed sleeves and a Swiss poster series, all printed on archival paper.",
    },
    thumbs: [
      {
        title: "B™ // LOGO",
        titleColor: "text-hovs-lime",
        description: "The BOTANICA leaf logomark and lockup.",
      },
      {
        title: "500 PRINTS ↗",
        titleColor: "text-hovs-emerald",
        description: "Foil-stamped packaging & poster edition.",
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
    dotColor: "bg-hovs-emerald shadow-[0_0_15px_#FF5C38]",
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
    gradient: "from-hovs-coral to-hovs-violet",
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
