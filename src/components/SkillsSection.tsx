"use client";
import { SKILL_GROUPS } from "@/config/portfolio";

export default function SkillsSection() {
  return (
    <section id="skills" className="py-32 px-6 sm:px-12 max-w-5xl mx-auto">
      <div className="rule mb-16" />

      <div className="flex items-baseline justify-between mb-14">
        <h2 className="subheading">Skills</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-16 gap-y-12">
        {SKILL_GROUPS.map((group) => (
          <div key={group.category}>
            <p className="label mb-5">{group.category}</p>
            <div className="flex flex-wrap gap-2">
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
