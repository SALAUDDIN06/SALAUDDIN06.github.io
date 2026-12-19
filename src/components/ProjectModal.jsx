import { useEffect } from 'react'

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handler)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handler)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="modal-box relative bg-white dark:bg-neutral-900 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-neutral-200 dark:border-neutral-700"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cover image */}
        <div className="aspect-video w-full overflow-hidden rounded-t-2xl bg-neutral-100 dark:bg-neutral-800">
          <img
            src={project.image}
            alt={project.title}
            className={`w-full h-full ${project.showPreview ? 'object-contain' : 'object-cover'}`}
            onError={(e) => { e.target.style.display = 'none' }}
          />
        </div>

        <div className="p-6 sm:p-8">
          <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-3">{project.title}</h3>
          <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-6">{project.fullDescription}</p>

          {/* Tech stack */}
          <div className="mb-6">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-500 mb-3">Tech Stack</h4>
            <div className="flex flex-wrap gap-3">
              {project.tech.map((t) => (
                <div key={t.name} className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
                  {t.icon && <i className={`${t.icon} text-lg`} />}
                  <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">{t.name}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Close */}
        <button onClick={onClose} aria-label="Close modal"
          className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full bg-white/90 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400 hover:text-accent transition-colors shadow">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>

      </div>
    </div>
  )
}
