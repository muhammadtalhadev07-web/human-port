import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import { ThemeProvider } from "@/providers/ThemeProvider";
import CustomCursor from "@/components/ui/CustomCursor";
import "./globals.css";

/* Single font family for everything, as in the reference layout. */
const sosa = Inter_Tight({
  variable: "--font-sosa",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Humaira Shaheen — Figma & Graphic Designer | Brand Identity & Logo Design",
  description:
    "Humaira Shaheen is a Figma & graphic designer crafting brand identities, company logos, packaging, print and social media design — from Figma design systems to complete brand books.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sosa.variable} scroll-smooth`} suppressHydrationWarning>
      <body className="antialiased">
        <CustomCursor />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
