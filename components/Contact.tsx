export default function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="contact-block">
        <h2 className="contact-title">Let&apos;s Connect! 💌</h2>
        <p className="contact-text">
          Whether you want to talk cybersecurity, commission some art, practice
          Russian together, or just say hi — I&apos;d love to hear from you!
        </p>
        <div className="contact-links">
          <a className="contact-btn" href="mailto:hello@example.com">
            📧 Email
          </a>
          <a
            className="contact-btn"
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            🐙 GitHub
          </a>
          <a
            className="contact-btn"
            href="https://linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            💼 LinkedIn
          </a>
          <a className="contact-btn" href="#">
            🎨 Art Portfolio
          </a>
        </div>
      </div>
    </section>
  );
}
