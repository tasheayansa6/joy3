import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AboutSections } from '../components/AboutSections'

const megaMenu = [
  {
    id: 'about',
    title: 'ABOUT JOY RIDE',
    links: [
      ['About Us', '/about'],
      ['Joy Ride Values', '/about#values'],
      ['Mission', '/about#mission'],
      ['Safety', '/#safety'],
      ['Cities', '/#services'],
    ],
  },
  {
    id: 'services',
    title: 'SERVICES',
    links: [
      ['Rides', '/#passenger'],
      ['Drive', '/#driver'],
      ['Express', '/express'],
      ['Ride types', '/#rides'],
      ['Become a Driver', '/#driver'],
    ],
  },
  {
    id: 'contact',
    title: 'CONTACT US',
    links: [
      ['Contact', '/#contact'],
      ['Download', '/#apps'],
      ['Feedback', '/#contact'],
    ],
  },
]

export function About() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuCat, setMenuCat] = useState('about')

  return (
    <div className="min-h-svh overflow-x-clip bg-surface text-ink">
      <div className={`didi-menu ${menuOpen ? 'open' : ''}`} aria-hidden={!menuOpen}>
        <div className="didi-menu-top">
          <button type="button" className="didi-menu-close" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
            ×
          </button>
        </div>
        <nav className="didi-mega" aria-label="Site">
          {megaMenu.map((col) => (
            <div key={col.id} className={`didi-mega-col ${menuCat === col.id ? 'active' : ''}`}>
              <button type="button" className="cat" onClick={() => setMenuCat(col.id)}>
                {col.title}
              </button>
              {menuCat === col.id && (
                <div className="didi-mega-sub">
                  {col.links.map(([label, href]) =>
                    href.startsWith('/') ? (
                      <Link key={label} to={href} onClick={() => setMenuOpen(false)}>
                        {label}
                      </Link>
                    ) : (
                      <a key={label} href={href} onClick={() => setMenuOpen(false)}>
                        {label}
                      </a>
                    ),
                  )}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>

      <header className="didi-header !relative !bg-night">
        <Link to="/" className="didi-logo">
          <span className="didi-logo-mark">J</span>
          joy ride
        </Link>
        <div className="didi-header-right">
          <span className="didi-lang">EN</span>
          <button type="button" className="didi-burger" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
            <span />
            <span />
          </button>
        </div>
      </header>

      <AboutSections />

      <footer className="bg-night py-10 text-on-dark">
        <div className="shell flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="m-0 flex items-center gap-2 text-[16px] font-bold text-white">
            <span className="didi-logo-mark !h-7 !w-7 !text-[12px]">J</span>
            joy ride
          </p>
          <div className="flex flex-wrap gap-4 text-[13px]">
            <Link to="/express" className="text-didi hover:underline">
              Express
            </Link>
            <Link to="/" className="text-didi hover:underline">
              ← Home
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
