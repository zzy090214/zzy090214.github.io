import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/about', label: 'About Me' },
  { to: '/contact', label: 'Contact' },
]

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-[55] bg-surface/90 backdrop-blur-md transition-shadow duration-300 ${
          scrolled ? 'shadow-[0_20px_40px_rgba(0,0,0,0.03)]' : ''
        }`}
      >
        <nav className="mx-auto flex w-full max-w-container-max items-center justify-between px-margin-mobile py-stack-md md:px-margin-desktop">
          <Link
            to="/"
            className="cursor-pointer font-headline-md text-headline-md tracking-tighter text-primary transition-opacity active:opacity-70"
          >
            ALEX RIVERA
          </Link>
          <div className="hidden items-center gap-gutter md:flex">
            {LINKS.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  [
                    'cursor-pointer pb-1 font-label-caps text-label-caps transition-colors duration-300',
                    isActive
                      ? 'border-b border-tertiary text-primary'
                      : 'border-b border-transparent text-secondary hover:text-primary',
                  ].join(' ')
                }
              >
                {label}
              </NavLink>
            ))}
          </div>
          <button
            type="button"
            className="p-2 text-primary md:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X className="size-6" strokeWidth={1.5} /> : <Menu className="size-6" strokeWidth={1.5} />}
          </button>
        </nav>
      </header>
      {/* Mobile fullscreen menu */}
      <div
        className={`fixed inset-0 z-[60] flex flex-col items-center justify-center gap-stack-md bg-surface transition-opacity duration-300 md:hidden ${
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!mobileOpen}
      >
        <button
          type="button"
          className="absolute right-margin-mobile top-margin-mobile p-2 text-primary"
          onClick={() => setMobileOpen(false)}
          aria-label="Close navigation"
        >
          <X className="size-10" strokeWidth={1} />
        </button>
        {LINKS.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              [
                'border-b pb-2 font-label-caps text-headline-md',
                isActive
                  ? 'border-tertiary text-primary'
                  : 'border-transparent text-secondary hover:text-primary',
              ].join(' ')
            }
          >
            {label}
          </NavLink>
        ))}
      </div>
    </>
  )
}
