"use client";
import { useEffect } from "react";
import Link    from "next/link";
import NavBar  from "@/components/NavBar";
import Sidebar from "@/components/Sidebar";
import Footer  from "@/components/Footer";
import { PROJECTS } from "@/config/portfolio";

const FEATURED = PROJECTS.filter((p) => p.featured).slice(0, 4);

function StatusBadge({ status }: { status: string }) {
  if (status === "live")       return <span className="badge-live">Live</span>;
  if (status === "rebuilding") return <span className="badge-rebuild">In Progress</span>;
  return                              <span className="badge-archived">Archived</span>;
}

export default function Home() {
  useEffect(() => {
    fetch("/api/analytics/track", {
      method:  "POST",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify({ type: "pageview" }),
    }).catch(() => {});
  }, []);

  return (
    <>
      <NavBar />

      <main style={{
        maxWidth:      "800px",
        margin:        "0 auto",
        padding:       "0 clamp(20px, 5vw, 56px)",
        paddingTop:    "80px",
        paddingBottom: "80px",
      }}>

        {/* ── Hero ──────────────────────────────────────────── */}
        <Sidebar />

        {/* ── Selected Work ─────────────────────────────────── */}
        <section style={{ marginTop: "96px" }}>
          <div className="section-title">
            <h2>Selected Work</h2>
            <div className="rule-line" />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {FEATURED.map((p) => (
              <div key={p.id} className="proj-card">

                {/* Header */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", marginBottom: "8px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                    <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: "16px", color: "var(--text)", letterSpacing: "-0.01em" }}>
                      {p.title}
                    </span>
                    <StatusBadge status={p.status} />
                  </div>
                  <div style={{ display: "flex", gap: "12px", flexShrink: 0 }}>
                    {p.links.github && (
                      <a href={p.links.github} target="_blank" rel="noreferrer" title="Source"
                        style={{ color: "var(--lo)", transition: "color 0.2s", display: "inline-block" }}
                        onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text)")}
                        onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--lo)")}
                      >
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                        </svg>
                      </a>
                    )}
                    {p.links.live && (
                      <a href={p.links.live} target="_blank" rel="noreferrer" title="Live site"
                        style={{ color: "var(--lo)", transition: "color 0.2s", display: "inline-block" }}
                        onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text)")}
                        onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--lo)")}
                      >
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                          <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                        </svg>
                      </a>
                    )}
                    {p.links.demo && (
                      <a href={p.links.demo} target="_blank" rel="noreferrer" title="Demo"
                        style={{ color: "var(--lo)", transition: "color 0.2s", display: "inline-block" }}
                        onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text)")}
                        onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--lo)")}
                      >
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polygon points="5 3 19 12 5 21 5 3"/>
                        </svg>
                      </a>
                    )}
                  </div>
                </div>

                {/* Tagline */}
                <p style={{ fontSize: "13px", color: "var(--lo)", marginBottom: p.metric ? "10px" : "12px" }}>
                  {p.tagline}
                </p>

                {/* Metric */}
                {p.metric && (
                  <div style={{ marginBottom: "12px" }}>
                    <span className="metric-chip">{p.metric}</span>
                  </div>
                )}

                {/* Tech */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {p.tech.map((t) => <span key={t} className="tech-pill">{t}</span>)}
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "28px" }}>
            <Link
              href="/projects"
              style={{
                fontSize:      "13px",
                fontWeight:    500,
                color:         "var(--dim)",
                textDecoration: "none",
                borderBottom:  "1px solid var(--border)",
                paddingBottom: "2px",
                transition:    "color 0.2s, border-color 0.2s",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.color       = "var(--text)";
                el.style.borderColor = "var(--dim)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.color       = "var(--dim)";
                el.style.borderColor = "var(--border)";
              }}
            >
              View all projects →
            </Link>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
