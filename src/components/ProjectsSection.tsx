"use client";
import { PROJECTS, type Project } from "@/config/portfolio";

async function trackClick(id: string) {
  try {
    await fetch("/api/analytics/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "project_click", projectId: id }),
    });
  } catch {}
}

function StatusBadge({ status }: { status: Project["status"] }) {
  if (status === "live")       return <span className="badge-live">Live</span>;
  if (status === "rebuilding") return <span className="badge-rebuild">In Progress</span>;
  return                              <span className="badge-archived">Archived</span>;
}

export default function ProjectsSection() {
  const featured = PROJECTS.filter((p) => p.featured);

  return (
    <section id="projects">
      {/* Section header */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "40px" }}>
        <span style={{ fontFamily: "SF Mono, Fira Code, monospace", fontSize: "13px", color: "var(--accent)", fontWeight: 400 }}>03.</span>
        <h2 style={{ fontSize: "16px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text)" }}>Projects</h2>
        <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {featured.map((p, i) => (
          <div
            key={p.id}
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: "10px",
              padding: "24px",
              transition: "border-color 0.25s, box-shadow 0.25s",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.borderColor = "var(--accent-border)";
              el.style.boxShadow = "0 0 24px rgba(100,255,218,0.05)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.borderColor = "var(--border)";
              el.style.boxShadow = "none";
            }}
          >
            {/* Row 1: number + title + status + links */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", marginBottom: "8px", flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                <span style={{ fontFamily: "SF Mono, Fira Code, monospace", fontSize: "12px", color: "var(--accent)" }}>
                  {String(i + 1).padStart(2, "0")}.
                </span>
                <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "18px", fontWeight: 300, color: "var(--text)", letterSpacing: "-0.01em" }}>
                  {p.title}
                </h3>
                <StatusBadge status={p.status} />
              </div>
              <div style={{ display: "flex", gap: "10px", flexShrink: 0 }}>
                {p.links.github && (
                  <a href={p.links.github} target="_blank" rel="noreferrer"
                    onClick={() => trackClick(p.id)}
                    title="Source"
                    style={{ color: "var(--lo)", transition: "color 0.2s, transform 0.2s" }}
                    onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.color = "var(--accent)"; el.style.transform = "translateY(-2px)"; }}
                    onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.color = "var(--lo)"; el.style.transform = "none"; }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                    </svg>
                  </a>
                )}
                {p.links.live && (
                  <a href={p.links.live} target="_blank" rel="noreferrer"
                    onClick={() => trackClick(p.id)}
                    title="Live"
                    style={{ color: "var(--lo)", transition: "color 0.2s, transform 0.2s" }}
                    onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.color = "var(--accent)"; el.style.transform = "translateY(-2px)"; }}
                    onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.color = "var(--lo)"; el.style.transform = "none"; }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                      <polyline points="15 3 21 3 21 9"/>
                      <line x1="10" y1="14" x2="21" y2="3"/>
                    </svg>
                  </a>
                )}
                {p.links.demo && (
                  <a href={p.links.demo} target="_blank" rel="noreferrer"
                    onClick={() => trackClick(p.id)}
                    title="Demo"
                    style={{ color: "var(--lo)", transition: "color 0.2s, transform 0.2s" }}
                    onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.color = "var(--accent)"; el.style.transform = "translateY(-2px)"; }}
                    onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.color = "var(--lo)"; el.style.transform = "none"; }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="5 3 19 12 5 21 5 3"/>
                    </svg>
                  </a>
                )}
              </div>
            </div>

            {/* Tagline */}
            <p style={{ fontSize: "13px", color: "var(--lo)", marginBottom: p.metric ? "10px" : "12px", fontFamily: "SF Mono, Fira Code, monospace" }}>
              {p.tagline}
            </p>

            {/* Metric chip */}
            {p.metric && (
              <div style={{ marginBottom: "12px" }}>
                <span className="metric-chip">{p.metric}</span>
              </div>
            )}

            {/* Description bullets */}
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "16px" }}>
              {p.description.map((line, j) => (
                <div key={j} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                  <span style={{ color: "var(--accent)", fontFamily: "SF Mono, Fira Code, monospace", fontSize: "12px", flexShrink: 0, marginTop: "3px" }}>▸</span>
                  <p style={{ fontSize: "13px", color: "var(--dim)", lineHeight: 1.75, fontWeight: 400 }}>{line}</p>
                </div>
              ))}
            </div>

            {/* Tech tags */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {p.tech.map((t) => (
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
        ))}
      </div>
    </section>
  );
}
