"use client";
import { useState } from "react";

const EXTERNSHIP = {
  role:     "AI Extern",
  program:  "Outamation Advanced AI-Powered Document Insights and Data Extraction Externship",
  period:   "Mar 2026 – Present",
  summary:
    "An industry externship building an end-to-end AI document intelligence platform for the mortgage sector — spanning OCR, NLP, RAG pipelines, LLM integration, and a production-ready chatbot interface.",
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
    blurb:
      "Explored ML, Deep Learning, LLMs, and NLP to understand how AI reads and processes text. Studied Computer Vision and OCR for scanned document extraction, analyzed the mortgage industry's challenges, and worked hands-on with a real mortgage blob file — examining how AI models handle both structured and unstructured data.",
    tech:   ["Machine Learning", "Deep Learning", "LLMs", "NLP", "Computer Vision", "OCR"],
    status: "complete",
  },
  {
    num:    "02",
    title:  "Python for AI-Powered Document Processing",
    blurb:
      "Learning data processing, cleaning, and organization of mortgage documents using Python and Google Colab. Diving into data preparation techniques to clean and standardize information, then applying image processing to enhance OCR accuracy — building the data pipeline foundation for downstream AI models.",
    tech:   ["Python", "Google Colab", "OpenCV", "PIL / Pillow", "Data Cleaning"],
    status: "in-progress",
  },
  {
    num:    "03",
    title:  "Data Extraction from Documents Using Python",
    blurb:
      "Turning digital and scanned PDFs into machine-readable formats using PyMuPDF and pdfplumber. Applying field heuristics — regex patterns, anchor phrases, and layout clues — to reliably identify key mortgage fields such as borrower name, salary, and loan amount across multi-page files.",
    tech:   ["Python", "PyMuPDF", "pdfplumber", "Regex", "Heuristics"],
    status: "upcoming",
  },
  {
    num:    "04",
    title:  "Advanced OCR Comparison & Layout-Aware Extraction",
    blurb:
      "Benchmarking Tesseract, PaddleOCR, and EasyOCR on complex mortgage documents. Exploring layout-aware extraction tools that preserve formatting and structure, then running head-to-head comparisons and recommending the most effective engine for real-world automation based on accuracy and business requirements.",
    tech:   ["Tesseract OCR", "PaddleOCR", "EasyOCR", "OpenCV", "Layout Analysis"],
    status: "upcoming",
  },
  {
    num:    "05",
    title:  "Introduction to Retrieval-Augmented Generation (RAG)",
    blurb:
      "Building a Retrieval-Augmented Generation pipeline using LlamaIndex that enables AI to quickly surface relevant data from large mortgage document sets — replacing brute-force search with semantically grounded retrieval.",
    tech:   ["Python", "LlamaIndex", "RAG", "Vector Search", "LLMs"],
    status: "upcoming",
  },
  {
    num:    "06",
    title:  "Advanced RAG & Open-Source LLM Experiments",
    blurb:
      "Elevating the RAG pipeline with overlapping chunking strategies and metadata-based filtering for more contextually accurate retrieval. Evaluating open-source models — Mistral and Phi-2 — against proprietary options, fine-tuning the pipeline for mortgage documents based on retrieval accuracy and model efficiency.",
    tech:   ["LlamaIndex", "Mistral", "Phi-2", "Advanced Chunking", "Metadata Filtering"],
    status: "upcoming",
  },
  {
    num:    "07",
    title:  "Blob Processing, Classification & Routing",
    blurb:
      "Designing a system to split massive unstructured mortgage blobs into individual documents, classify each type (pay slips, IDs, contracts), and route them to the appropriate extraction pipeline — combining layout-based clues, rule-based logic, and lightweight ML classification.",
    tech:   ["Python", "Document Classification", "Layout Analysis", "Rule-Based ML", "Pipeline Routing"],
    status: "upcoming",
  },
  {
    num:    "08",
    title:  "Gradio Chatbot with RAG Integration",
    blurb:
      "Turning the local RAG pipeline into an interactive chatbot using Gradio — enabling users to query mortgage documents through a clean web UI. Modularizing the pipeline into interface and inference functions, making it trivial to swap in different LLMs including Gemini, Mistral, and Phi-2.",
    tech:   ["Gradio", "RAG", "Google Gemini", "Mistral", "Phi-2"],
    status: "upcoming",
  },
  {
    num:    "09",
    title:  "Final Integration, Testing & Evaluation",
    blurb:
      "Integrating all components into a complete end-to-end document intelligence system — running the full pipeline on a real mortgage blob from preprocessing and OCR through extraction, RAG retrieval, and user interaction. Evaluating accuracy, speed, and reliability across document types, then packaging the work into a professional demo with documentation and a walkthrough video.",
    tech:   ["Python", "Gradio", "LlamaIndex", "OCR", "End-to-End Testing", "Documentation"],
    status: "upcoming",
  },
];

