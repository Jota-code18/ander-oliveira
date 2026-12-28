import { Cormorant_Garamond, Cormorant_SC, Inter, JetBrains_Mono } from "next/font/google";

export const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

/** Versalete verdadeiro da logo tipográfica (Brand Book § 03). */
export const smallCaps = Cormorant_SC({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-cormorant-sc",
  display: "swap",
});

export const sans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});
