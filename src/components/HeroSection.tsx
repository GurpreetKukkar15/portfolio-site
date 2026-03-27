"use client";
import { useEffect, useState } from "react";
import { PLAYER } from "@/config/portfolio";

export default function HeroSection() {
  const [vis, setVis] = useState(false);
  useEffect(() => { setTimeout(() => setVis(true), 80); }, []);

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col px-6 sm:px-12 max-w-5xl mx-auto pt-28 pb-16"
      style={{ opacity: vis ? 1 : 0, transition: "opacity 0.7s ease" }}
    >
      <div className="flex-1 flex flex-col justify-center">

        {/* Availability badge */}
        {PLAYER.available && (
          <div className="inline-flex items-center gap-2.5 mb-10 self-start"
            style={{
              padding: "6px 16px",
              border: "1px solid rgba(0,0,0,0.08)",
              borderRadius: "99px",
              background: "rgba(0,0,0,0.02)",
            }}>
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--accent)", flexShrink: 0, display: "inline-block" }} />
            <span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--accent)", fontFamily: "var(--font-sans)" }}>
              Available for opportunities
            </span>
          </div>
        )}

        {/* Name */}
        <h1 className="heading mb-2" style={{ letterSpacing: "-0.03em" }}>{PLAYER.name}</h1>

        {/* Role */}
        <p className="serif-italic mb-5" style={{ fontSize: "clamp(17px, 2.2vw, 20px)", color: "#888", fontWeight: 400 }}>
          {PLAYER.class} — Full-Stack &amp; AI Engineer
        </p>

        {/* Bio */}
        <p className="mb-10 max-w-lg" style={{ color: "#666", fontWeight: 400, fontSize: "16px", lineHeight: 1.6 }}>
          MSCS student at USC, graduating Dec 2026. Skilled in full-stack development, AI/ML, and XR —
          with projects in RAG pipelines, LLM integration, and visionOS. Open to Summer 2026 SDE/ML internships.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap items-center gap-4">
          <button
            className="btn"
            onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
          >
            View work
          </button>
          <button
            className="btn-ghost"
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            Get in touch
          </button>
        </div>
      </div>

      {/* Stats bar */}
      <div className="mt-16 pt-10" style={{ borderTop: "1px solid rgba(0,0,0,0.06)" }}>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          <div>
            <div style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#AAA", marginBottom: "6px" }}>Location</div>
            <div style={{ fontSize: "15px", fontWeight: 500, color: "var(--text)" }}>{PLAYER.location}</div>
          </div>
          <div>
            <div style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#AAA", marginBottom: "6px" }}>Graduate</div>
            <div style={{ fontSize: "15px", fontWeight: 500, color: "var(--text)" }}>MS Computer Science</div>
            <div style={{ fontSize: "13px", fontWeight: 400, color: "#999" }}>University of Southern California</div>
            <div style={{ fontSize: "13px", fontWeight: 400, color: "#999" }}>Jan 2025 – Dec 2026</div>
          </div>
          <div>
            <div style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#AAA", marginBottom: "6px" }}>Undergraduate</div>
            <div style={{ fontSize: "15px", fontWeight: 500, color: "var(--text)" }}>BE Computer Engineering</div>
            <div style={{ fontSize: "13px", fontWeight: 400, color: "#999" }}>Pune University</div>
            <div style={{ fontSize: "13px", fontWeight: 400, color: "#999" }}>Aug 2019 – Jul 2023</div>
          </div>
          <div>
            <div style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#AAA", marginBottom: "6px" }}>Status</div>
            <div style={{ fontSize: "15px", fontWeight: 500, color: "var(--text)" }}>
              {PLAYER.available ? "Open to work" : "Engaged"}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
