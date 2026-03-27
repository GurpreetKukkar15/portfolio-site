"use client";
import { useEffect, useRef, useState } from "react";
import { PLAYER } from "@/config/portfolio";

const ATTRS: Record<string, string> = {
  INT: "Intelligence", CRE: "Creativity", END: "Endurance", TW: "Teamwork", SPD: "Ship Speed",
};

const EDUCATION = [
  {
    degree:  "MS Computer Science",
    school:  "University of Southern California",
    period:  "Jan 2025 – Dec 2026",
    courses: ["Analysis of Algorithms", "Data Science & Machine Learning", "Security Systems", "Information Retrieval", "AR/VR/MR"],
  },
  {
    degree:  "BE Computer Engineering",
    school:  "Savitribai Phule Pune University",
    period:  "Aug 2019 – Jul 2023",
    courses: ["Operating Systems", "Computer Networks", "Data Structures & Algorithms"],
  },
];

const BIO_PARAGRAPHS = [
  "MSCS student at University of Southern California, graduating Dec 2026. Focused on full-stack AI systems, machine learning, and extended reality.",
  "I built DocLens, a multi-document RAG system that lets researchers query 70+ PDFs and get per-document answers with citations and cross-document theme synthesis — live and deployed. I also built AlgoVault, a LeetCode tracker with SM-2 spaced repetition and AI-powered pattern suggestions — also deployed and in use.",
  "At LA Tech Week, my team won a prize for Aura, a visionOS app that provides real-time AR captions and environmental sound alerts for the hard of hearing, running entirely on-device.",
  "Looking for Summer 2026 SDE/ML internships. F-1 with CPT/OPT authorization — no sponsorship needed.",
];

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="about" ref={ref} className="py-32 px-6 sm:px-12 max-w-5xl mx-auto">
      <div className="rule mb-16" />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">

        {/* Left — bio */}
        <div className="lg:col-span-3 space-y-10">
          <p className="label">About</p>

          {/* Bio */}
          <div className="space-y-5">
            {BIO_PARAGRAPHS.map((p, i) => {
              if (i === 0) return (
                <p key={i} className="serif" style={{ fontSize: "clamp(22px, 3vw, 28px)", lineHeight: 1.4, color: "var(--text)", marginBottom: "28px" }}>
                  {p}
                </p>
              );
              if (i === BIO_PARAGRAPHS.length - 1) return (
                <p key={i} style={{ fontSize: "16px", lineHeight: 1.8, color: "var(--text)", fontWeight: 600 }}>
                  {p}
                </p>
              );
              return (
                <p key={i} style={{ fontSize: "16px", lineHeight: 1.8, color: "var(--dim)", fontWeight: 400 }}>
                  {p}
                </p>
              );
            })}
          </div>

          {/* Education */}
          <div className="pt-4 space-y-8">
            {EDUCATION.map((ed) => (
              <div key={ed.degree} style={{ borderLeft: "3px solid var(--accent)", paddingLeft: "20px" }}>
                <div className="flex items-baseline justify-between gap-4 mb-1 flex-wrap">
                  <span className="serif" style={{ fontSize: "20px", color: "var(--text)" }}>{ed.degree}</span>
                  <span style={{ fontSize: "14px", color: "#AAA", fontWeight: 400, whiteSpace: "nowrap" }}>
                    {ed.period}
                  </span>
                </div>
                <div style={{ fontSize: "15px", color: "#666", fontWeight: 400, marginBottom: "6px" }}>
                  {ed.school}
                </div>
                <div style={{ fontSize: "13px", color: "#AAA", fontWeight: 400, lineHeight: 1.7, letterSpacing: "0.02em" }}>
                  {ed.courses.join(" · ")}
                </div>
              </div>
            ))}
          </div>

          {/* Achievements */}
          <div className="space-y-3">
            {[
              { text: "Lovable Hackathon", suffix: " — 2nd Place, Software Engineering" },
              { text: "LA Tech Week Hackathon", suffix: " — Prize Winner" },
              { text: "SoLA Robotics, Sola Con 2025", suffix: "" },
            ].map((a) => (
              <div key={a.text} className="flex items-center gap-3">
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "var(--accent)", flexShrink: 0, display: "inline-block" }} />
                <span style={{ fontSize: "15px", color: "#333", fontWeight: 400 }}>
                  {a.text}
                  {a.suffix && <span style={{ fontWeight: 600, color: "var(--text)" }}>{a.suffix}</span>}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — attributes + channels */}
        <div className="lg:col-span-2 space-y-12">

          {/* Attributes */}
          <div>
            <p className="label mb-6">Attributes</p>
            <div className="space-y-7">
              {Object.entries(PLAYER.stats).map(([k, v]) => (
                <div key={k}>
                  <div className="flex justify-between mb-2">
                    <span style={{ fontSize: "15px", color: "#333", fontWeight: 500 }}>{ATTRS[k]}</span>
                    <span style={{ fontSize: "15px", color: "var(--text)", fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>{v}</span>
                  </div>
                  <div className="bar-track">
                    <div className="bar-fill" style={{
                      width: vis ? `${v}%` : "0%",
                      transition: "width 1.2s cubic-bezier(0.4,0,0.2,1)",
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Channels */}
          <div>
            <p className="label mb-5">Channels</p>
            <div className="space-y-3">
              {[
                { label: "Email",    href: `mailto:${PLAYER.email}`,      val: PLAYER.email        },
                { label: "GitHub",   href: PLAYER.github.primary.url,     val: "GurpreetKukkar15"  },
                { label: "LinkedIn", href: `https://${PLAYER.linkedin}`,  val: "gurpreetkukkar15"  },
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <span className="flex-shrink-0 w-16" style={{ fontSize: "14px", color: "#999", fontWeight: 400 }}>{item.label}</span>
                  <a href={item.href}
                    target={item.href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noreferrer"
                    className="text-link"
                    style={{ fontSize: "14px", color: "var(--text)", fontWeight: 500, transition: "color 0.3s" }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--accent)")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text)")}>
                    {item.val}
                  </a>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
