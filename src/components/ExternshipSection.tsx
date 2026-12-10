"use client";

const EXPERIENCE = {
  role:    "AI Extern",
  company: "Outamation",
  program: "Advanced AI-Powered Document Insights and Data Extraction",
  period:  "Mar 2026 – Dec 2026",
  project: "MortgageLens",
  summary: "End-to-end document-intelligence pipeline that processes five mortgage document types from bundled PDFs — spanning OCR, structured extraction, LLM-based reasoning, hybrid retrieval, and a two-agent evaluation framework.",
};

const BULLETS = [
  "Built MortgageLens processing five mortgage document types from bundled PDFs: PyMuPDF dictionary-mode extraction preserving word positions, Y-coordinate-based table-row reconstruction, and LLM-based entity extraction with fee-sheet citations.",
  "Routed pages through LLaMA 3.1-8B for classification vs LLaMA 3.3-70B for reasoning via API based on complexity; hybrid retrieval combining dense search and BM25 fused with reciprocal rank fusion.",
  "Designed a two-agent evaluation framework on top of a LangSmith baseline — created metrics to score LLM outputs on groundedness, completeness, and actionability; tested 50+ prompt variants.",
];

const TECH = [
  "Python", "PyMuPDF", "LLaMA 3.1-8B", "LLaMA 3.3-70B",
  "BM25", "Dense Search", "Reciprocal Rank Fusion",
  "LangSmith", "RAG", "OCR", "LlamaIndex",
];

export default function ExternshipSection() {
  return (
    <section id="externship" className="py-32 px-6 sm:px-12 max-w-5xl mx-auto">
      <div className="rule mb-16" />

      <div className="flex items-baseline justify-between mb-14">
        <h2 className="subheading">Experience</h2>
        <span
          style={{
            fontSize: "11px", fontWeight: 600, letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#34d399", background: "rgba(52,211,153,0.1)",
            border: "1px solid rgba(52,211,153,0.25)",
            borderRadius: "99px", padding: "3px 12px",
          }}
        >
          Complete
        </span>
      </div>

      {/* Experience card */}
      <div
        style={{
          background: "var(--card)",
          border: "1px solid var(--border)",
          borderRadius: "14px",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "28px 32px 24px",
            borderBottom: "1px solid var(--border)",
            background: "rgba(34,211,238,0.03)",
          }}
        >
          <div className="flex items-start justify-between gap-6 flex-wrap">
            <div>
              <div className="flex items-center gap-3 mb-1 flex-wrap">
                <span
                  className="serif"
                  style={{ fontSize: "clamp(18px, 2.5vw, 24px)", color: "var(--text)" }}
                >
                  {EXPERIENCE.role}
                </span>
                <span style={{ fontSize: "14px", color: "var(--accent)", fontWeight: 600 }}>
                  @ {EXPERIENCE.company}
                </span>
              </div>
              <p style={{ fontSize: "13px", color: "var(--lo)", fontWeight: 400 }}>
                {EXPERIENCE.program}
              </p>
            </div>
            <span style={{ fontSize: "13px", color: "var(--lo)", fontWeight: 400, whiteSpace: "nowrap" }}>
              {EXPERIENCE.period}
            </span>
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: "28px 32px" }}>

          {/* Project label */}
          <div className="flex items-center gap-3 mb-5">
            <span className="label">Project</span>
            <span
              style={{
                fontSize: "13px", fontWeight: 700, letterSpacing: "0.02em",
                color: "var(--accent)",
              }}
            >
              {EXPERIENCE.project}
            </span>
          </div>

          {/* Summary */}
          <p style={{ fontSize: "15px", color: "var(--dim)", lineHeight: 1.75, marginBottom: "24px", maxWidth: "700px" }}>
            {EXPERIENCE.summary}
          </p>

          {/* Bullets */}
          <div className="space-y-4 mb-8">
            {BULLETS.map((b, i) => (
              <div key={i} className="flex gap-4">
                <span
                  style={{
                    width: "5px", height: "5px", borderRadius: "50%",
                    background: "var(--accent)", flexShrink: 0,
                    display: "inline-block", marginTop: "9px",
                  }}
                />
                <p style={{ fontSize: "14px", color: "var(--dim)", lineHeight: 1.8, fontWeight: 400 }}>
                  {b}
                </p>
              </div>
            ))}
          </div>

          {/* Tech tags */}
          <div>
            <p className="label mb-3">Stack</p>
            <div className="flex flex-wrap gap-2">
              {TECH.map((t) => (
                <span
                  key={t}
                  style={{
                    fontSize: "12px", fontWeight: 500,
                    color: "var(--lo)", background: "rgba(255,255,255,0.03)",
                    border: "1px solid var(--border)", borderRadius: "6px",
                    padding: "4px 10px",
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
