import { useEffect, useRef, useState } from 'react'

const links = ['About', 'Experience', 'Projects', 'Skills', 'Credentials']

export default function Navbar({ dark, setDark }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const menuRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Active section via IntersectionObserver
  useEffect(() => {
    const sections = links.map((l) => document.getElementById(l.toLowerCase())).filter(Boolean)
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    sections.forEach((s) => obs.observe(s))
    return () => obs.disconnect()
  }, [])

  // Close menu on outside click
  useEffect(() => {
    const handler = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const navCls = `site-nav fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
    scrolled ? 'is-scrolled' : ''
  }`

  return (
    <nav className={navCls} ref={menuRef}>
      <div className="max-content flex items-center justify-between h-[4.5rem] px-4 sm:px-6">
        <a href="#top" className="brand-link text-neutral-900 dark:text-white">
          MOHAMMED SALAUDDIN
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className={`text-sm font-medium transition-colors hover:text-accent ${
                active === l.toLowerCase()
                  ? 'text-accent'
                  : 'text-neutral-600 dark:text-neutral-400'
              }`}
            >
              {l}
            </a>
          ))}
          <a href="#contact" className="nav-contact-link">
            Contact <span aria-hidden="true">↗</span>
          </a>
          <DarkToggle dark={dark} setDark={setDark} />
        </div>

        {/* Mobile: dark toggle + hamburger */}
        <div className="flex md:hidden items-center gap-3">
          <DarkToggle dark={dark} setDark={setDark} />
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            className="p-2 rounded-lg text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            {open ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="site-mobile-menu md:hidden border-b px-4 pb-4 flex flex-col gap-3">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className={`text-sm font-medium py-1 transition-colors hover:text-accent ${
                active === l.toLowerCase() ? 'text-accent' : 'text-neutral-700 dark:text-neutral-300'
              }`}
            >
              {l}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="nav-contact-link mt-2"
          >
            Contact <span aria-hidden="true">↗</span>
          </a>
        </div>
      )}
    </nav>
  )
}

function DarkToggle({ dark, setDark }) {
  return (
    <button
      onClick={() => setDark((d) => !d)}
      aria-label="Toggle dark mode"
      aria-pressed={dark}
      className="p-2 rounded-lg text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
    >
      {dark ? (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M12 7a5 5 0 100 10A5 5 0 0012 7z" />
        </svg>
      ) : (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
      )}
    </button>
  )
}
