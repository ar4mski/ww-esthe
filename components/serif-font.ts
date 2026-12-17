import { Cormorant_Garamond } from "next/font/google";

// Imported only by the components that show stat numbers, not the root layout,
// so the font is preloaded only on those pages. latin-ext covers the Polish
// letters in values such as "10+ szkoleń".
export const serifFont = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin", "latin-ext"],
  weight: "500",
});
