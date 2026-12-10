"use client";
import { useState } from "react";

const EXTERNSHIP = {
  role:    "AI Extern",
  program: "Outamation — Advanced AI-Powered Document Insights and Data Extraction",
  period:  "Mar 2026 – Present",
  summary: "Industry externship building an end-to-end AI document intelligence platform for the mortgage sector — spanning OCR, NLP, RAG pipelines, LLM integration, and a production-ready chatbot interface.",
};

type ModuleStatus = "complete" | "in-progress" | "upcoming";

interface ExternProject {
  num:    string;
  title:  string;
  blurb:  string;
  tech:   string[];
  status: ModuleStatus;
}

const EXTERN_PROJECTS: ExternProject[] = [
  {
    num:    "01",
    title:  "How AI Reads and Understands Mortgage Documents",
    blurb:  "Explored ML, Deep Learning, LLMs, and NLP to understand how AI reads and processes text. Studied Computer Vision and OCR for scanned document extraction, analyzed the mortgage industry's challenges, and worked hands-on with a real mortgage blob file.",
    tech:   ["Machine Learning", "Deep Learning", "LLMs", "NLP", "Computer Vision", "OCR"],
    status: "complete",
  },
  {
    num:    "02",
    title:  "Python for AI-Powered Document Processing",
    blurb:  "Data processing, cleaning, and organization of mortgage documents using Python and Google Colab. Applying image processing techniques to enhance OCR accuracy — building the data pipeline foundation for downstream AI models.",
    tech:   ["Python", "Google Colab", "OpenCV", "PIL / Pillow", "Data Cleaning"],
    status: "in-progress",
  },
  {
    num:    "03",
    title:  "Data Extraction from Documents Using Python",
    blurb:  "Turning digital and scanned PDFs into machine-readable formats using PyMuPDF and pdfplumber. Applying field heuristics — regex patterns, anchor phrases, and layout clues — to reliably identify key mortgage fields.",
    tech:   ["Python", "PyMuPDF", "pdfplumber", "Regex", "Heuristics"],
    status: "upcoming",
  },
  {
    num:    "04",
    title:  "Advanced OCR Comparison & Layout-Aware Extraction",
    blurb:  "Benchmarking Tesseract, PaddleOCR, and EasyOCR on complex mortgage documents. Exploring layout-aware extraction tools and running head-to-head comparisons.",
    tech:   ["Tesseract OCR", "PaddleOCR", "EasyOCR", "OpenCV", "Layout Analysis"],
    status: "upcoming",
  },
  {
    num:    "05",
    title:  "Introduction to Retrieval-Augmented Generation (RAG)",
    blurb:  "Building a RAG pipeline using LlamaIndex that enables AI to surface relevant data from large mortgage document sets — replacing brute-force search with semantically grounded retrieval.",
    tech:   ["Python", "LlamaIndex", "RAG", "Vector Search", "LLMs"],
    status: "upcoming",
  },
  {
    num:    "06",
    title:  "Advanced RAG & Open-Source LLM Experiments",
    blurb:  "Elevating the RAG pipeline with overlapping chunking strategies and metadata-based filtering. Evaluating Mistral and Phi-2 against proprietary options for mortgage document retrieval.",
    tech:   ["LlamaIndex", "Mistral", "Phi-2", "Advanced Chunking", "Metadata Filtering"],
    status: "upcoming",
  },
  {
    num:    "07",
    title:  "Blob Processing, Classification & Routing",
    blurb:  "Designing a system to split massive unstructured mortgage blobs into individual documents, classify each type, and route to the appropriate extraction pipeline.",
    tech:   ["Python", "Document Classification", "Layout Analysis", "Rule-Based ML", "Pipeline Routing"],
    status: "upcoming",
  },
  {
    num:    "08",
    title:  "Gradio Chatbot with RAG Integration",
    blurb:  "Turning the local RAG pipeline into an interactive chatbot using Gradio — enabling users to query mortgage documents through a clean web UI with swappable LLM backends.",
    tech:   ["Gradio", "RAG", "Google Gemini", "Mistral", "Phi-2"],
    status: "upcoming",
  },
  {
    num:    "09",
    title:  "Final Integration, Testing & Evaluation",
    blurb:  "Integrating all components into a complete end-to-end document intelligence system — running the full pipeline on a real mortgage blob from preprocessing and OCR through extraction, RAG retrieval, and user interaction.",
    tech:   ["Python", "Gradio", "LlamaIndex", "OCR", "End-to-End Testing", "Documentation"],
    status: "upcoming",
  },
];

