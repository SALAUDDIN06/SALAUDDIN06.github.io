export default function About() {
  return (
    <section id="about" className="section-padding section-tint">
      <div className="max-content">
        <div className="section-heading reveal">
          <h2 className="section-kicker">About</h2>
        </div>
        <div className="about-layout">
          <div className="reveal about-copy">
            <p>
              I&apos;m a 2026 Computer Science &amp; Engineering graduate in Data
              Science from Malla Reddy University, Hyderabad. I build AI-enabled
              applications, data systems, and cloud-connected software for
              practical problems.
            </p>
            <p>
              At Fuzzy Labs, I worked with LangChain, large language models,
              retrieval-augmented generation, and network telemetry, alongside
              backend development and protocol testing. I focus on building
              useful, secure, and dependable systems.
            </p>
          </div>
          <div className="reveal about-facts" aria-label="Career snapshot">
            <div className="about-fact">
              <span className="about-fact-value">9.12</span>
              <span className="about-fact-label">B.Tech CGPA / 10</span>
            </div>
            <div className="about-fact">
              <span className="about-fact-value">2026</span>
              <span className="about-fact-label">Computer Science graduate</span>
            </div>
            <div className="about-fact">
              <span className="about-fact-value">HYD</span>
              <span className="about-fact-label">Based in Hyderabad, India</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
