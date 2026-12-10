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
      {/* Section header */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "40px" }}>
        <span style={{ fontFamily: "SF Mono, Fira Code, monospace", fontSize: "13px", color: "var(--accent)", fontWeight: 400 }}>02.</span>
        <h2 style={{ fontSize: "16px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text)" }}>Experience</h2>
        <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
      </div>

      {/* Experience card */}
      <div
        style={{
          background: "var(--card)",
          border: "1px solid var(--border)",
          borderRadius: "10px",
          overflow: "hidden",
          transition: "border-color 0.25s",
        }}
        onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "var(--accent-border)")}
        onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "var(--border)")}
      >
        {/* Card header */}
        <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border)", background: "rgba(100,255,218,0.02)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", flexWrap: "wrap" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px", flexWrap: "wrap" }}>
                <span style={{ fontFamily: "var(--font-serif)", fontSize: "18px", fontWeight: 300, color: "var(--text)" }}>{EXP.role}</span>
                <span style={{ fontSize: "14px", color: "var(--accent)", fontWeight: 600 }}>@ {EXP.company}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ fontFamily: "SF Mono, Fira Code, monospace", fontSize: "12px", color: "var(--lo)" }}>{EXP.period}</span>
                <span style={{
                  fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em",
                  color: "var(--accent)", background: "var(--accent-dim)",
                  border: "1px solid var(--accent-border)", borderRadius: "99px",
                  padding: "2px 8px",
                }}>
                  COMPLETE
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Card body */}
        <div style={{ padding: "20px 24px" }}>
          {/* Project label */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
            <span style={{ fontFamily: "SF Mono, Fira Code, monospace", fontSize: "11px", color: "var(--lo)" }}>project</span>
            <span style={{ fontFamily: "SF Mono, Fira Code, monospace", fontSize: "13px", color: "var(--accent)", fontWeight: 600 }}>
              {EXP.project}
            </span>
          </div>

          <p style={{ fontSize: "14px", color: "var(--dim)", lineHeight: 1.8, marginBottom: "20px" }}>
            {EXP.summary}
          </p>

          {/* Bullets */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "20px" }}>
            {BULLETS.map((b, i) => (
              <div key={i} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                <span style={{ color: "var(--accent)", fontFamily: "SF Mono, Fira Code, monospace", fontSize: "12px", flexShrink: 0, marginTop: "3px" }}>▸</span>
                <p style={{ fontSize: "13px", color: "var(--dim)", lineHeight: 1.8, fontWeight: 400 }}>{b}</p>
              </div>
            ))}
          </div>

          {/* Tech */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {TECH.map((t) => (
              <span key={t} style={{
                fontFamily: "SF Mono, Fira Code, monospace",
                fontSize: "11px", color: "var(--accent)",
                background: "var(--accent-dim)",
                border: "1px solid var(--accent-border)",
                borderRadius: "4px", padding: "3px 10px",
              }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
