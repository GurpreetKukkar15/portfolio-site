"use client";
import { useEffect } from "react";
import NavBar            from "@/components/NavBar";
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
      method:  "POST",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify({ type: "pageview" }),
    }).catch(() => {});
  }, []);

  return (
    <>
      <NavBar />
      <main style={{
        maxWidth:      "800px",
        margin:        "0 auto",
        padding:       "0 clamp(20px, 5vw, 56px)",
        paddingTop:    "80px",
        display:       "flex",
        flexDirection: "column",
        gap:           "112px",
        paddingBottom: "80px",
      }}>
        <Sidebar />
        <FadeIn><AboutSection /></FadeIn>
        <FadeIn><ExternshipSection /></FadeIn>
        <FadeIn><ProjectsSection /></FadeIn>
        <FadeIn><SkillsSection /></FadeIn>
        <FadeIn><ContactSection /></FadeIn>
      </main>
    </>
  );
}
