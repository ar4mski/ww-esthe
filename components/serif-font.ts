import { Cormorant_Garamond } from "next/font/google";

// Imported only by the components that show stat numbers, not the root layout,
// so the font is preloaded only on those pages. Latin only: the values contain
// no Polish letters.
export const serifFont = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "500",
});
