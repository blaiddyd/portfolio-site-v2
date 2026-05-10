"use client";

import { useState, useEffect } from "react";

const SECTIONS = ["home", "about", "skills", "art", "languages", "contact"];

export default function Nav() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const elements = SECTIONS.map((id) => document.getElementById(id)).filter(
      Boolean
    ) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.3, rootMargin: "-80px 0px -45% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="nav">
      <div className="nav-logo">✦ EKIN</div>
      <div className="nav-links">
        {SECTIONS.map((s) => (
          <button
            key={s}
            className={`nav-link ${activeSection === s ? "active" : ""}`}
            onClick={() => scrollTo(s)}
          >
            {s}
          </button>
        ))}
      </div>
    </nav>
  );
}
