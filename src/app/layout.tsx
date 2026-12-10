import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { PLAYER } from "@/config/portfolio";

const serif = Fraunces({
  subsets:  ["latin"],
  axes:     ["opsz"],
  style:    ["normal", "italic"],
  variable: "--font-serif",
  display:  "swap",
});

const sans = Inter({
  subsets:  ["latin"],
  weight:   ["400", "500", "600", "700"],
  variable: "--font-sans",
  display:  "swap",
});

export const metadata: Metadata = {
  title:       `${PLAYER.name} | Software Engineer`,
  description: "MS CS at USC Viterbi (Dec 2026). Backend & AI engineer — PostgreSQL concurrency, C/OpenMP HPC, full-stack AI pipelines. Open to Summer 2026 internships.",
  keywords:    ["Gurpreet Kukkar", "Software Engineer", "USC", "Backend", "AI", "ML", "HPC", "PostgreSQL", "OpenMP", "RAG"],
  openGraph: {
    title:       `${PLAYER.name} | Software Engineer`,
    description: "MSCS at USC. Backend, ML, and systems engineer.",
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
