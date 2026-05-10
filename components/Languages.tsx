const languages = [
  { name: "Türkçe",    level: "Native",          flag: "🇹🇷", progress: 100  },
  { name: "English",  level: "FLuent",         flag: "🇬🇧", progress: 95 },
  { name: "Français", level: "Intermediate",    flag: "🇫🇷", progress: 55  },
  { name: "Русский",  level: "Learning ✨",     flag: "🇷🇺", progress: 25  },
   { name: "Italiano",  level: "Learning ✨",     flag: "🇮🇹", progress: 20  }
];

export default function Languages() {
  return (
    <section className="section" id="languages">
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <div className="section-header">
          <span className="section-label">// Languages</span>
          <h2 className="section-title">I 💖 languages</h2>
        </div>

        <div className="languages-grid">
          {languages.map((lang, i) => (
            <div key={lang.name} className="lang-card">
              <div className="lang-flag">{lang.flag}</div>
              <div className="lang-info">
                <div className="lang-name">{lang.name}</div>
                <div className="lang-level-label">{lang.level}</div>
                <div className="lang-bar">
                  <div
                    className="lang-fill"
                    style={{
                      width: `${lang.progress}%`,
                      animationDelay: `${i * 0.15 + 0.5}s`,
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
