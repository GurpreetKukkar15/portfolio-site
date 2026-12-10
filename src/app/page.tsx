"use client";
import { useEffect } from "react";
import Sidebar           from "@/components/Sidebar";
import AboutSection      from "@/components/AboutSection";
import ExternshipSection from "@/components/ExternshipSection";
import ProjectsSection   from "@/components/ProjectsSection";
import SkillsSection     from "@/components/SkillsSection";
import ContactSection    from "@/components/ContactSection";
import FadeIn            from "@/components/FadeIn";

export default function Home() {
  useEffect(() => {
    fetch("/api/analytics/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "pageview" }),
    }).catch(() => {});
  }, []);

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", minHeight: "100vh" }}>

      {/* ── Desktop: side-by-side | Mobile: stacked ── */}
      <div style={{ display: "flex" }}>

        {/* LEFT – sticky sidebar */}
        <aside style={{
          position:  "sticky",
          top:       0,
          height:    "100vh",
          width:     "45%",
          minWidth:  "340px",
          maxWidth:  "480px",
          flexShrink: 0,
          overflowY: "auto",
          display:   "flex",
          flexDirection: "column",
          padding:   "clamp(40px, 6vh, 96px) clamp(24px, 4vw, 56px)",
        }}>
          <Sidebar />
        </aside>

        {/* RIGHT – scrollable content */}
        <main style={{
          flex:    1,
          minWidth: 0,
          padding: "clamp(40px, 6vh, 96px) clamp(24px, 5vw, 72px)",
          display: "flex",
          flexDirection: "column",
          gap:    "96px",
        }}>
          <FadeIn><AboutSection /></FadeIn>
          <FadeIn><ExternshipSection /></FadeIn>
          <FadeIn><ProjectsSection /></FadeIn>
          <FadeIn><SkillsSection /></FadeIn>
          <FadeIn><ContactSection /></FadeIn>
        </main>

      </div>

      {/* Mobile layout override */}
      <style>{`
        @media (max-width: 1023px) {
          div[style*="display: flex"] { flex-direction: column !important; }
          aside {
            position: relative !important;
            height: auto !important;
            width: 100% !important;
            max-width: 100% !important;
            min-width: 0 !important;
          }
        }
      `}</style>
    </div>
  );
}
