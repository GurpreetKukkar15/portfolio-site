"use client";
import { PLAYER } from "@/config/portfolio";

const EDUCATION = [
  {
    degree:  "MS Computer Science",
    school:  "University of Southern California",
    gpa:     "GPA 3.56 / 4.0",
    period:  "Jan 2025 – Dec 2026",
    courses: ["Database Systems", "Security Systems", "Scientific Computing & Visualization", "Machine Learning for Data Science", "Analysis of Algorithms", "Information Retrieval", "AR / VR / MR"],
  },
  {
    degree:  "BE Computer Engineering",
    school:  "Savitribai Phule Pune University",
    gpa:     "CGPA 8.74 / 10",
    period:  "Aug 2019 – Jul 2023",
    courses: ["Operating Systems", "Computer Networks", "Data Structures & Algorithms"],
  },
];

const BIO = [
  "MSCS student at USC Viterbi, graduating December 2026. Building backend and data systems in Python with PostgreSQL, with project work in concurrency control under concurrent load, high-performance parallel computing in C with OpenMP, and automated testing throughout.",
  "My recent work centers on systems-level problems — a transaction-safe bidding platform sustaining 1.9K req/s with 20/20 invariant-valid trials under 2M bid attempts, and a parallel Monte Carlo pricer achieving 60.25× speedup at 64 threads with 0.94 efficiency on USC CARC.",
  "I also build full-stack AI systems: DocLens brings multi-document RAG with page-level citations to 70+ PDFs; Aura won a prize at LA Tech Week for real-time AR captions and sound alerts on visionOS, running entirely on-device.",
  "Looking for Summer 2026 SDE / ML internships. F-1 with CPT / OPT authorization — no sponsorship needed.",
];

const FOCUS_AREAS = [
  "Concurrent & distributed systems",
  "High-performance computing (HPC)",
  "Full-stack AI / RAG pipelines",
  "Backend APIs & databases",
  "Extended reality (visionOS / Unity MR)",
];

const ACHIEVEMENTS = [
  { text: "Lovable Hackathon", suffix: " — 2nd Place, Software Engineering" },
  { text: "LA Tech Week Hackathon", suffix: " — Prize Winner" },
  { text: "SoLA Robotics, Sola Con 2025", suffix: "" },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-32 px-6 sm:px-12 max-w-5xl mx-auto">
      <div className="rule mb-16" />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">

        {/* Left — bio + education */}
        <div className="lg:col-span-3 space-y-10">
          <p className="label">About</p>

          <div className="space-y-5">
            {BIO.map((p, i) => {
              if (i === 0) return (
                <p key={i} className="serif" style={{
                  fontSize: "clamp(20px, 2.8vw, 26px)", lineHeight: 1.45,
                  color: "var(--text)", marginBottom: "24px",
                }}>
                  {p}
                </p>
              );
              if (i === BIO.length - 1) return (
                <p key={i} style={{ fontSize: "15px", lineHeight: 1.8, color: "var(--accent)", fontWeight: 500 }}>
                  {p}
                </p>
              );
              return (
                <p key={i} style={{ fontSize: "15px", lineHeight: 1.8, color: "var(--dim)", fontWeight: 400 }}>
                  {p}
                </p>
              );
            })}
          </div>

          {/* Education */}
          <div className="pt-4 space-y-8">
            {EDUCATION.map((ed) => (
              <div key={ed.degree} style={{ borderLeft: "2px solid var(--border-hi)", paddingLeft: "20px" }}>
                <div className="flex items-baseline justify-between gap-4 mb-1 flex-wrap">
                  <span className="serif" style={{ fontSize: "19px", color: "var(--text)" }}>{ed.degree}</span>
                  <span style={{ fontSize: "13px", color: "var(--lo)", fontWeight: 400, whiteSpace: "nowrap" }}>
                    {ed.period}
                  </span>
                </div>
                <div style={{ fontSize: "14px", color: "var(--dim)", marginBottom: "4px" }}>
                  {ed.school}
                  <span style={{ color: "var(--lo)", marginLeft: "8px" }}>· {ed.gpa}</span>
                </div>
                <div style={{ fontSize: "12px", color: "var(--lo)", lineHeight: 1.7, letterSpacing: "0.01em" }}>
                  {ed.courses.join(" · ")}
                </div>
              </div>
            ))}
          </div>

          {/* Achievements */}
          <div className="space-y-3">
            {ACHIEVEMENTS.map((a) => (
              <div key={a.text} className="flex items-center gap-3">
                <span style={{
                  width: "6px", height: "6px", borderRadius: "50%",
                  background: "var(--accent)", flexShrink: 0, display: "inline-block",
                }} />
                <span style={{ fontSize: "14px", color: "var(--dim)", fontWeight: 400 }}>
                  {a.text}
                  {a.suffix && <span style={{ fontWeight: 600, color: "var(--text)" }}>{a.suffix}</span>}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — focus areas + channels */}
        <div className="lg:col-span-2 space-y-12">

          {/* Focus areas */}
          <div>
            <p className="label mb-6">Technical Focus</p>
            <div className="space-y-3">
              {FOCUS_AREAS.map((area) => (
                <div key={area} className="flex items-center gap-3">
                  <span style={{
                    width: "4px", height: "4px", borderRadius: "50%",
                    background: "var(--border-hi)", flexShrink: 0, display: "inline-block",
                  }} />
                  <span style={{ fontSize: "14px", color: "var(--dim)", fontWeight: 400 }}>{area}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Channels */}
          <div>
            <p className="label mb-5">Contact</p>
            <div className="space-y-3">
              {[
                { label: "Email",    href: `mailto:${PLAYER.email}`,           val: PLAYER.email          },
                { label: "GitHub",   href: PLAYER.github.primary.url,          val: "GurpreetKukkar15"    },
                { label: "LinkedIn", href: `https://${PLAYER.linkedin}`,       val: "gurpreetkukkar15"    },
              ].map((item) => (
                <div key={item.label} className="flex gap-6">
                  <span className="flex-shrink-0 w-16" style={{ fontSize: "13px", color: "var(--lo)", fontWeight: 400 }}>
                    {item.label}
                  </span>
                  <a
                    href={item.href}
                    target={item.href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noreferrer"
                    className="text-link"
                    style={{ fontSize: "13px", color: "var(--dim)", fontWeight: 500, transition: "color 0.25s" }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--accent)")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--dim)")}
                  >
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
