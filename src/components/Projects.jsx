import { useState } from 'react'
import projects from '../data/projects'
import ProjectModal from './ProjectModal'

export default function Projects() {
  const [selected, setSelected] = useState(null)
  const idx = selected !== null ? projects.findIndex((p) => p.id === selected) : -1

  return (
    <section id="projects" className="section-padding section-tint">
      <div className="max-content">
        <div className="section-heading reveal">
          <h2 className="section-kicker">Projects</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} onClick={() => setSelected(p.id)} />
          ))}
        </div>
      </div>

      {selected !== null && (
        <ProjectModal
          project={projects[idx]}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  )
}

function ProjectCard({ project, onClick }) {
  return (
    <button
      onClick={onClick}
      className="project-card reveal text-left group"
    >
      <h3 className="project-card-title">{project.title}</h3>
    </button>
  )
}
