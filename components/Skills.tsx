"use client";

import { useState } from "react";

const skills = [
  { name: "Python",             level: 70, category: "lang",     icon: "🐍" },
  { name: "TypeScript/JavaScript",         level: 80, category: "lang",     icon: "⚡" },
  { name: "Kotlin/Java",               level: 70, category: "lang",     icon: "🦀" },
  { name: "Network Security",   level: 60, category: "cyber",    icon: "🛡️" },
  { name: "Penetration Testing",level: 72, category: "cyber",    icon: "🔓" },
  { name: "Cryptography",       level: 50, category: "cyber",    icon: "🔐" },
  { name: "Threat Analysis",    level: 60, category: "cyber",    icon: "🔍" },
  { name: "React",              level: 80, category: "web",      icon: "⚛️" },
  { name: "Digital Art",        level: 60, category: "creative", icon: "🎨" },
];

export default function Skills() {
  const [, setHovered] = useState<string | null>(null);

  return (
    <section className="section" id="skills">
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div className="section-header">
          <span className="section-label">// skills & tools</span>
          <h2 className="section-title">What I Work With</h2>
        </div>

        <div className="skills-container">
          {skills.map((skill, i) => (
            <div
              key={skill.name}
              className="skill-bar"
              onMouseEnter={() => setHovered(skill.name)}
              onMouseLeave={() => setHovered(null)}
            >
              <div className="skill-header">
                <span className="skill-name">
                  <span>{skill.icon}</span>
                  {skill.name}
                </span>
                <span className="skill-percent">{skill.level}%</span>
              </div>
              <div className="skill-track">
                <div
                  className={`skill-fill ${skill.category}`}
                  style={{
                    width: `${skill.level}%`,
                    animationDelay: `${i * 0.1 + 0.3}s`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
