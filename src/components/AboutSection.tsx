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
  "Recent work: a transaction-safe bidding platform sustaining 1.9K req/s with 20/20 invariant-valid trials under 2M bid attempts; a parallel Monte Carlo pricer achieving 60.25× speedup at 64 threads with 0.94 efficiency on USC CARC.",
  "Also building full-stack AI systems — DocLens brings multi-document RAG with page-level citations to 70+ PDFs; Aura won a prize at LA Tech Week for real-time AR captions on visionOS, running entirely on-device.",
];

const ACHIEVEMENTS = [
  { award: "Lovable Hackathon",       detail: "2nd Place, Software Engineering" },
  { award: "LA Tech Week Hackathon",  detail: "Prize Winner" },
  { award: "SoLA Robotics, Sola Con", detail: "Jan 2025" },
];

export default function AboutSection() {
  return (
    <section id="about">
      <div className="section-title">
        <h2>About</h2>
        <div className="rule-line" />
      </div>

      {/* Bio */}
      <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginBottom: "36px" }}>
        {BIO.map((p, i) => (
          <p key={i} style={{ fontSize: "15px", color: "var(--dim)", lineHeight: 1.8 }}>
            {p}
          </p>
        ))}
        <p style={{ fontSize: "15px", color: "var(--accent)", fontWeight: 500, lineHeight: 1.8 }}>
          Seeking Summer 2026 SDE / ML internships. F-1 · CPT / OPT eligible — no sponsorship required.
        </p>
      </div>

      {/* Education */}
      <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "36px" }}>
        {EDUCATION.map((ed) => (
          <div
            key={ed.degree}
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: "6px",
              padding: "20px 24px",
              transition: "border-color 0.2s",
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "var(--accent-border)")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "var(--border)")}
          >
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", marginBottom: "4px" }}>
              <span style={{ fontFamily: "var(--font-serif)", fontWeight: 700, fontSize: "15px", color: "var(--text)" }}>
                {ed.degree}
              </span>
              <span style={{ fontSize: "12px", color: "var(--lo)", fontFamily: "SF Mono, Fira Code, monospace" }}>
                {ed.period}
              </span>
            </div>
            <p style={{ fontSize: "13px", color: "var(--accent)", fontWeight: 500, marginBottom: "8px" }}>
              {ed.school}&nbsp;&nbsp;·&nbsp;&nbsp;<span style={{ color: "var(--lo)" }}>{ed.gpa}</span>
            </p>
            <p style={{ fontSize: "12px", color: "var(--lo)", lineHeight: 1.7 }}>
              {ed.courses.join(" · ")}
            </p>
          </div>
        ))}
      </div>

      {/* Achievements */}
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {ACHIEVEMENTS.map((a) => (
          <div key={a.award} style={{ display: "flex", gap: "14px", alignItems: "baseline" }}>
            <span style={{ color: "var(--accent)", flexShrink: 0, fontSize: "13px" }}>—</span>
            <span style={{ fontSize: "14px", color: "var(--dim)" }}>
              <span style={{ color: "var(--text)", fontWeight: 600 }}>{a.award}</span>
              &nbsp;&nbsp;{a.detail}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
