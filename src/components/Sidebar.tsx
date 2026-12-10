"use client";
import { useState, useEffect } from "react";
import { PLAYER } from "@/config/portfolio";

const SECTIONS = [
  { id: "about",      label: "About" },
  { id: "externship", label: "Experience" },
  { id: "projects",   label: "Projects" },
  { id: "skills",     label: "Skills" },
  { id: "contact",    label: "Contact" },
];

const SOCIALS = [
  {
    label: "GitHub",
    href:  PLAYER.github.primary.url,
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href:  `https://${PLAYER.linkedin}`,
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    label: "Email",
    href:  `mailto:${PLAYER.email}`,
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
      </svg>
    ),
  },
];

export default function Sidebar() {
  const [active, setActive] = useState("about");
  const [vis,    setVis]    = useState(false);

  useEffect(() => {
    setTimeout(() => setVis(true), 100);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        opacity: vis ? 1 : 0,
        transform: vis ? "none" : "translateY(12px)",
        transition: "opacity 0.6s ease, transform 0.6s ease",
      }}
    >
      {/* ── Top: Identity ─────────────────────── */}
      <div>
        {/* Available badge */}
        {PLAYER.available && (
          <div
            style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              padding: "5px 14px", marginBottom: "32px",
              border: "1px solid var(--accent-border)",
              borderRadius: "99px", background: "var(--accent-dim)",
            }}
          >
            <span style={{
              width: "7px", height: "7px", borderRadius: "50%",
              background: "var(--accent)", flexShrink: 0,
              boxShadow: "0 0 8px var(--accent)",
            }} />
            <span style={{
              fontSize: "11px", fontWeight: 600, letterSpacing: "0.12em",
              textTransform: "uppercase", color: "var(--accent)",
            }}>
              Available for opportunities
            </span>
          </div>
        )}

        <h1 style={{
          fontFamily: "var(--font-serif)",
          fontSize: "clamp(32px, 3.5vw, 48px)",
          fontWeight: 300, letterSpacing: "-0.02em",
          lineHeight: 1.1, color: "var(--text)",
          marginBottom: "10px",
        }}>
          {PLAYER.name}
        </h1>

        <p style={{ fontSize: "18px", fontWeight: 600, color: "var(--accent)", marginBottom: "6px" }}>
          Software Engineer
        </p>

        <p style={{ fontSize: "14px", color: "var(--lo)", fontWeight: 400, marginBottom: "24px" }}>
          Backend &nbsp;·&nbsp; Systems &nbsp;·&nbsp; AI / ML
        </p>

        <p style={{
          fontSize: "14px", color: "var(--dim)", lineHeight: 1.8,
          maxWidth: "340px", fontWeight: 400,
        }}>
          MSCS at USC Viterbi graduating Dec 2026. Building backend
          data systems, concurrent pipelines in C with OpenMP, and
          full-stack AI applications.
        </p>
      </div>

      {/* ── Middle: Nav with active indicator ─── */}
      <nav style={{ marginTop: "48px" }}>
        {SECTIONS.map(({ id, label }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              style={{
                display: "flex", alignItems: "center", gap: "16px",
                padding: "10px 0", width: "100%", cursor: "pointer",
                background: "none", border: "none", textAlign: "left",
              }}
            >
              <span style={{
                display: "block",
                height: "1px",
                width: isActive ? "56px" : "24px",
                background: isActive ? "var(--text)" : "var(--border-hi)",
                transition: "width 0.3s ease, background 0.3s ease",
                flexShrink: 0,
              }} />
              <span style={{
                fontSize: "12px",
                fontWeight: isActive ? 700 : 500,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: isActive ? "var(--text)" : "var(--lo)",
                transition: "color 0.3s ease, font-weight 0.3s ease",
              }}>
                {label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* ── Bottom: Socials + Resume ───────────── */}
      <div style={{ marginTop: "auto", paddingTop: "48px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "20px", marginBottom: "24px" }}>
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noreferrer"
              title={s.label}
              style={{
                color: "var(--lo)",
                transition: "color 0.25s, transform 0.25s",
                display: "inline-block",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.color = "var(--accent)";
                el.style.transform = "translateY(-3px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.color = "var(--lo)";
                el.style.transform = "none";
              }}
            >
              {s.svg}
            </a>
          ))}
        </div>

        <a
          href={PLAYER.resume}
          download
          style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            fontSize: "13px", fontWeight: 600, letterSpacing: "0.08em",
            textTransform: "uppercase", color: "var(--accent)",
            border: "1px solid var(--accent-border)",
            padding: "10px 20px", borderRadius: "4px",
            textDecoration: "none",
            transition: "background 0.25s, transform 0.25s",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.background = "var(--accent-dim)";
            el.style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.background = "transparent";
            el.style.transform = "none";
          }}
        >
          Resume ↗
        </a>
      </div>
    </div>
  );
}
