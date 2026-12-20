import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { DriverScreens, PassengerScreens } from '../components/AppScreens'
import { TaxiBgRing, TaxiMotionCircle } from '../components/TaxiMotion'

const megaMenu = [
  {
    id: 'about',
    title: 'ABOUT JOY RIDE',
    links: [
      ['About Us', '/about'],
      ['Joy Ride Values', '/about#values'],
      ['Mission', '/about#mission'],
      ['Safety', '#safety'],
      ['Cities', '#services'],
    ],
  },
  {
    id: 'services',
    title: 'SERVICES',
    links: [
      ['Rides', '#passenger'],
      ['Drive', '#driver'],
      ['Express', '/express'],
      ['Ride types', '#rides'],
      ['Become a Driver', '#driver'],
    ],
  },
  {
    id: 'contact',
    title: 'CONTACT US',
    links: [
      ['Contact', '#contact'],
      ['Download', '#apps'],
      ['Feedback', '#contact'],
    ],
  },
]

const newsFeature = {
  title:
    'Joy Ride expands citywide ride coverage — verified drivers and clear ETB fares across Addis Ababa',
  date: '2026 / 12 / 18',
}

const newsSide = [
  {
    title: 'Joy Ride Driver payouts go live on Telebirr and CBE Birr',
    date: '2026 / 11 / 02',
  },
  {
    title: 'In-app SOS and Call 112 safety toolkit rolled out for every trip',
    date: '2026 / 09 / 14',
  },
  {
    title: 'Fleet partners join Joy Ride Admin for live ops and KYC',
    date: '2026 / 07 / 21',
  },
]

const resources = [
  {
    date: '2026/12/01',
    title: 'How to set Emergency Contacts in Joy Ride?',
    img: '/media/photos/res-safety.jpg',
  },
  {
    date: '2026/11/10',
    title: 'Share your live trip map with family',
    img: '/media/photos/res-map.jpg',
  },
  {
    date: '2026/10/05',
    title: 'Cashless rides: Telebirr · CBE Birr',
    img: '/media/photos/res-pay.jpg',
  },
  {
    date: '2026/09/18',
    title: 'Become a verified Joy Ride driver',
    img: '/media/photos/res-driver.jpg',
  },
]

const rideOptions = [
  {
    name: 'Joy Express',
    body: 'Fast, affordable everyday rides with quick response and clear ETB prices.',
    img: '/media/photos/car-silver.jpg',
  },
  {
    name: 'Joy Comfort',
    body: 'Extra space and a smoother ride for airport runs and longer trips.',
    img: '/media/photos/passenger-ride.jpg',
  },
  {
    name: 'Joy Taxi',
    body: 'City taxi on demand — metered-style clarity with in-app safety tools.',
    img: '/media/photos/taxi-yellow.jpg',
  },
]

const rideCards = [
  {
    name: 'Joy Express',
    tag: 'Everyday',
    body: 'Quick pickup. Clear ETB fare before you confirm. Built for daily trips across Addis.',
    img: '/media/photos/car-silver.jpg',
    href: '/express',
  },
  {
    name: 'Joy Comfort',
    tag: 'Premium',
    body: 'Spacious cabin and smoother rides for airport runs, meetings, and family trips.',
    img: '/media/photos/passenger-ride.jpg',
    href: '/express',
  },
  {
    name: 'Joy Taxi',
    tag: 'City',
    body: 'On-demand city taxi with verified drivers, live map, and in-app safety tools.',
    img: '/media/photos/taxi-yellow.jpg',
    href: '#passenger',
  },
  {
    name: 'Airport & longer trips',
    tag: 'Travel',
    body: 'Reliable rides to Bole Airport and across the city — fare shown up front.',
    img: '/media/photos/about-family-car.jpg',
    href: '#passenger',
  },
]

const socialSlides = [
  {
    n: '01',
    title: 'Flexible Jobs Creation',
    img: '/media/photos/social-01.jpg',
  },
  {
    n: '02',
    title: 'Accessible Ride Services',
    img: '/media/photos/social-02.jpg',
  },
  {
    n: '03',
    title: 'Mobility with Care',
    img: '/media/photos/social-03.jpg',
  },
]

