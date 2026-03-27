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
  if (status === "rebuilding") return <span className="badge-rebuild">Rebuilding</span>;
  return                              <span className="badge-archived">Archived</span>;
}

function ProjectLink({ href, label, id }: { href: string; label: string; id: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      onClick={() => trackClick(id)}
      style={{
        fontSize: "12px",
        fontWeight: 600,
        letterSpacing: "0.08em",
        textTransform: "uppercase" as const,
        color: "#555",
        textDecoration: "none",
        transition: "color 0.3s, text-decoration-color 0.3s",
        textUnderlineOffset: "3px",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.color = "var(--text)";
        el.style.textDecoration = "underline";
        el.style.textDecorationColor = "var(--text)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.color = "#555";
        el.style.textDecoration = "none";
      }}
    >
      {label} ↗
    </a>
  );
}

export default function ProjectsSection() {
  const featured = PROJECTS.filter((p) => p.featured);

  return (
    <section id="projects" className="py-32 px-6 sm:px-12 max-w-5xl mx-auto">
      <div className="rule mb-16" />

      <div className="flex items-baseline justify-between mb-14">
        <h2 className="subheading">Selected Work</h2>
        <span className="label">{featured.length} Projects</span>
      </div>

      <div>
        {featured.map((p, i) => (
          <div
            key={p.id}
            style={{
              borderTop: i === 0 ? "none" : "1px solid rgba(0,0,0,0.05)",
              margin: "0 -28px",
            }}
          >
            <div
              style={{
                padding: "28px",
                borderRadius: "8px",
                transition: "background 0.3s",
                cursor: "default",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "rgba(0,0,0,0.015)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "transparent")}
            >
              {/* Row 1: number · title · badge ············· year · links */}
              <div className="flex items-center justify-between gap-6 mb-3">
                <div className="flex items-center gap-5 flex-1 min-w-0">
                  <span className="num flex-shrink-0 w-6 text-right">{String(i + 1).padStart(2, "0")}</span>
                  <div className="flex items-center gap-3 flex-wrap">
                    <h3 className="serif" style={{ fontSize: "clamp(18px, 2.5vw, 24px)", color: "var(--text)" }}>{p.title}</h3>
                    <StatusBadge status={p.status} />
                  </div>
                </div>

                <div className="flex items-center gap-5 flex-shrink-0">
                  {p.links.live   && <ProjectLink href={p.links.live}   label="Live"   id={p.id} />}
                  {p.links.github && <ProjectLink href={p.links.github} label="Source" id={p.id} />}
                  {p.links.demo   && <ProjectLink href={p.links.demo}   label="Demo"   id={p.id} />}
                </div>
              </div>

              {/* Row 2: description + tech */}
              <div style={{ paddingLeft: "44px" }}>
                <div style={{ marginBottom: "10px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  {p.description.map((line, j) => (
                    <p key={j} style={{ fontSize: "15px", color: "#666", fontWeight: 400, lineHeight: 1.7 }}>
                      {line}
                    </p>
                  ))}
                </div>
                <p style={{ fontSize: "13px", color: "#AAA", fontWeight: 400, letterSpacing: "0.02em" }}>
                  {p.tech.join(" · ")}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
