"use client";

const EDUCATION = [
  {
    degree:  "MS Computer Science",
    school:  "University of Southern California (USC Viterbi)",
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
];

const ACHIEVEMENTS = [
  { award: "Lovable Hackathon",         detail: "2nd Place — Software Engineering" },
  { award: "LA Tech Week Hackathon",    detail: "Prize Winner" },
  { award: "SoLA Robotics, Sola Con",   detail: "Jan 2025" },
];

export default function AboutSection() {
  return (
    <section id="about">
      {/* Section header */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "40px" }}>
        <span style={{ fontFamily: "SF Mono, Fira Code, monospace", fontSize: "13px", color: "var(--accent)", fontWeight: 400 }}>01.</span>
        <h2 style={{ fontSize: "16px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text)" }}>About</h2>
        <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
      </div>

      {/* Bio */}
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "40px" }}>
        {BIO.map((p, i) => (
          <p key={i} style={{ fontSize: "15px", color: "var(--dim)", lineHeight: 1.8, fontWeight: 400 }}>
            {p}
          </p>
        ))}
        <p style={{ fontSize: "15px", color: "var(--accent)", fontWeight: 500, lineHeight: 1.8 }}>
          Looking for Summer 2026 SDE / ML internships. F-1 with CPT / OPT authorization — no sponsorship needed.
        </p>
      </div>

      {/* Education */}
      <div style={{ display: "flex", flexDirection: "column", gap: "24px", marginBottom: "40px" }}>
        {EDUCATION.map((ed) => (
          <div
            key={ed.degree}
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: "10px",
              padding: "20px 24px",
              transition: "border-color 0.25s",
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "var(--accent-border)")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "var(--border)")}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", marginBottom: "4px", flexWrap: "wrap" }}>
              <span style={{ fontSize: "15px", fontWeight: 600, color: "var(--text)" }}>{ed.degree}</span>
              <span style={{ fontSize: "12px", color: "var(--lo)", fontWeight: 400, fontFamily: "SF Mono, Fira Code, monospace", whiteSpace: "nowrap" }}>{ed.period}</span>
            </div>
            <p style={{ fontSize: "13px", color: "var(--accent)", fontWeight: 500, marginBottom: "10px" }}>
              {ed.school} &nbsp;·&nbsp; <span style={{ color: "var(--lo)" }}>{ed.gpa}</span>
            </p>
            <p style={{ fontSize: "12px", color: "var(--lo)", lineHeight: 1.7 }}>
              {ed.courses.join(" · ")}
            </p>
          </div>
        ))}
      </div>

      {/* Achievements */}
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {ACHIEVEMENTS.map((a) => (
          <div key={a.award} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{ color: "var(--accent)", fontSize: "13px", fontFamily: "SF Mono, Fira Code, monospace", flexShrink: 0 }}>▸</span>
            <span style={{ fontSize: "14px", color: "var(--dim)" }}>
              <span style={{ color: "var(--text)", fontWeight: 500 }}>{a.award}</span>
              {" "}— {a.detail}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
