import skills from '../data/skills'

export default function Skills() {
  return (
    <section id="skills" className="section-padding">
      <div className="max-content">
        <div className="section-heading reveal">
          <h2 className="section-kicker">Skills</h2>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {skills.map((group) => (
            <div key={group.category} className="skill-group reveal">
              <h3 className="text-sm font-bold text-neutral-800 dark:text-neutral-200 mb-4">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span key={skill} className="skill-item font-semibold">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
