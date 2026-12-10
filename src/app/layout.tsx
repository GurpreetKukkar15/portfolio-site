import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { PLAYER } from "@/config/portfolio";

// Plus Jakarta Sans — bold geometric sans used for headings (GS-style)
const heading = Plus_Jakarta_Sans({
  subsets:  ["latin"],
  weight:   ["600", "700", "800"],
  variable: "--font-serif",   // reuse --font-serif variable for headings
  display:  "swap",
});

// Inter — clean body text
const sans = Inter({
  subsets:  ["latin"],
  weight:   ["400", "500", "600"],
  variable: "--font-sans",
  display:  "swap",
});

export const metadata: Metadata = {
  title:       `${PLAYER.name} | Software Engineer`,
  description: "MS CS at USC Viterbi (Dec 2026). Backend & AI engineer — PostgreSQL concurrency, C/OpenMP HPC, full-stack AI pipelines. Open to Summer 2026 internships.",
  keywords:    ["Gurpreet Kukkar", "Software Engineer", "USC", "Backend", "AI", "ML", "HPC", "PostgreSQL", "OpenMP"],
  openGraph: {
    title:       `${PLAYER.name} | Software Engineer`,
    description: "MSCS at USC. Backend, ML, and systems engineer.",
    type:        "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${heading.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
