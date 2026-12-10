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
    <div className="min-h-screen" style={{ maxWidth: "1280px", margin: "0 auto" }}>
      <div className="lg:flex">

        {/* ── Sticky sidebar (desktop only) ───── */}
        <aside className="lg:sticky lg:top-0 lg:h-screen lg:w-[480px] lg:flex-shrink-0 lg:flex lg:flex-col lg:justify-between px-6 pt-16 pb-10 lg:px-16 lg:py-24">
          <Sidebar />
        </aside>

        {/* ── Scrollable right column ──────────── */}
        <main className="flex-1 px-6 pb-24 lg:px-16 lg:py-24 space-y-32">
          <FadeIn><AboutSection /></FadeIn>
          <FadeIn><ExternshipSection /></FadeIn>
          <FadeIn><ProjectsSection /></FadeIn>
          <FadeIn><SkillsSection /></FadeIn>
          <FadeIn><ContactSection /></FadeIn>
        </main>

      </div>
    </div>
  );
}
