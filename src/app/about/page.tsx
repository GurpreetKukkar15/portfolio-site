"use client";
import NavBar  from "@/components/NavBar";
import Footer  from "@/components/Footer";
import { PLAYER, BIO, EDUCATION_DATA, ACHIEVEMENTS } from "@/config/portfolio";

export default function AboutPage() {
  return (
    <>
      <NavBar />

      <main style={{
        maxWidth:      "900px",
        margin:        "0 auto",
        padding:       "0 clamp(20px, 5vw, 56px)",
        paddingTop:    "80px",
        paddingBottom: "80px",
      }}>

        {/* Page intro */}
        <div style={{ paddingTop: "clamp(40px, 6vh, 72px)", marginBottom: "56px" }}>
          <h1 style={{
            fontFamily:    "var(--font-sans)",
            fontSize:      "clamp(32px, 5vw, 48px)",
            fontWeight:    700,
            letterSpacing: "-0.025em",
            color:         "var(--text)",
            marginBottom:  "12px",
          }}>
            About
          </h1>
          <p style={{ fontSize: "15px", color: "var(--dim)", maxWidth: "480px", lineHeight: 1.7 }}>
            MS CS at USC, graduating December 2026. Backend, ML, and systems.
          </p>
        </div>

        {/* Two-column layout */}
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 0.9fr", gap: "clamp(40px, 6vw, 80px)", alignItems: "start" }}>

          {/* ── LEFT: Bio + Achievements + Coursework ────────── */}
          <div>

            {/* Bio */}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "48px" }}>
              {BIO.map((para, i) => (
                <p key={i} style={{ fontSize: "15px", color: "var(--dim)", lineHeight: 1.8 }}>{para}</p>
              ))}
              <p style={{ fontSize: "15px", color: "var(--text)", fontWeight: 500, lineHeight: 1.8 }}>
                Seeking Summer 2026 SDE / ML internships. F-1 · CPT / OPT eligible — no sponsorship required.
              </p>
            </div>

            {/* Honors & Activities */}
            <div style={{ marginBottom: "48px" }}>
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "11px", fontWeight: 500, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--lo)", marginBottom: "20px" }}>
                Honors &amp; Activities
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {ACHIEVEMENTS.map((a) => (
                  <div key={a.award} style={{ display: "flex", gap: "14px", alignItems: "baseline" }}>
                    <span style={{ color: "var(--border-hi)", flexShrink: 0, fontSize: "13px" }}>—</span>
                    <span style={{ fontSize: "14px", color: "var(--dim)" }}>
                      <span style={{ color: "var(--text)", fontWeight: 600 }}>{a.award}</span>
                      &nbsp;&nbsp;{a.detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* USC Coursework */}
            <div>
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "11px", fontWeight: 500, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--lo)", marginBottom: "16px" }}>
                USC Graduate Coursework
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {EDUCATION_DATA[0].courses.map((c) => (
                  <span key={c} className="skill-tag" style={{ fontSize: "12px", padding: "5px 12px" }}>{c}</span>
                ))}
              </div>
            </div>

          </div>

          {/* ── RIGHT: Education + Work Auth + Contact ───────── */}
          <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>

            {/* Education */}
            <div>
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "11px", fontWeight: 500, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--lo)", marginBottom: "16px" }}>
                Education
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {EDUCATION_DATA.map((ed) => (
                  <div
                    key={ed.degree}
                    style={{
                      background:   "var(--card)",
                      border:       "1px solid var(--border)",
                      borderRadius: "6px",
                      padding:      "16px 20px",
                      transition:   "border-color 0.2s",
                    }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "var(--border-hi)")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "var(--border)")}
                  >
                    <p style={{ fontSize: "14px", fontWeight: 600, color: "var(--text)", marginBottom: "4px" }}>
                      {ed.degree}
                    </p>
                    <p style={{ fontSize: "12px", color: "var(--dim)", marginBottom: "4px" }}>
                      {ed.school}
                    </p>
                    <p style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--lo)" }}>
                      {ed.gpa} · {ed.period}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Work Authorization */}
            <div
              style={{
                background:   "var(--card)",
                border:       "1px solid var(--border)",
                borderRadius: "6px",
                padding:      "16px 20px",
              }}
            >
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "11px", fontWeight: 500, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--lo)", marginBottom: "12px" }}>
                Work Authorization
              </p>
              <p style={{ fontSize: "13px", color: "var(--dim)", lineHeight: 1.7 }}>
                F-1 visa · CPT / OPT eligible<br />
                No sponsorship required<br />
                <span style={{ color: "var(--lo)", fontSize: "12px" }}>Los Angeles, CA · Open to Relocation</span>
              </p>
            </div>

            {/* Contact */}
            <div>
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "11px", fontWeight: 500, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--lo)", marginBottom: "16px" }}>
                Contact
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {[
                  { label: "Email",    href: `mailto:${PLAYER.email}`,       val: PLAYER.email },
                  { label: "GitHub",   href: PLAYER.github.primary.url,      val: "GurpreetKukkar15" },
                  { label: "LinkedIn", href: PLAYER.linkedin,                val: "gurpreetkukkar15" },
                ].map((item) => (
                  <div key={item.label} style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--lo)", width: "56px", flexShrink: 0 }}>
                      {item.label}
                    </span>
                    <a
                      href={item.href}
                      target={item.href.startsWith("mailto") ? undefined : "_blank"}
                      rel="noreferrer"
                      style={{ fontSize: "13px", color: "var(--dim)", textDecoration: "none", transition: "color 0.2s" }}
                      onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text)")}
                      onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--dim)")}
                    >
                      {item.val} ↗
                    </a>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Mobile: collapse to single column */}
        <style>{`
          @media (max-width: 720px) {
            div[style*="grid-template-columns"] {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>

      </main>

      <Footer />
    </>
  );
}
