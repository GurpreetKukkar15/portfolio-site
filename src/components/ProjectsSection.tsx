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

function IconLink({ href, id, title, children }: { href: string; id: string; title: string; children: React.ReactNode }) {
  return (
    <a
      href={href} target="_blank" rel="noreferrer"
      title={title} onClick={() => trackClick(id)}
      style={{ color: "var(--lo)", transition: "color 0.2s, transform 0.2s", display: "inline-block" }}
      onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.color = "var(--accent)"; el.style.transform = "translateY(-2px)"; }}
      onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.color = "var(--lo)"; el.style.transform = "none"; }}
    >
      {children}
    </a>
  );
}

export default function ProjectsSection() {
  const featured = PROJECTS.filter((p) => p.featured);

  return (
    <section id="projects">
      <div className="section-title">
        <h2>Projects</h2>
        <div className="rule-line" />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        {featured.map((p) => (
          <div key={p.id} className="proj-card">

            {/* Header row */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", marginBottom: "6px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                <h3 style={{
                  fontFamily: "var(--font-serif)", fontWeight: 700,
                  fontSize: "17px", color: "var(--text)", letterSpacing: "-0.01em",
                }}>
                  {p.title}
                </h3>
                <StatusBadge status={p.status} />
              </div>
              <div style={{ display: "flex", gap: "12px", flexShrink: 0 }}>
                {p.links.github && (
                  <IconLink href={p.links.github} id={p.id} title="Source">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                    </svg>
                  </IconLink>
                )}
                {p.links.live && (
                  <IconLink href={p.links.live} id={p.id} title="Live site">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                      <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                    </svg>
                  </IconLink>
                )}
                {p.links.demo && (
                  <IconLink href={p.links.demo} id={p.id} title="Demo">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="5 3 19 12 5 21 5 3"/>
                    </svg>
                  </IconLink>
                )}
              </div>
            </div>

            {/* Tagline */}
            <p style={{ fontSize: "13px", color: "var(--lo)", marginBottom: "12px" }}>
              {p.tagline}
            </p>

            {/* Metric */}
            {p.metric && (
              <div style={{ marginBottom: "14px" }}>
                <span className="metric-chip">{p.metric}</span>
              </div>
            )}

            {/* Description */}
            <ul style={{ display: "flex", flexDirection: "column", gap: "7px", marginBottom: "16px", paddingLeft: 0, listStyle: "none" }}>
              {p.description.map((line, j) => (
                <li key={j} style={{ display: "flex", gap: "10px" }}>
                  <span style={{ color: "var(--accent)", flexShrink: 0, marginTop: "1px", fontSize: "14px" }}>›</span>
                  <span style={{ fontSize: "13px", color: "var(--dim)", lineHeight: 1.75 }}>{line}</span>
                </li>
              ))}
            </ul>

            {/* Tech */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "7px" }}>
              {p.tech.map((t) => <span key={t} className="tech-pill">{t}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
