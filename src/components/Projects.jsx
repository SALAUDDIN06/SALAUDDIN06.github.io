import projects from '../data/projects'

export default function Projects() {
  return (
    <section id="projects" className="section-padding section-tint">
      <div className="max-content">
        <div className="section-heading reveal">
          <h2 className="section-kicker">Projects</h2>
        </div>
        <div className="project-list">
          {projects.map((p) => (
            <ProjectEntry key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectEntry({ project }) {
  return (
    <article className="project-entry reveal">
      <div className="project-entry-heading">
        <div>
          <h3 className="project-entry-title">{project.title}</h3>
          <p className="project-entry-summary">{project.description}</p>
        </div>
        {project.github && (
          <a className="project-code-link" href={project.github} target="_blank" rel="noopener noreferrer">
            GitHub <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>

      {project.images.length > 0 && (
        <div className="project-entry-gallery">
          {project.images.map((image) => (
            <figure className="project-entry-media" key={image.src}>
              <img src={image.src} alt={image.alt} loading="lazy" />
              {image.caption && <figcaption>{image.caption}</figcaption>}
            </figure>
          ))}
        </div>
      )}

      <div className="project-details-grid">
        <ProjectDetail title="The problem">{project.problem}</ProjectDetail>
        <ProjectDetail title="What it does">
          <ul>
            {project.whatItDoes.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </ProjectDetail>
        <ProjectDetail title="How it works">{project.howItWorks}</ProjectDetail>
      </div>

      {project.results && (
        <div className="project-results">
          <h4>Reported results</h4>
          <div className="project-result-grid">
            {project.results.map((result) => (
              <div className="project-result" key={result.label}>
                <p>{result.label}</p>
                <strong>{result.value}</strong>
                <span>{result.detail}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="project-tech">
        <h4>Tech stack</h4>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => <span key={tag} className="skill-item">{tag}</span>)}
        </div>
      </div>
    </article>
  )
}

function ProjectDetail({ title, children }) {
  return (
    <section className="project-detail">
      <h4>{title}</h4>
      {typeof children === 'string' ? <p>{children}</p> : children}
    </section>
  )
}
