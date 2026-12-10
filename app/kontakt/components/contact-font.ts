import { Montserrat } from "next/font/google";

// Montserrat 400 for the contact channels only, imported here and not in the
// root layout, so only /kontakt loads it. Latin only - no polish letters
export const contactFont = Montserrat({
  variable: "--font-display-regular",
  subsets: ["latin"],
  weight: "400",
});
