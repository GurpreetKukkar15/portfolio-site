"use client";
import { PLAYER } from "@/config/portfolio";

export default function Footer() {
  return (
    <footer style={{
      maxWidth:       "800px",
      margin:         "0 auto",
      padding:        "32px clamp(20px, 5vw, 56px)",
      borderTop:      "1px solid var(--border)",
      display:        "flex",
      justifyContent: "space-between",
      alignItems:     "center",
      flexWrap:       "wrap",
      gap:            "16px",
    }}>
      <div style={{ display: "flex", gap: "24px", alignItems: "center", flexWrap: "wrap" }}>
        <a
          href={`mailto:${PLAYER.email}`}
          style={{ fontSize: "13px", color: "var(--lo)", textDecoration: "none", transition: "color 0.2s" }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text)")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--lo)")}
        >
          {PLAYER.email}
        </a>
        <a
          href={PLAYER.github.primary.url}
          target="_blank" rel="noreferrer"
          style={{ fontSize: "13px", color: "var(--lo)", textDecoration: "none", transition: "color 0.2s" }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text)")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--lo)")}
        >
          GitHub ↗
        </a>
        <a
          href={PLAYER.linkedin}
          target="_blank" rel="noreferrer"
          style={{ fontSize: "13px", color: "var(--lo)", textDecoration: "none", transition: "color 0.2s" }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text)")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--lo)")}
        >
          LinkedIn ↗
        </a>
      </div>
      <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--lo)" }}>
        © {new Date().getFullYear()} Gurpreet Kukkar
      </span>
    </footer>
  );
}
