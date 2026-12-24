export type DesignCategory = "Website Design" | "Ads & Campaigns" | "Brand & Social";

export interface DesignItem {
  id: string;
  title: string;
  category: DesignCategory;
  tag: string;
  tags: string[];
  description: string;
}

export const designItems: DesignItem[] = [
  {
    id: "crisp",
    title: "Design Components — UI System",
    category: "Website Design",
    tag: "UI Design",
    tags: ["UI Design", "Design System", "Components", "Dashboard UI"],
    description:
      "A clean UI component system — search, calendar, graphs and cards organised in one light, grid-based design, ready to reuse in the next project. Every element follows the same spacing, colour and type rules, so new screens can be built quickly and still feel like one product.",
  },
  {
    id: "investing",
    title: "Investing — Ad Campaign Design",
    category: "Ads & Campaigns",
    tag: "Ad Design",
    tags: ["Ad Design", "Campaign", "Fintech", "Social Ads"],
    description:
      "A bold ad campaign for a market-news app — dark creative, orange highlights and clear calls to action across every screen size. The layout keeps the headline, chart and download button readable at a glance, whether the ad runs on a phone, a story or a desktop banner.",
  },
  {
    id: "memeup",
    title: "MemeUP — Landing Page Design",
    category: "Website Design",
    tag: "Web Design",
    tags: ["Web Design", "Landing Page", "Crypto", "Branding"],
    description:
      "A playful landing page for a meme-coin presale — big typography, a cartoon mascot and a live countdown in one bright yellow system. Bold shapes and meme imagery keep the energy high, while the presale panel stays clear and easy to act on.",
  },
  {
    id: "blizzard",
    title: "Gaming Website — Hero Design",
    category: "Website Design",
    tag: "Web Design",
    tags: ["Web Design", "Gaming", "Hero Section", "Dark UI"],
    description:
      "A dramatic gaming website hero — huge display type, game artwork and banners for each title in one dark, cinematic design. Layered artwork and strong contrast give it the feel of a game launcher, with clear paths into every title.",
  },
  {
    id: "record-data",
    title: "Record Recharge — Website Design",
    category: "Website Design",
    tag: "Web Design",
    tags: ["Web Design", "SaaS", "Data Platform", "Dark UI"],
    description:
      "A dark, orange-accented website for a customer-data platform — stats, product screens and a strong hero in one system. Numbers and product views do the talking, with one accent colour guiding the eye to the key actions.",
  },
  {
    id: "record-vehicle",
    title: "Vehicle Campaign — Poster Design",
    category: "Ads & Campaigns",
    tag: "Campaign",
    tags: ["Campaign", "Poster Design", "Automotive", "Print & Social"],
    description:
      "A vehicle-data campaign — lifestyle photography, big headlines and callouts across city, beach and home posters. One message carries across every scene, so the campaign stays recognisable wherever it appears.",
  },
  {
    id: "sasha",
    title: "Sasha Indigo — Sports Social Design",
    category: "Brand & Social",
    tag: "Social Media",
    tags: ["Social Media", "Sports Design", "Bento Layout", "Brand Identity"],
    description:
      "A sports social-media design — player profile, next match, latest scores and win statistics in one clean bento layout. Each tile holds one fact, so fans get the full story in a single glance and the set works across posts and stories.",
  },
  {
    id: "serein",
    title: "Serein — Product Website Design",
    category: "Website Design",
    tag: "Web Design",
    tags: ["Web Design", "Product Design", "E-commerce", "Minimal UI"],
    description:
      "A calm product website for a nature-sounds device — full-screen photography, soft type and a floating product card. Plenty of breathing room and a quiet colour palette match the product itself: restful, simple and premium.",
  },
  {
    id: "serenity",
    title: "Serenity Yoga — Website Design",
    category: "Website Design",
    tag: "Web Design",
    tags: ["Web Design", "Wellness", "Booking UI", "Soft UI"],
    description:
      "A soft yoga-studio website — classes, instructors, workshops and testimonials in a light lavender system. Gentle curves and calm photography set the mood, while class cards and booking details stay easy to scan.",
  },
  {
    id: "sneaker",
    title: "Sneaker Sale — Social Campaign",
    category: "Brand & Social",
    tag: "Social Media",
    tags: ["Social Media", "Sale Campaign", "Fashion", "Ad Creative"],
    description:
      "A sneaker sale campaign — bold product shots, discount badges and coupon codes across social-media formats. Big prices and strong product angles stop the scroll, and every format keeps the offer front and centre.",
  },
  {
    id: "flova",
    title: "Flova — Food Brand Campaign",
    category: "Brand & Social",
    tag: "Brand Identity",
    tags: ["Brand Identity", "Food Branding", "Packaging", "Social Campaign"],
    description:
      "A loud, retro food-brand campaign — bold yellow type, red and green grids, mascot packaging and sandwich photography across five visuals. One strong system carries from the takeaway bag and cup to posters and social posts, so the brand is recognisable at any size.",
  },
  {
    id: "polosphere",
    title: "PoloSphere — Website Design",
    category: "Website Design",
    tag: "Web Design",
    tags: ["Web Design", "Sports Website", "Editorial Layout", "Community"],
    description:
      "A dramatic polo community website — huge yellow display type over black-and-white photography, scattered photo cards and clear join actions. The editorial layout gives a heritage sport a modern, energetic feel without losing its elegance.",
  },
  {
    id: "burgee",
    title: "Burgee — Burger Website Design",
    category: "Website Design",
    tag: "Web Design",
    tags: ["Web Design", "Food Website", "Bold Typography", "E-commerce"],
    description:
      "A bold burger website — giant brown typography behind a stacked burger, warm cream and yellow sections and big appetite-led imagery. Menu and order actions stay one tap away while the food does the selling.",
  },
  {
    id: "brickhouse",
    title: "Brickhouse Nutrition — Social Campaign",
    category: "Ads & Campaigns",
    tag: "Ad Design",
    tags: ["Ad Design", "Social Media", "Health & Wellness", "Story Design"],
    description:
      "A wellness social campaign built around a phone story — fresh green gradients, product photography with water and fruit, and a clear benefits message. Trust badges and a simple call to action keep the offer easy to understand in seconds.",
  },
  {
    id: "chroi",
    title: "Chroi Bakery — Social Media Design",
    category: "Brand & Social",
    tag: "Social Media",
    tags: ["Social Media", "Bakery Branding", "Instagram Grid", "Food Design"],
    description:
      "A warm bakery social-media set — croissant photography, cream and red tiles, playful logo patterns and testimonial cards in one nine-tile grid. Every post works alone, and together they form a feed that feels handmade and consistent.",
  },
  {
    id: "creatine",
    title: "Creatine Gummies — Social Campaign",
    category: "Brand & Social",
    tag: "Social Media",
    tags: ["Social Media", "Fitness Brand", "Product Campaign", "Ad Creative"],
    description:
      "A fitness product social campaign — athlete photography, clean serif headlines and product shots across a full set of posts. Each tile answers one question about the product, building trust while keeping the brand look consistent.",
  },
];
