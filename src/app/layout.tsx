import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { PLAYER } from "@/config/portfolio";

const sans = Inter({
  subsets:  ["latin"],
  weight:   ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display:  "swap",
});

const mono = JetBrains_Mono({
  subsets:  ["latin"],
  weight:   ["400", "500"],
  variable: "--font-mono",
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
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
