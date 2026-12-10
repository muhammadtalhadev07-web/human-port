import { Instrument_Serif, Space_Grotesk } from "next/font/google";

/* Hero display pairing: Space Grotesk carries the bold designer
   headline, Instrument Serif italic gives one word its editorial,
   hand-set contrast. Body copy stays on Inter Tight. */
export const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});
