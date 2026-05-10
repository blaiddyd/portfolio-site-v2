"use client";

export default function Hero() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="hero-badge">👩🏻‍💻 EKIN BUKULMEZ | she/her</div>
        <h1 className="hero-title">
          I BUILD <span className="pink">SECURE</span>
          <br />
          SYSTEMS &<br />
          <span className="lavender">DRAW</span> THINGS
        </h1>
        <p className="hero-subtitle">
          <span className="terminal-line">whoami</span>
          <br/>
          Software engineer currently working on a Master's in Cybersecurity. Hobbyist digital
          artist. Speaks 2.5 languages and counting. Currently adding Русский and Italiano
          to the collection.
        </p>
        <div className="hero-cta-group">
          <button
            className="btn-brutal btn-primary"
            onClick={() => scrollTo("art")}
          >
            SEE MY ART ✨
          </button>
          <button
            className="btn-brutal btn-secondary"
            onClick={() => scrollTo("contact")}
          >
            GET IN TOUCH 💌
          </button>
        </div>
      </div>

      <div className="hero-block">
        <div style={{ fontSize: "4rem", animation: "pulse 3s ease-in-out infinite" }}>
          🛡️🎨
        </div>
      </div>
    </section>
  );
}
