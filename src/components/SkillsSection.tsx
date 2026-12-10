"use client";
import { SKILL_GROUPS } from "@/config/portfolio";

export default function SkillsSection() {
  return (
    <section id="skills">
      {/* Section header */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "40px" }}>
        <span style={{ fontFamily: "SF Mono, Fira Code, monospace", fontSize: "13px", color: "var(--accent)", fontWeight: 400 }}>04.</span>
        <h2 style={{ fontSize: "16px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text)" }}>Skills</h2>
        <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
        {SKILL_GROUPS.map((group) => (
          <div key={group.category}>
            <p style={{
              fontFamily: "SF Mono, Fira Code, monospace",
              fontSize: "12px", fontWeight: 400, color: "var(--accent)",
              marginBottom: "12px", letterSpacing: "0.08em",
            }}>
              {group.category}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {group.skills.map((skill) => (
                <span key={skill} className="skill-tag">{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
