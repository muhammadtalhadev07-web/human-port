export type DesignCategory = "Website Design" | "Ads & Campaigns" | "Brand & Social";

export interface DesignItem {
  id: string;
  title: string;
  category: DesignCategory;
  tag: string;
  description: string;
}

export const designItems: DesignItem[] = [
  { id: "crisp", title: "Design Components — UI System", category: "Website Design", tag: "UI Design", description: "A clean UI component system — search, calendar, graphs and cards organised in one light, grid-based design, ready to reuse in the next project." },
  { id: "investing", title: "Investing — Ad Campaign Design", category: "Ads & Campaigns", tag: "Ad Design", description: "A bold ad campaign for a market-news app — dark creative, orange highlights and clear calls to action across every screen size." },
  { id: "memeup", title: "MemeUP — Landing Page Design", category: "Website Design", tag: "Web Design", description: "A playful landing page for a meme-coin presale — big typography, a cartoon mascot and a live countdown in one bright yellow system." },
  { id: "blizzard", title: "Gaming Website — Hero Design", category: "Website Design", tag: "Web Design", description: "A dramatic gaming website hero — huge display type, game artwork and banners for each title in one dark, cinematic design." },
  { id: "record-data", title: "Record Recharge — Website Design", category: "Website Design", tag: "Web Design", description: "A dark, orange-accented website for a customer-data platform — stats, product screens and a strong hero in one system." },
  { id: "record-vehicle", title: "Vehicle Campaign — Poster Design", category: "Ads & Campaigns", tag: "Campaign", description: "A vehicle-data campaign — lifestyle photography, big headlines and callouts across city, beach and home posters." },
  { id: "sasha", title: "Sasha Indigo — Sports Social Design", category: "Brand & Social", tag: "Social Media", description: "A sports social-media design — player profile, next match, latest scores and win statistics in one clean bento layout." },
  { id: "serein", title: "Serein — Product Website Design", category: "Website Design", tag: "Web Design", description: "A calm product website for a nature-sounds device — full-screen photography, soft type and a floating product card." },
  { id: "serenity", title: "Serenity Yoga — Website Design", category: "Website Design", tag: "Web Design", description: "A soft yoga-studio website — classes, instructors, workshops and testimonials in a light lavender system." },
  { id: "sneaker", title: "Sneaker Sale — Social Campaign", category: "Brand & Social", tag: "Social Media", description: "A sneaker sale campaign — bold product shots, discount badges and coupon codes across social-media formats." },
];
