"use client";
import { SKILL_GROUPS } from "@/config/portfolio";

export default function SkillsSection() {
  return (
    <section id="skills">
      <div className="section-title">
        <h2>Skills</h2>
        <div className="rule-line" />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
        {SKILL_GROUPS.map((group) => (
          <div key={group.category}>
            <p style={{
              fontSize: "11px", fontWeight: 700, letterSpacing: "0.14em",
              textTransform: "uppercase", color: "var(--lo)",
              marginBottom: "12px",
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
