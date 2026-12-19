const experience = [
  {
    role: 'Software Engineer Intern — AI & Automation',
    company: 'Fuzzy Labs',
    location: 'Remote',
    period: 'Apr 2026 – Sep 2026',
    bullets: [
      'Built a Python, Flask, and PostgreSQL AI application for natural-language interaction with network telemetry data.',
      'Integrated LangChain, LLM workflows, retrieval-augmented generation (RAG), and tool calling with read-only SQL queries, charts, and reports.',
      'Developed REST APIs, Server-Sent Events (SSE), and background services for real-time telemetry collection and storage in PostgreSQL and TimescaleDB.',
      'Smoke-tested an air-gapped data-diode environment and validated TCP, UDP, and SYS protocols; investigated and documented issues.',
      'Implemented authentication, role-based access control (RBAC), audit logging, and error handling; tested and debugged services to improve reliability.',
    ],
  },
  {
    role: 'Data Research Analyst Intern',
    company: 'Concentrix Daksh',
    location: 'Hyderabad',
    period: 'Aug 2024 – Sep 2024',
    bullets: [
      'Analyzed structured datasets with Python and SQL, identifying anomalies and data-quality issues.',
      'Automated repetitive data processing and validation with Python scripts, improving consistency and reducing manual effort.',
      'Documented analysis results and validation findings to support accurate reporting and data integrity.',
    ],
  },
]

const awards = [
  { title: 'Amazon ML Summer School', detail: 'Selected and attended · 2025' },
  { title: 'Stanford Code in Place', detail: 'Selected out of 66,000+ applicants · 2026' },
  { title: 'Reliance Foundation Undergraduate Scholar', detail: 'Top 5% nationally' },
]

export default function Experience() {
  return (
    <section id="experience" className="section-padding bg-neutral-50 dark:bg-neutral-900">
      <div className="max-content">
        <div className="section-heading reveal">
          <h2 className="section-kicker">Experience</h2>
        </div>

        <div className="space-y-6 mb-16">
          {experience.map((job) => (
            <div key={job.role} className="resume-entry reveal">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-4">
                <div>
                  <h3 className="font-bold text-neutral-900 dark:text-white text-base">{job.role}</h3>
                  <p className="text-accent font-medium text-sm mt-0.5">{job.company} · {job.location}</p>
                </div>
                <span className="text-xs font-medium text-neutral-400 dark:text-neutral-500 whitespace-nowrap pt-0.5">{job.period}</span>
              </div>
              <ul className="space-y-2 list-disc list-inside marker:text-neutral-300 dark:marker:text-neutral-600">
                {job.bullets.map((b, i) => (
                  <li key={i} className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="reveal">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-500 mb-4">Credentials</h3>
            <p className="max-w-sm text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              A concise list of selected professional and technical certificates.
            </p>
            <a href="#credentials" className="credential-overview-link">
              View certificates <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="reveal">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-500 mb-4">Awards & Achievements</h3>
            <ul className="space-y-3">
              {awards.map((a) => (
                <li key={a.title}>
                  <p className="text-sm font-semibold text-neutral-800 dark:text-neutral-200">{a.title}</p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">{a.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
