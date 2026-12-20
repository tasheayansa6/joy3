import { useState } from 'react'
import { Link } from 'react-router-dom'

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

const pillars = [
  {
    title: 'Anytime, Anywhere',
    img: '/media/photos/passenger-ride.jpg',
  },
  {
    title: 'A Tap to Go',
    img: '/media/photos/about-interior.jpg',
  },
  {
    title: 'Comfortable Experience',
    img: '/media/photos/car-silver.jpg',
  },
  {
    title: 'Standardized Service',
    img: '/media/photos/news-taxi.jpg',
  },
]

const experienceSlides = [
  {
    title: 'Excellent ride experience',
    body: 'Suggested pick-up points, fast and convenient',
    phoneTitle: 'Where to?',
    phoneHint: 'Bole · Airport · Piassa',
  },
  {
    title: 'Clear ETB fares',
    body: 'See the price before you confirm — Telebirr & CBE Birr',
    phoneTitle: 'Joy Express',
    phoneHint: 'ETB 185 · 8 min',
  },
  {
    title: 'Live trip map',
    body: 'Share your ride and track the driver in real time',
    phoneTitle: 'Trip live',
    phoneHint: 'Dawit · AA-4521 · 3 min',
  },
  {
    title: 'Safety on every trip',
    body: 'SOS, Call 112, and verified driver details',
    phoneTitle: 'Safety',
    phoneHint: 'Share trip · SOS · 112',
  },
]

const selectCols = [
  {
    title: 'New and Spacious Vehicles',
    items: ['Spacious rear seats', 'Clean quality vehicles', 'Generous legroom'],
  },
  {
    title: 'Selected Drivers',
    items: ['Top-rated drivers', 'Verified KYC training'],
  },
  {
    title: 'Friendly Services',
    items: ['Clear ETB pricing', 'Cost-effective everyday rides'],
  },
]

export function Express() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuCat, setMenuCat] = useState('services')
  const [pillar, setPillar] = useState(2)
  const [expIdx, setExpIdx] = useState(0)

  const slide = experienceSlides[expIdx]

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

      {/* 1 — Hero circle */}
      <section className="ex-hero">
        <img src="/media/photos/about-family-car.jpg" alt="" className="ex-hero-bg" />
        <div className="ex-hero-scrim" aria-hidden="true" />
        <header className="didi-header">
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
        <div className="ex-ring-wrap">
          <div className="ex-ring">
            <h1>Joy EXPRESS</h1>
            <hr className="ex-ring-rule" />
            <p>
              Save Time for a Better Life
              <br />
              A Lifestyle Connecting the Good Things in Life
            </p>
            <a href="#download" className="ex-cta">
              <span className="ex-cta-qr" aria-hidden="true" />
              Download App
            </a>
          </div>
        </div>
      </section>

      {/* 2 — Lifestyle split */}
      <section className="ex-split">
        <div className="ex-split-photo">
          <img src="/media/photos/values-window.jpg" alt="" />
        </div>
        <div className="ex-split-copy">
          <h2>A Lifestyle Connecting the Good Things in Life</h2>
          <p>
            In a fast-moving city like Addis Ababa, Joy Express helps you reclaim time — effective, affordable,
            and comfortable rides with the flexibility you need every day.
          </p>
          <p>
            <strong>Joy Select</strong> is built for riders who want a smoother cabin and carefully verified
            drivers, without losing the value of everyday Express.
          </p>
          <p>
            <strong>Joy Share</strong> lets you share a seat for a fare discount while cutting congestion on busy
            corridors across the city.
          </p>
          <p className="ex-note">Note: Joy Select rolls out first in Addis Ababa.</p>
        </div>
      </section>

      {/* 3 — Horizontal pillars */}
      <section className="ex-pillars" aria-label="Express pillars">
        {pillars.map((p, i) => (
          <button
            key={p.title}
            type="button"
            className={`ex-pillar ${pillar === i ? 'active' : ''}`}
            onClick={() => setPillar(i)}
            style={{ backgroundImage: `url(${p.img})` }}
          >
            <span className="ex-pillar-scrim" />
            <span className="ex-pillar-title">{p.title}</span>
            {pillar === i && <span className="ex-pillar-accent" aria-hidden="true" />}
          </button>
        ))}
      </section>

      {/* 4 — Phone experience */}
      <section className="ex-experience">
        <div className="ex-experience-inner">
          <div className="ex-experience-copy">
            <h2>{slide.title}</h2>
            <p>{slide.body}</p>
            <div className="ex-experience-nav">
              <button
                type="button"
                aria-label="Previous"
                onClick={() => setExpIdx((i) => (i + experienceSlides.length - 1) % experienceSlides.length)}
              >
                ‹
              </button>
              <button
                type="button"
                aria-label="Next"
                onClick={() => setExpIdx((i) => (i + 1) % experienceSlides.length)}
              >
                ›
              </button>
            </div>
          </div>
          <div className="ex-phone" key={slide.phoneTitle}>
            <div className="ex-phone-bezel">
              <div className="ex-phone-status">
                <span>9:41</span>
                <span className="ex-phone-notch" />
                <span>●●</span>
              </div>
              <div className="ex-phone-map">
                <div className="ex-phone-pin" />
                <div className="ex-phone-sheet">
                  <p className="ex-phone-brand">joy ride</p>
                  <p className="ex-phone-h">{slide.phoneTitle}</p>
                  <p className="ex-phone-sub">{slide.phoneHint}</p>
                  <div className="ex-phone-grid">
                    {['Taxi', 'Express', 'Comfort', 'Share'].map((t) => (
                      <span key={t} className={t === 'Express' ? 'on' : ''}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="ex-experience-dots" aria-hidden="true">
          {experienceSlides.map((_, i) => (
            <button
              key={i}
              type="button"
              className={i === expIdx ? 'on' : ''}
              onClick={() => setExpIdx(i)}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* 5 — Joy Select */}
      <section className="ex-select">
        <img src="/media/photos/hero-city.jpg" alt="" className="ex-select-bg" />
        <div className="ex-select-scrim" />
        <div className="ex-select-inner">
          <h2>Joy Select</h2>
          <div className="ex-select-cols">
            {selectCols.map((col) => (
              <div key={col.title} className="ex-select-col">
                <h3>{col.title}</h3>
                <ul>
                  {col.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="download" className="ex-download">
        <div className="shell text-center">
          <h2 className="didi-section-title dark inline-block">Ride with Joy Express</h2>
          <p className="mx-auto mt-5 max-w-lg text-[15px] text-ink-soft">
            Everyday rides across Addis — clear ETB fares, verified drivers, Telebirr & CBE Birr.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/#passenger"
              className="inline-flex h-12 items-center rounded-full bg-didi px-7 text-[15px] font-bold text-white hover:bg-didi-deep"
            >
              Download Joy Ride for Rider
            </Link>
            <Link
              to="/"
              className="inline-flex h-12 items-center rounded-full border border-line-2 bg-surface px-7 text-[15px] font-bold text-ink"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </section>

      <footer className="bg-night py-10 text-on-dark">
        <div className="shell flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="m-0 flex items-center gap-2 text-[16px] font-bold text-white">
            <span className="didi-logo-mark !h-7 !w-7 !text-[12px]">J</span>
            joy ride
          </p>
          <div className="flex flex-wrap gap-4 text-[13px]">
            <Link to="/about" className="text-didi hover:underline">
              About Us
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
