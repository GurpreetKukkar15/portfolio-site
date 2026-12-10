"use client";
import { useEffect, useState } from "react";
import { PLAYER } from "@/config/portfolio";

const STATS = [
  {
    label: "Location",
    primary: "Los Angeles, CA",
  },
  {
    label: "Graduate",
    primary: "MS Computer Science",
    secondary: "USC Viterbi · GPA 3.56 / 4.0",
    tertiary:  "Jan 2025 – Dec 2026",
  },
  {
    label: "Undergraduate",
    primary: "BE Computer Engineering",
    secondary: "Pune University · CGPA 8.74 / 10",
    tertiary:  "Aug 2019 – Jul 2023",
  },
  {
    label: "Status",
    primary: "Open to Internships",
    secondary: "F-1 · CPT / OPT eligible",
  },
];

export default function HeroSection() {
  const [vis, setVis] = useState(false);
  useEffect(() => { setTimeout(() => setVis(true), 80); }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col px-6 sm:px-12 max-w-5xl mx-auto pt-28 pb-16"
      style={{ opacity: vis ? 1 : 0, transition: "opacity 0.7s ease" }}
    >
      {/* Subtle glow */}
      <div className="hero-glow" />

      <div className="relative flex-1 flex flex-col justify-center">

        {/* Availability badge */}
        {PLAYER.available && (
          <div
            className="inline-flex items-center gap-2 mb-10 self-start"
            style={{
              padding: "5px 14px",
              border: "1px solid var(--accent-border)",
              borderRadius: "99px",
              background: "var(--accent-dim)",
            }}
          >
            <span style={{
              width: "6px", height: "6px", borderRadius: "50%",
              background: "var(--accent)", flexShrink: 0, display: "inline-block",
            }} />
            <span style={{
              fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em",
              textTransform: "uppercase", color: "var(--accent)",
              fontFamily: "var(--font-sans)",
            }}>
              Available for opportunities
            </span>
          </div>
        )}

        {/* Name */}
        <h1 className="heading mb-2">{PLAYER.name}</h1>

        {/* Role */}
        <p
          className="serif-italic mb-6"
          style={{ fontSize: "clamp(17px, 2.2vw, 21px)", color: "var(--dim)", fontWeight: 400 }}
        >
          Software Engineer — Backend · Systems · AI/ML
        </p>

        {/* Bio */}
        <p
          className="mb-10 max-w-xl"
          style={{ color: "var(--dim)", fontWeight: 400, fontSize: "16px", lineHeight: 1.75 }}
        >
          MSCS student at USC Viterbi, graduating Dec 2026. Building backend and
          data systems in Python with PostgreSQL, with deep work in concurrency
          control, high-performance parallel computing in C with OpenMP, full-stack
          AI pipelines, and rigorous automated testing.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap items-center gap-4">
          <button
            className="btn"
            onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
          >
            View Work
          </button>
          <button
            className="btn-ghost"
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            Get in Touch
          </button>
        </div>
      </div>

      {/* Stats bar */}
      <div
        className="relative mt-16 pt-10 grid grid-cols-2 sm:grid-cols-4 gap-8"
        style={{ borderTop: "1px solid var(--border)" }}
      >
        {STATS.map((s) => (
          <div key={s.label}>
            <div style={{
              fontSize: "11px", fontWeight: 600, letterSpacing: "0.12em",
              textTransform: "uppercase", color: "var(--lo)", marginBottom: "6px",
            }}>
              {s.label}
            </div>
            <div style={{ fontSize: "14px", fontWeight: 500, color: "var(--text)" }}>
              {s.primary}
            </div>
            {s.secondary && (
              <div style={{ fontSize: "12px", fontWeight: 400, color: "var(--lo)", marginTop: "2px" }}>
                {s.secondary}
              </div>
            )}
            {s.tertiary && (
              <div style={{ fontSize: "12px", fontWeight: 400, color: "var(--lo)" }}>
                {s.tertiary}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
