"use client";
import { useState, useEffect } from "react";
import { PLAYER } from "@/config/portfolio";

export default function HeroSection() {
  const [vis, setVis] = useState(false);
  useEffect(() => { setTimeout(() => setVis(true), 80); }, []);

  return (
    <section
      id="hero"
      style={{
        paddingTop:    "clamp(48px, 8vh, 96px)",
        paddingBottom: "clamp(32px, 5vh, 64px)",
        opacity:       vis ? 1 : 0,
        transform:     vis ? "none" : "translateY(16px)",
        transition:    "opacity 0.6s ease, transform 0.6s ease",
      }}
    >
      {/* Available badge */}
      {PLAYER.available && (
        <div style={{
          display:      "inline-flex",
          alignItems:   "center",
          gap:          "8px",
          marginBottom: "32px",
          padding:      "5px 14px",
          border:       "1px solid var(--border-hi)",
          borderRadius: "99px",
          background:   "rgba(255,255,255,0.03)",
        }}>
          <span style={{
            width:        "7px",
            height:       "7px",
            borderRadius: "50%",
            background:   "#4ade80",
            boxShadow:    "0 0 6px #4ade80",
            flexShrink:   0,
          }} />
          <span style={{
            fontFamily:    "var(--font-mono)",
            fontSize:      "11px",
            fontWeight:    500,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color:         "var(--dim)",
          }}>
            Open to opportunities
          </span>
        </div>
      )}

      {/* Name */}
      <h1 style={{
        fontFamily:    "var(--font-sans)",
        fontSize:      "clamp(40px, 6vw, 68px)",
        fontWeight:    700,
        letterSpacing: "-0.025em",
        lineHeight:    1.08,
        color:         "var(--text)",
        marginBottom:  "12px",
      }}>
        Gurpreet Kukkar.
      </h1>

      {/* Role line */}
      <p style={{
        fontFamily:    "var(--font-mono)",
        fontSize:      "13px",
        color:         "var(--lo)",
        letterSpacing: "0.01em",
        marginBottom:  "28px",
      }}>
        Software Engineer &nbsp;·&nbsp; MS CS at USC &nbsp;·&nbsp; Dec 2026
      </p>

      {/* Bio — leads with accomplishments, not buzzwords */}
      <p style={{
        fontSize:     "16px",
        color:        "var(--dim)",
        lineHeight:   1.8,
        maxWidth:     "540px",
        marginBottom: "16px",
      }}>
        I build data-intensive systems and ship AI products. Recent work: a PostgreSQL auction
        platform handling 2M bids at 1.9K&nbsp;req/s, a 60× parallel Monte Carlo pricer on
        USC&apos;s HPC cluster, and an on-device AR accessibility app that{" "}
        <span style={{ color: "var(--text)" }}>won a prize at LA Tech Week</span>.
      </p>
      <p style={{
        fontFamily:   "var(--font-mono)",
        fontSize:     "12px",
        color:        "var(--lo)",
        lineHeight:   1.7,
        marginBottom: "40px",
      }}>
        Seeking Summer 2026 SDE / ML internships &nbsp;·&nbsp; F-1 · CPT / OPT eligible
      </p>

      {/* Social icons + Resume */}
      <div style={{ display: "flex", alignItems: "center", gap: "20px", flexWrap: "wrap" }}>

        {/* GitHub */}
        <a
          href={PLAYER.github.primary.url}
          target="_blank" rel="noreferrer" aria-label="GitHub"
          style={{ color: "var(--lo)", transition: "color 0.2s, transform 0.2s", display: "inline-block" }}
          onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.color = "var(--text)"; el.style.transform = "translateY(-2px)"; }}
          onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.color = "var(--lo)"; el.style.transform = "none"; }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
          </svg>
        </a>

        {/* LinkedIn */}
        <a
          href={PLAYER.linkedin}
          target="_blank" rel="noreferrer" aria-label="LinkedIn"
          style={{ color: "var(--lo)", transition: "color 0.2s, transform 0.2s", display: "inline-block" }}
          onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.color = "var(--text)"; el.style.transform = "translateY(-2px)"; }}
          onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.color = "var(--lo)"; el.style.transform = "none"; }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
          </svg>
        </a>

        {/* Email */}
        <a
          href={`mailto:${PLAYER.email}`} aria-label="Email"
          style={{ color: "var(--lo)", transition: "color 0.2s, transform 0.2s", display: "inline-block" }}
          onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.color = "var(--text)"; el.style.transform = "translateY(-2px)"; }}
          onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.color = "var(--lo)"; el.style.transform = "none"; }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="4" width="20" height="16" rx="2"/>
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
          </svg>
        </a>

        <div style={{ width: "1px", height: "20px", background: "var(--border-hi)" }} />

        <a
          href={PLAYER.resume}
          download
          style={{
            fontFamily:    "var(--font-mono)",
            fontSize:      "12px",
            fontWeight:    500,
            letterSpacing: "0.05em",
            color:         "var(--text)",
            border:        "1px solid var(--border-hi)",
            padding:       "8px 20px",
            borderRadius:  "4px",
            textDecoration: "none",
            transition:    "border-color 0.2s, background 0.2s",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.borderColor = "var(--dim)";
            el.style.background  = "rgba(255,255,255,0.04)";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.borderColor = "var(--border-hi)";
            el.style.background  = "transparent";
          }}
        >
          Resume ↗
        </a>
      </div>
    </section>
  );
}
