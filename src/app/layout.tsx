import type { Metadata } from "next";
import { DM_Serif_Display, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { PLAYER } from "@/config/portfolio";

const serif = DM_Serif_Display({
  subsets:  ["latin"],
  weight:   "400",
  style:    ["normal", "italic"],
  variable: "--font-serif",
  display:  "swap",
});

const sans = Instrument_Sans({
  subsets:  ["latin"],
  weight:   ["400", "500", "600"],
  variable: "--font-sans",
  display:  "swap",
});

export const metadata: Metadata = {
  title:       `${PLAYER.name} | Portfolio`,
  description: "MS Computer Science at USC. Full-Stack AI Engineer — DocLens, AlgoVault, Aura.",
  keywords:    ["Gurpreet Kukkar", "Software Engineer", "USC", "AI", "ML", "visionOS", "RAG"],
  openGraph: {
    title:       `${PLAYER.name} | Portfolio`,
    description: "MS CS at USC. Full-Stack & AI Engineer.",
    type:        "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
