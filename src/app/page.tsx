"use client";
import { useEffect } from "react";
import ParticleField   from "@/components/ParticleField";
import NavBar          from "@/components/NavBar";
import HeroSection     from "@/components/HeroSection";
import AboutSection    from "@/components/AboutSection";
import ProjectsSection    from "@/components/ProjectsSection";
import ExternshipSection  from "@/components/ExternshipSection";
import SkillsSection      from "@/components/SkillsSection";
import ContactSection     from "@/components/ContactSection";
import FadeIn             from "@/components/FadeIn";

export default function Home() {
  useEffect(() => {
    fetch("/api/analytics/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "pageview" }),
    }).catch(() => {});
  }, []);

  return (
    <>
      <ParticleField />
      <NavBar />
      <main>
        <HeroSection />
        <FadeIn><AboutSection /></FadeIn>
        <FadeIn><ExternshipSection /></FadeIn>
        <FadeIn><ProjectsSection /></FadeIn>
        <FadeIn><SkillsSection /></FadeIn>
        <FadeIn><ContactSection /></FadeIn>
      </main>
    </>
  );
}
