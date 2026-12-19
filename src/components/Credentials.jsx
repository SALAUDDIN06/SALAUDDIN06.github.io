import credentials from '../data/credentials'

export default function Credentials() {
  return (
    <section id="credentials" className="section-padding section-tint">
      <div className="max-content">
        <div className="section-heading reveal">
          <h2 className="section-kicker">Certificates &amp; credentials</h2>
        </div>

        <div className="credential-list">
          {credentials.map((credential) => (
            <article key={credential.title} className="credential-row reveal">
              <div>
                <p className="credential-issuer">{credential.issuer}</p>
                <h3>{credential.title}</h3>
              </div>
              <div className="credential-actions">
                <a
                  href={`/certificates/${credential.file}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${credential.title} certificate PDF`}
                >
                  Certificate PDF <span aria-hidden="true">↗</span>
                </a>
                {credential.verificationUrl && (
                  <a
                    href={credential.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Verify ${credential.title}`}
                  >
                    Verify <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
