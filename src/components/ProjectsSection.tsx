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

function ProjectLink({ href, label, id }: { href: string; label: string; id: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      onClick={() => trackClick(id)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "4px",
        fontSize: "12px",
        fontWeight: 600,
        letterSpacing: "0.06em",
        textTransform: "uppercase" as const,
        color: "var(--lo)",
        textDecoration: "none",
        padding: "5px 12px",
        border: "1px solid var(--border)",
        borderRadius: "6px",
        background: "transparent",
        transition: "all 0.2s",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.color = "var(--text)";
        el.style.borderColor = "var(--border-hi)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.color = "var(--lo)";
        el.style.borderColor = "var(--border)";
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

      <div className="space-y-4">
        {featured.map((p, i) => (
          <div
            key={p.id}
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: "12px",
              padding: "28px 32px",
              transition: "border-color 0.25s ease",
              cursor: "default",
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "var(--border-hi)")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "var(--border)")}
          >
            {/* Row 1: index · title · badges · links */}
            <div className="flex items-start justify-between gap-6 mb-4">
              <div className="flex items-start gap-4 flex-1 min-w-0">
                <span className="num flex-shrink-0 mt-1">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <div className="flex items-center gap-3 flex-wrap mb-1">
                    <h3
                      className="serif"
                      style={{ fontSize: "clamp(17px, 2.3vw, 22px)", color: "var(--text)" }}
                    >
                      {p.title}
                    </h3>
                    <StatusBadge status={p.status} />
                  </div>
                  <p style={{ fontSize: "13px", color: "var(--lo)", fontWeight: 400 }}>
                    {p.tagline}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0 flex-wrap justify-end">
                {p.links.live   && <ProjectLink href={p.links.live}   label="Live"   id={p.id} />}
                {p.links.github && <ProjectLink href={p.links.github} label="Source" id={p.id} />}
                {p.links.demo   && <ProjectLink href={p.links.demo}   label="Demo"   id={p.id} />}
              </div>
            </div>

            {/* Metric chip */}
            {p.metric && (
              <div className="mb-4 pl-9">
                <span className="metric-chip">{p.metric}</span>
              </div>
            )}

            {/* Description */}
            <div className="pl-9 mb-4 space-y-2">
              {p.description.map((line, j) => (
                <p key={j} style={{ fontSize: "14px", color: "var(--dim)", fontWeight: 400, lineHeight: 1.75 }}>
                  {line}
                </p>
              ))}
            </div>

            {/* Tech tags */}
            <div className="pl-9 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span
                  key={t}
                  style={{
                    fontSize: "11px",
                    fontWeight: 500,
                    letterSpacing: "0.04em",
                    color: "var(--lo)",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid var(--border)",
                    borderRadius: "5px",
                    padding: "3px 9px",
                  }}
                >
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
