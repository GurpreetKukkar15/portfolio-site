"use client";
import { useEffect, useRef, useState } from "react";
import { SKILLS } from "@/config/portfolio";

export default function SkillsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const categories = Array.from(new Set(SKILLS.map((s) => s.category)));

  return (
    <section id="skills" ref={ref} className="py-32 px-6 sm:px-12 max-w-5xl mx-auto">
      <div className="rule mb-16" />

      <div className="flex items-baseline justify-between mb-14">
        <h2 className="subheading">Skills</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-16 gap-y-12">
        {categories.map((cat) => (
          <div key={cat}>
            <p className="label mb-6">{cat}</p>
            <div className="space-y-5">
              {SKILLS.filter((s) => s.category === cat).map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2">
                    <span style={{ fontSize: "15px", color: "#333", fontWeight: 500 }}>{skill.name}</span>
                    <span style={{ fontSize: "15px", color: "var(--text)", fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>{skill.xp}</span>
                  </div>
                  <div className="bar-track">
                    <div className="bar-fill" style={{
                      width: vis ? `${skill.xp}%` : "0%",
                      transition: "width 1.2s cubic-bezier(0.4,0,0.2,1)",
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
