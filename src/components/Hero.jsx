export default function Hero() {
  return (
    <section
      id="top"
      className="hero-section section-padding relative flex min-h-[calc(100vh-4.5rem)] items-center"
    >
      <div className="max-content hero-layout relative z-10 w-full">
        <div className="hero-copy reveal">
          <p className="hero-eyebrow">
            Software engineering <span aria-hidden="true">/</span> Data science <span aria-hidden="true">/</span> Cloud
          </p>
          <h1>
            Mohammed
            <span>Salauddin</span>
          </h1>
          <p className="hero-description">
            I build dependable software, data pipelines, and automation that turn
            complex problems into useful products.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="hero-button hero-button-primary">
              Explore selected work <span aria-hidden="true">↓</span>
            </a>
            <a href="#contact" className="hero-button hero-button-secondary">
              Get in touch <span aria-hidden="true">↗</span>
            </a>
          </div>
          <p className="hero-meta">
            Based in Hyderabad, India <span aria-hidden="true">·</span> Open to opportunities
          </p>
        </div>

        <aside className="hero-feature reveal" aria-label="Professional focus">
          <div className="hero-feature-top">
            <span>WHAT I DO</span>
            <span>01 — 03</span>
          </div>
          <p className="hero-feature-title">Making complex work<br />feel <span>simple.</span></p>
          <div className="hero-feature-list">
            <span>Software engineering</span>
            <span>Data science &amp; AI</span>
            <span>Cloud infrastructure</span>
          </div>
        </aside>
      </div>
    </section>
  )
}