function StatusPip({ status }: { status: ModuleStatus }) {
  if (status === "complete")
    return (
      <span style={{
        fontSize: "11px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase",
        color: "#2a7a4b", background: "rgba(42,122,75,0.1)", borderRadius: "4px",
        padding: "2px 8px", flexShrink: 0,
      }}>
        Complete
      </span>
    );
  if (status === "in-progress")
    return (
      <span style={{
        fontSize: "11px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase",
        color: "#a06a00", background: "rgba(160,106,0,0.1)", borderRadius: "4px",
        padding: "2px 8px", flexShrink: 0,
      }}>
        In Progress
      </span>
    );
  return (
    <span style={{
      fontSize: "11px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase",
      color: "#AAA", background: "rgba(0,0,0,0.04)", borderRadius: "4px",
      padding: "2px 8px", flexShrink: 0,
    }}>
      Upcoming
    </span>
  );
}

export default function ExternshipSection() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const completed = EXTERN_PROJECTS.filter((p) => p.status === "complete").length;

  return (
    <section id="externship" className="py-32 px-6 sm:px-12 max-w-5xl mx-auto">
      <div className="rule mb-16" />

      {/* Header row */}
      <div className="flex items-baseline justify-between mb-14">
        <h2 className="subheading">Externship</h2>
        <span className="label">{completed} / {EXTERN_PROJECTS.length} Complete</span>
      </div>

      {/* Context card */}
      <div
        style={{
          borderLeft: "3px solid var(--accent)",
          paddingLeft: "20px",
          marginBottom: "48px",
        }}
      >
        <div className="flex items-baseline gap-4 flex-wrap mb-1">
          <span className="serif" style={{ fontSize: "20px", color: "var(--text)" }}>
            {EXTERNSHIP.role}
          </span>
          <span style={{ fontSize: "14px", color: "#AAA", fontWeight: 400 }}>
            {EXTERNSHIP.period}
          </span>
        </div>
        <div style={{ fontSize: "15px", color: "#666", marginBottom: "10px" }}>
          {EXTERNSHIP.program}
        </div>
        <p style={{ fontSize: "15px", color: "#666", lineHeight: 1.8, maxWidth: "640px" }}>
          {EXTERNSHIP.summary}
        </p>
      </div>

      {/* Project list */}
      <div>
        {EXTERN_PROJECTS.map((proj, i) => {
          const isOpen    = expanded === proj.num;
          const isUpcoming = proj.status === "upcoming";
          return (
            <div
              key={proj.num}
              style={{
                borderTop: i === 0 ? "none" : "1px solid rgba(0,0,0,0.05)",
                margin: "0 -28px",
                opacity: isUpcoming ? 0.5 : 1,
                transition: "opacity 0.3s",
              }}
            >
              <div
                style={{
                  padding: "28px",
                  borderRadius: "8px",
                  transition: "background 0.3s",
                  cursor: isUpcoming ? "default" : "pointer",
                }}
                onClick={() => !isUpcoming && setExpanded(isOpen ? null : proj.num)}
                onMouseEnter={(e) => {
                  if (!isUpcoming)
                    (e.currentTarget as HTMLElement).style.background = "rgba(0,0,0,0.015)";
                }}
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.background = "transparent")
                }
              >
                {/* Row: number · title · status · chevron */}
                <div className="flex items-center justify-between gap-6">
                  <div className="flex items-center gap-5 flex-1 min-w-0">
                    <span className="num flex-shrink-0 w-6 text-right">{proj.num}</span>
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3
                        className="serif"
                        style={{
                          fontSize: "clamp(16px, 2.2vw, 21px)",
                          color: "var(--text)",
                          lineHeight: 1.3,
                        }}
                      >
                        {proj.title}
                      </h3>
                      <StatusPip status={proj.status} />
                    </div>
                  </div>
                  {!isUpcoming && (
                    <span
                      style={{
                        fontSize: "18px",
                        color: "#AAA",
                        flexShrink: 0,
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.3s",
                        display: "inline-block",
                      }}
                    >
                      ↓
                    </span>
                  )}
                </div>

                {/* Expanded detail */}
                {isOpen && (
                  <div style={{ paddingLeft: "44px", paddingTop: "16px" }}>
                    <p
                      style={{
                        fontSize: "15px",
                        color: "#666",
                        fontWeight: 400,
                        lineHeight: 1.8,
                        marginBottom: "14px",
                        maxWidth: "680px",
                      }}
                    >
                      {proj.blurb}
                    </p>
                    <p
                      style={{
                        fontSize: "13px",
                        color: "#AAA",
                        fontWeight: 400,
                        letterSpacing: "0.02em",
                      }}
                    >
                      {proj.tech.join(" · ")}
                    </p>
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