export function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuCat, setMenuCat] = useState('about')
  const [optionIdx, setOptionIdx] = useState(0)
  const resourcesRef = useRef<HTMLDivElement>(null)
  const socialRef = useRef<HTMLDivElement>(null)

  const scrollTrack = (ref: React.RefObject<HTMLDivElement | null>, dir: 1 | -1) => {
    ref.current?.scrollBy({ left: dir * 340, behavior: 'smooth' })
  }

  const option = rideOptions[optionIdx]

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

      {/* Hero */}
      <section id="top" className="didi-hero">
        <video
          className="didi-hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        >
          <source src="/media/hero-road.mp4" type="video/mp4" />
        </video>
        <div className="didi-hero-scrim" aria-hidden="true" />
        <div className="didi-hero-motion" aria-hidden="true" />
        <div className="didi-hero-streaks" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <header className="didi-header">
          <a href="#top" className="didi-logo">
            <span className="didi-logo-mark">J</span>
            joy ride
          </a>
          <div className="didi-header-right">
            <span className="didi-lang">EN</span>
            <button type="button" className="didi-burger" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
              <span />
              <span />
            </button>
          </div>
        </header>
        <div className="didi-ring-wrap">
          <div className="didi-ring">
            <h1>
              More than
              <br />
              a journey
            </h1>
            <a href="#news" className="didi-search" aria-label="Explore">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </a>
          </div>
        </div>
        <a href="#news" className="didi-scroll" aria-label="Scroll down">
          ⌄
        </a>
      </section>

      <main>
        {/* NEWS — DiDi 3-column */}
        <section id="news" className="bg-surface py-16 sm:py-20">
          <div className="shell">
            <h2 className="didi-section-title">News</h2>
            <div className="news-grid">
              <article className="news-feature">
                <h3>{newsFeature.title}</h3>
                <div className="meta">
                  <span>{newsFeature.date}</span>
                  <a href="#apps" className="didi-orange-disc" aria-label="Learn more">
                    →
                  </a>
                </div>
              </article>

              <div className="flex justify-center py-4">
                <TaxiMotionCircle label="taxi · etb" src="/media/photos/news-taxi.jpg" />
              </div>

              <div>
                <div className="news-list-label">News List →</div>
                {newsSide.map((n) => (
                  <article key={n.title} className="news-side-item">
                    <h4>{n.title}</h4>
                    <div className="meta">
                      <span>{n.date}</span>
                      <a href="#apps" className="text-[12px] font-semibold text-didi">
                        Learn More
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* RESOURCES — carousel + taxi ring bg */}
        <section id="resources" className="panel bg-band">
          <TaxiBgRing />
          <div className="shell relative z-10">
            <div className="didi-section-head">
              <h2 className="didi-section-title dark">Resources</h2>
              <a href="#safety" className="didi-learn">
                Learn More →
              </a>
            </div>
            <div ref={resourcesRef} className="carousel-track">
              {resources.map((r, i) => (
                <article key={r.title} className="res-tile">
                  <div className="res-thumb">
                    <img src={r.img} alt="" className="res-thumb-img" />
                    <div className="res-play">
                      <span>▶</span>
                    </div>
                    {i === 0 && <div className="slide-index !left-3 !top-3">01</div>}
                  </div>
                  <p className="res-meta m-0">{r.date}</p>
                  <h3 className="res-title">{r.title}</h3>
                </article>
              ))}
            </div>
            <div className="carousel-nav">
              <button type="button" aria-label="Previous" onClick={() => scrollTrack(resourcesRef, -1)}>
                ‹
              </button>
              <button type="button" aria-label="Next" onClick={() => scrollTrack(resourcesRef, 1)}>
                ›
              </button>
            </div>
          </div>
        </section>

        {/* MORE OPTIONS — taxi product slider */}
        <section id="options" className="options-panel">
          <div className="shell">
            <h2 className="didi-section-title dark">More options</h2>
          </div>
          <div className="options-watermark">{option.name}</div>
          <div className="shell">
            <div className="options-stage">
              <button
                type="button"
                className="text-[28px] text-[#b3b3b3] hover:text-didi"
                aria-label="Previous ride"
                onClick={() => setOptionIdx((i) => (i + rideOptions.length - 1) % rideOptions.length)}
              >
                ‹
              </button>
              <img
                key={option.img}
                src={option.img}
                alt={option.name}
                className="options-car-photo"
              />
              <button
                type="button"
                className="text-[28px] text-[#b3b3b3] hover:text-didi"
                aria-label="Next ride"
                onClick={() => setOptionIdx((i) => (i + 1) % rideOptions.length)}
              >
                ›
              </button>
            </div>
            <div className="options-copy">
              <h3>{option.name}</h3>
              <p>{option.body}</p>
            </div>
          </div>
        </section>

        {/* SOCIAL VALUE — image carousel + taxi ring */}
        <section id="social" className="panel bg-band">
          <TaxiBgRing />
          <div className="shell relative z-10">
            <div className="didi-section-head">
              <h2 className="didi-section-title dark">Social value</h2>
              <Link to="/about" className="didi-learn">
                Learn More →
              </Link>
            </div>
            <div className="relative mt-6">
              <div className="slide-index">{socialSlides[0].n}</div>
              <div ref={socialRef} className="carousel-track !pt-2">
                {socialSlides.map((s) => (
                  <article key={s.title} className="social-slide">
                    <div className="social-photo-wrap">
                      <img src={s.img} alt="" className="social-photo" />
                      <div className="social-photo-caption">
                        <p className="m-0 text-[12px] uppercase tracking-[0.14em] opacity-80">Joy Ride</p>
                        <p className="mt-2 m-0 text-[22px] font-bold sm:text-[28px]">{s.title}</p>
                        <p className="mt-3 m-0 text-[13px] opacity-85">Taxi · drivers · community in Addis</p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <div className="carousel-nav">
              <button type="button" aria-label="Previous" onClick={() => scrollTrack(socialRef, -1)}>
                ‹
              </button>
              <button type="button" aria-label="Next" onClick={() => scrollTrack(socialRef, 1)}>
                ›
              </button>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="bg-surface py-16 sm:py-20">
          <div className="shell">
            <h2 className="didi-section-title dark">Services</h2>
            <div className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {[
                ['Rides', 'Request in seconds. Clear ETB prices before you go.', '#passenger'],
                ['Drive', 'Go online, accept jobs, and cash out on your schedule.', '#driver'],
                ['Express', 'Everyday rides built for Addis Ababa.', '/express'],
                ['Safety', 'Trip share, SOS, and Call 112 on every trip.', '#safety'],
                ['Ride types', 'Express, Comfort, Taxi — clear ETB fares.', '#rides'],
                ['Cities', 'Live in Addis Ababa. More cities next.', '#contact'],
              ].map(([title, body, href]) =>
                href.startsWith('/') ? (
                  <Link key={title} to={href} className="block">
                    <h3 className="m-0 text-[18px] font-bold text-ink">{title}</h3>
                    <p className="mt-2 m-0 text-[14px] leading-6 text-ink-soft">{body}</p>
                    <p className="mt-3 m-0 text-[13px] font-semibold text-didi">Learn More →</p>
                  </Link>
                ) : (
                  <a key={title} href={href} className="block">
                    <h3 className="m-0 text-[18px] font-bold text-ink">{title}</h3>
                    <p className="mt-2 m-0 text-[14px] leading-6 text-ink-soft">{body}</p>
                    <p className="mt-3 m-0 text-[13px] font-semibold text-didi">Learn More →</p>
                  </a>
                ),
              )}
            </div>
          </div>
        </section>

        <section id="passenger" className="bg-band py-16 sm:py-20">
          <div className="shell">
            <p className="m-0 text-[12px] font-bold uppercase tracking-[0.14em] text-didi">Product</p>
            <h2 className="didi-section-title dark !mt-3">Passenger app</h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-7 text-ink-soft">
              Request a ride, see the fare in ETB, follow your driver on the map, and pay with TeleBirr or CBE Birr.
            </p>
            <div className="mt-10">
              <PassengerScreens />
            </div>
          </div>
        </section>

        <section id="driver" className="bg-surface py-16 sm:py-20">
          <div className="shell">
            <p className="m-0 text-[12px] font-bold uppercase tracking-[0.14em] text-didi">Product</p>
            <h2 className="didi-section-title dark !mt-3">Driver app</h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-7 text-ink-soft">
              A separate app for drivers — go online, accept jobs, complete KYC, and cash out earnings.
            </p>
            <div className="mt-10">
              <DriverScreens />
            </div>
            <a
              href="#contact"
              className="mt-10 inline-flex h-12 items-center rounded-full bg-didi px-7 text-[15px] font-bold text-white hover:bg-didi-deep"
            >
              Become a Driver
            </a>
          </div>
        </section>

        <section id="safety" className="bg-band py-16 sm:py-20">
          <div className="shell">
            <p className="m-0 text-[12px] font-bold uppercase tracking-[0.14em] text-didi">Trust</p>
            <h2 className="didi-section-title dark !mt-3">Safety on every trip</h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-7 text-ink-soft">
              Verified drivers, live trip sharing, in-app SOS, and Call 112 — monitored by the Admin safety desk.
            </p>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ['Driver details', 'Name, plate, and rating before pickup.'],
                ['Trip sharing', 'Live map link for family and friends.'],
                ['In-app SOS', 'Alert the Safety desk in one tap.'],
                ['Call 112', 'Ethiopia emergency — always available.'],
              ].map(([t, b]) => (
                <div key={t}>
                  <h3 className="m-0 text-[17px] font-bold">{t}</h3>
                  <p className="mt-2 m-0 text-[14px] leading-6 text-ink-soft">{b}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="rides" className="bg-surface py-16 sm:py-20">
          <div className="shell">
            <p className="m-0 text-[12px] font-bold uppercase tracking-[0.14em] text-didi">Rides</p>
            <h2 className="didi-section-title dark !mt-3">Choose how you move</h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-7 text-ink-soft">
              Large ride options for everyday trips, comfort rides, city taxi, and airport runs — fare shown before
              you confirm.
            </p>
            <div className="ride-card-grid mt-10">
              {rideCards.map((r) =>
                r.href.startsWith('/') ? (
                  <Link key={r.name} to={r.href} className="ride-card">
                    <img src={r.img} alt="" className="ride-card-img" />
                    <div className="ride-card-scrim" />
                    <div className="ride-card-copy">
                      <span>{r.tag}</span>
                      <h3>{r.name}</h3>
                      <p>{r.body}</p>
                    </div>
                  </Link>
                ) : (
                  <a key={r.name} href={r.href} className="ride-card">
                    <img src={r.img} alt="" className="ride-card-img" />
                    <div className="ride-card-scrim" />
                    <div className="ride-card-copy">
                      <span>{r.tag}</span>
                      <h3>{r.name}</h3>
                      <p>{r.body}</p>
                    </div>
                  </a>
                ),
              )}
            </div>
          </div>
        </section>

        <section id="apps" className="bg-band py-16 sm:py-20">
          <div className="shell text-center">
            <h2 className="didi-section-title dark inline-block">Feature designs for Figma</h2>
            <p className="mx-auto mt-6 max-w-lg text-[15px] leading-7 text-ink-soft">
              Boss-ready feature slides — request, fares, safety, payments, driver. Screenshot into Figma or Canva, or
              import with html.to.design.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={`${import.meta.env.BASE_URL}boss-features.html`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center rounded-full bg-didi px-7 text-[15px] font-bold text-white hover:bg-didi-deep"
              >
                Feature slides
              </a>
              <a
                href={`${import.meta.env.BASE_URL}figma-mobile.html`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center rounded-full border border-line-2 bg-surface px-7 text-[15px] font-bold text-ink"
              >
                Full mobile kit
              </a>
              <a
                href="#passenger"
                className="inline-flex h-12 items-center rounded-full border border-line-2 bg-surface px-7 text-[15px] font-bold text-ink"
              >
                On this page
              </a>
            </div>
          </div>
        </section>

        <section id="contact" className="bg-surface py-14">
          <div className="shell grid gap-10 sm:grid-cols-3">
            <div>
              <h2 className="m-0 text-[16px] font-bold text-ink">Support</h2>
              <p className="mt-2 m-0 text-[14px] leading-6 text-ink-soft">
                In-app help for riders and drivers. City operations desk in Addis Ababa.
              </p>
            </div>
            <div>
              <h2 className="m-0 text-[16px] font-bold text-ink">Follow</h2>
              <p className="mt-2 m-0 text-[14px] text-ink-soft">News · Resources · Social value</p>
            </div>
            <div>
              <h2 className="m-0 text-[16px] font-bold text-ink">Feedback</h2>
              <a href="#apps" className="mt-2 inline-block text-[14px] font-semibold text-didi">
                Send feedback →
              </a>
            </div>
          </div>
        </section>
      </main>

      <a href="#top" className="back-top" aria-label="Back to top">
        ↑
      </a>

      <footer className="bg-night py-14 text-on-dark">
        <div className="shell grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-2">
            <p className="m-0 flex items-center gap-2 text-[18px] font-bold text-white">
              <span className="didi-logo-mark !h-7 !w-7 !text-[12px]">J</span>
              joy ride
            </p>
            <p className="mt-3 m-0 max-w-sm text-[13px] leading-6">
              Mobility for Ethiopia. Passenger and Driver mobile apps — built for Addis Ababa.
            </p>
          </div>
          <div>
            <p className="m-0 text-[12px] font-bold uppercase tracking-[0.1em] text-white">Product</p>
            <ul className="mt-3 list-none space-y-2 p-0">
              <li>
                <a href="#passenger" className="text-[13px] hover:text-didi">
                  Passenger
                </a>
              </li>
              <li>
                <a href="#driver" className="text-[13px] hover:text-didi">
                  Driver
                </a>
              </li>
              <li>
                <a href="#rides" className="text-[13px] hover:text-didi">
                  Ride types
                </a>
              </li>
              <li>
                <a href={`${import.meta.env.BASE_URL}boss-features.html`} className="text-[13px] hover:text-didi">
                  Feature designs
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="m-0 text-[12px] font-bold uppercase tracking-[0.1em] text-white">Company</p>
            <ul className="mt-3 list-none space-y-2 p-0">
              <li>
                <Link to="/about" className="text-[13px] hover:text-didi">
                  About Us
                </Link>
              </li>
              <li>
                <a href="#safety" className="text-[13px] hover:text-didi">
                  Safety
                </a>
              </li>
              <li>
                <a href="#contact" className="text-[13px] hover:text-didi">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="shell mt-10 border-t border-white/10 pt-6 text-[12px]">
          <p className="m-0">© {new Date().getFullYear()} Joy Ride Ethiopia · All rights reserved</p>
        </div>
      </footer>
    </div>
  )
}
