export default function About() {
  return (
    <section className="section" id="about" style={{ background: "var(--pink-100)" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <div className="section-header">
          <span className="section-label">// about me</span>
          <h2 className="section-title">The Short Version</h2>
        </div>

        <div className="about-grid">
          <div className="about-card featured">
            <div className="corner-decoration">✦</div>
            <div className="about-card-icon">🔒</div>
            <div className="about-card-title">Engineering → Security</div>
            <div className="about-card-text">
              After building 6 years of building software, I became obsessed with making systems more resilient and secure. 
              Now pursuing a Master's in Cybersecurity to take my passion for tech into another realm. 
            </div>
          </div>

          <div className="about-card">
            <div className="about-card-icon">🎨</div>
            <div className="about-card-title">Digital Artist</div>
            <div className="about-card-text">
              Drawing my OCs as well as fanart is my creative outlet. I work in Procreate and also keep a sketchbook.
              Always appreciate feedback on my art as I am still a beginner! Please contact me if you have any tips on how
              to reliably draw side profiles.
            </div>
          </div>

          <div className="about-card">
            <div className="about-card-icon">🌍</div>
            <div className="about-card-title">Polyglot in Progress</div>
            <div className="about-card-text">
              Native Turkish speaker, fluent in English and conversational in French.
              Currently learning Russian and Italian with the hopes of attaining A2 level soon.
              I spent my childhood split between Turkey and the US, and am currently based on Australia.
              My journey across the world has given me a wide appreciation of languages and history.
              I also blame growing up as a Hetalia fan for this. 
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