function StatusPip({ status }: { status: ModuleStatus }) {
  if (status === "complete")
    return (
      <span style={{
        fontSize: "11px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase",
        color: "#34d399", background: "rgba(52,211,153,0.1)",
        border: "1px solid rgba(52,211,153,0.2)",
        borderRadius: "5px", padding: "2px 8px", flexShrink: 0,
      }}>
        Complete
      </span>
    );
  if (status === "in-progress")
    return (
      <span style={{
        fontSize: "11px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase",
        color: "#fbbf24", background: "rgba(251,191,36,0.1)",
        border: "1px solid rgba(251,191,36,0.2)",
        borderRadius: "5px", padding: "2px 8px", flexShrink: 0,
      }}>
        In Progress
      </span>
    );
  return (
    <span style={{
      fontSize: "11px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase",
      color: "var(--lo)", background: "rgba(255,255,255,0.03)",
      border: "1px solid var(--border)",
      borderRadius: "5px", padding: "2px 8px", flexShrink: 0,
    }}>
      Upcoming
    </span>
  );
}

export default function ExternshipSection() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const completed = EXTERN_PROJECTS.filter((p) => p.status === "complete").length;
  const inProgress = EXTERN_PROJECTS.filter((p) => p.status === "in-progress").length;

  return (
    <section id="externship" className="py-32 px-6 sm:px-12 max-w-5xl mx-auto">
      <div className="rule mb-16" />

      <div className="flex items-baseline justify-between mb-14">
        <h2 className="subheading">Experience</h2>
        <span className="label">{completed} complete · {inProgress} in progress</span>
      </div>

      {/* Context card */}
      <div
        style={{
          background: "var(--card)",
          border: "1px solid var(--border)",
          borderRadius: "12px",
          padding: "24px 28px",
          marginBottom: "32px",
          borderLeft: "3px solid var(--accent)",
        }}
      >
        <div className="flex items-baseline gap-4 flex-wrap mb-1">
          <span className="serif" style={{ fontSize: "19px", color: "var(--text)" }}>
            {EXTERNSHIP.role}
          </span>
          <span style={{ fontSize: "13px", color: "var(--lo)", fontWeight: 400 }}>
            {EXTERNSHIP.period}
          </span>
        </div>
        <div style={{ fontSize: "14px", color: "var(--accent)", fontWeight: 500, marginBottom: "10px" }}>
          {EXTERNSHIP.program}
        </div>
        <p style={{ fontSize: "14px", color: "var(--dim)", lineHeight: 1.75, maxWidth: "640px" }}>
          {EXTERNSHIP.summary}
        </p>
      </div>

      {/* Module list */}
      <div
        style={{
          background: "var(--card)",
          border: "1px solid var(--border)",
          borderRadius: "12px",
          overflow: "hidden",
        }}
      >
        {EXTERN_PROJECTS.map((proj, i) => {
          const isOpen     = expanded === proj.num;
          const isUpcoming = proj.status === "upcoming";
          return (
            <div
              key={proj.num}
              style={{
                borderTop: i === 0 ? "none" : "1px solid var(--border)",
                opacity: isUpcoming ? 0.45 : 1,
                transition: "opacity 0.3s",
              }}
            >
              <div
                style={{
                  padding: "20px 28px",
                  transition: "background 0.2s",
                  cursor: isUpcoming ? "default" : "pointer",
                }}
                onClick={() => !isUpcoming && setExpanded(isOpen ? null : proj.num)}
                onMouseEnter={(e) => {
                  if (!isUpcoming)
                    (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)";
                }}
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.background = "transparent")
                }
              >
                <div className="flex items-center justify-between gap-6">
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    <span className="num flex-shrink-0 w-5 text-right">{proj.num}</span>
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3
                        className="serif"
                        style={{ fontSize: "clamp(14px, 2vw, 17px)", color: "var(--text)", lineHeight: 1.3 }}
                      >
                        {proj.title}
                      </h3>
                      <StatusPip status={proj.status} />
                    </div>
                  </div>
                  {!isUpcoming && (
                    <span style={{
                      fontSize: "14px", color: "var(--lo)", flexShrink: 0,
                      transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.3s", display: "inline-block",
                    }}>
                      ↓
                    </span>
                  )}
                </div>

                {isOpen && (
                  <div style={{ paddingLeft: "36px", paddingTop: "14px" }}>
                    <p style={{
                      fontSize: "14px", color: "var(--dim)", fontWeight: 400,
                      lineHeight: 1.8, marginBottom: "12px", maxWidth: "680px",
                    }}>
                      {proj.blurb}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {proj.tech.map((t) => (
                        <span
                          key={t}
                          style={{
                            fontSize: "11px", fontWeight: 500,
                            color: "var(--lo)", background: "rgba(255,255,255,0.04)",
                            border: "1px solid var(--border)", borderRadius: "5px",
                            padding: "3px 9px",
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
