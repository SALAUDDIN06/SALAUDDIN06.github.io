export default function Education() {
  return (
    <section id="education" className="section-padding">
      <div className="max-content">
        <div className="section-heading reveal">
          <h2 className="section-kicker">Education</h2>
        </div>
        <div className="space-y-4">
          <div className="resume-entry reveal flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div>
              <h3 className="font-bold text-neutral-900 dark:text-white text-base">Malla Reddy University</h3>
              <p className="text-accent font-medium text-sm mt-1">B.Tech — Computer Science &amp; Engineering (Data Science)</p>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">Hyderabad, India</p>
              <p className="text-sm text-neutral-700 dark:text-neutral-300 mt-3 font-medium">CGPA: 9.12 / 10</p>
            </div>
            <span className="text-xs font-medium text-neutral-400 dark:text-neutral-500 whitespace-nowrap pt-0.5">2022 – 2026</span>
          </div>

          <div className="resume-entry reveal flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div>
              <h3 className="font-bold text-neutral-900 dark:text-white text-base">Sri Chaitanya Junior College</h3>
              <p className="text-accent font-medium text-sm mt-1">Intermediate — MPC (Mathematics, Physics, Chemistry)</p>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">Telangana, India</p>
              <p className="text-sm text-neutral-700 dark:text-neutral-300 mt-3 font-medium">94.3%</p>
            </div>
            <span className="text-xs font-medium text-neutral-400 dark:text-neutral-500 whitespace-nowrap pt-0.5">2020 – 2022</span>
          </div>
        </div>
      </div>
    </section>
  )
}
