"use client";

const EXP = {
  role:    "AI Extern",
  company: "Outamation",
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
    <section id="externship">
      <div className="section-title">
        <h2>Experience</h2>
        <div className="rule-line" />
      </div>

      <div
        style={{
          background: "var(--card)",
          border: "1px solid var(--border)",
          borderRadius: "6px",
          overflow: "hidden",
          transition: "border-color 0.2s",
        }}
        onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "var(--accent-border)")}
        onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "var(--border)")}
      >
        {/* Card header */}
        <div style={{
          padding: "20px 24px",
          borderBottom: "1px solid var(--border)",
          display: "flex", justifyContent: "space-between",
          alignItems: "flex-start", flexWrap: "wrap", gap: "10px",
        }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
              <span style={{ fontFamily: "var(--font-serif)", fontWeight: 700, fontSize: "17px", color: "var(--text)" }}>
                {EXP.role}
              </span>
              <span style={{ fontSize: "14px", color: "var(--accent)", fontWeight: 600 }}>
                @ {EXP.company}
              </span>
              <span style={{
                fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em",
                color: "#4ade80", background: "rgba(74,222,128,0.08)",
                border: "1px solid rgba(74,222,128,0.2)",
                borderRadius: "3px", padding: "2px 8px",
              }}>
                COMPLETE
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span style={{ fontFamily: "SF Mono, Fira Code, monospace", fontSize: "12px", color: "var(--lo)" }}>
                {EXP.period}
              </span>
              <span style={{ fontSize: "12px", color: "var(--lo)" }}>
                Project: <span style={{ color: "var(--accent)", fontWeight: 600 }}>{EXP.project}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: "20px 24px" }}>
          <p style={{ fontSize: "14px", color: "var(--dim)", lineHeight: 1.8, marginBottom: "18px" }}>
            {EXP.summary}
          </p>

          <ul style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "18px", listStyle: "none", padding: 0 }}>
            {BULLETS.map((b, i) => (
              <li key={i} style={{ display: "flex", gap: "10px" }}>
                <span style={{ color: "var(--accent)", flexShrink: 0, marginTop: "1px", fontSize: "14px" }}>›</span>
                <span style={{ fontSize: "13px", color: "var(--dim)", lineHeight: 1.8 }}>{b}</span>
              </li>
            ))}
          </ul>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "7px" }}>
            {TECH.map((t) => <span key={t} className="tech-pill">{t}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
