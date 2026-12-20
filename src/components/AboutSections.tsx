const valuesHex = [
  'User Value Creation',
  'Data-driven Thinking',
  'Win-win Collaboration',
  'Integrity',
  'Growth',
  'Diversity',
]

const interpretations = [
  {
    title: 'Creating Customer Value',
    icon: 'user',
    points: [
      'Clear ETB fares before every ride.',
      'Verified drivers and trip sharing.',
      'Support that answers in Ethiopia.',
    ],
  },
  {
    title: 'Data-driven Thinking',
    icon: 'chart',
    points: [
      'Live ops from Admin web.',
      'Route and ETA grounded in city data.',
      'Safety signals that improve over time.',
    ],
  },
  {
    title: 'Win-win Collaboration',
    icon: 'hand',
    points: [
      'Drivers keep tips and cash out fast.',
      'Partners grow fleets on one desk.',
      'Riders and drivers share one brand.',
    ],
  },
  {
    title: 'Integrity',
    icon: 'check',
    points: [
      'KYC before going online.',
      'Honest pricing — no hidden fees.',
      'Accountable Safety desk.',
    ],
  },
  {
    title: 'Growth',
    icon: 'up',
    points: [
      'Addis first, more cities next.',
      'New ride options as demand grows.',
      'Tools that scale with drivers.',
    ],
  },
  {
    title: 'Diversity',
    icon: 'venn',
    points: [
      'Rides for every neighborhood.',
      'Drivers from across the city.',
      'Inclusive access to mobility.',
    ],
  },
]

function ValueIcon({ kind }: { kind: string }) {
  return (
    <svg viewBox="0 0 64 64" className="value-icon" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="none" stroke="#333" strokeWidth="1.5" />
      {kind === 'user' && (
        <>
          <circle cx="28" cy="26" r="8" fill="none" stroke="#333" strokeWidth="1.5" />
          <path d="M14 48c4-10 24-10 28 0" fill="none" stroke="#333" strokeWidth="1.5" />
          <path d="M42 22h10M47 17v10" stroke="#333" strokeWidth="1.5" />
        </>
      )}
      {kind === 'chart' && (
        <>
          <path d="M18 44V28M28 44V22M38 44V30M48 44V18" stroke="#333" strokeWidth="2" />
          <path d="M16 18l34 0" stroke="#333" strokeWidth="1.5" opacity="0.4" />
          <path d="M42 20l6-4 4 8" fill="none" stroke="#ff7f41" strokeWidth="1.5" />
        </>
      )}
      {kind === 'hand' && (
        <>
          <path d="M20 36c4-6 12-8 18-4 4 3 8 2 10-1" fill="none" stroke="#333" strokeWidth="1.5" />
          <path d="M18 40c6 8 22 8 28 0" fill="none" stroke="#333" strokeWidth="1.5" />
        </>
      )}
      {kind === 'check' && (
        <>
          <circle cx="32" cy="28" r="8" fill="none" stroke="#333" strokeWidth="1.5" />
          <path d="M18 48c4-10 24-10 28 0" fill="none" stroke="#333" strokeWidth="1.5" />
          <path d="M44 20l4 4 8-8" fill="none" stroke="#ff7f41" strokeWidth="1.8" />
        </>
      )}
      {kind === 'up' && (
        <>
          <path d="M18 42l10-10 8 6 12-14" fill="none" stroke="#333" strokeWidth="1.8" />
          <path d="M40 24h12v12" fill="none" stroke="#ff7f41" strokeWidth="1.5" />
        </>
      )}
      {kind === 'venn' && (
        <>
          <circle cx="26" cy="30" r="12" fill="none" stroke="#333" strokeWidth="1.5" />
          <circle cx="38" cy="30" r="12" fill="none" stroke="#333" strokeWidth="1.5" />
          <circle cx="32" cy="40" r="12" fill="none" stroke="#333" strokeWidth="1.5" />
        </>
      )}
    </svg>
  )
}

export function AboutSections() {
  return (
    <>
      <section id="about" className="about-hero">
        <img
          className="about-hero-photo"
          src="/media/photos/about-interior.jpg"
          alt=""
          aria-hidden="true"
        />
        <div className="about-hero-scrim" aria-hidden="true" />
        <div className="about-hero-ring">
          <h2>About us</h2>
          <div className="about-hero-line" />
          <p>
            More Than a Journey
            <br />
            Mobility for Ethiopia
          </p>
        </div>
      </section>

      <section className="about-split">
        <div className="about-split-visual">
          <img
            src="/media/photos/about-ev.jpg"
            alt="Family with an electric car in the city"
            className="about-split-photo"
          />
        </div>
        <div className="about-split-copy">
          <h3>About Us</h3>
          <p>
            Joy Ride is a mobility platform for Ethiopia — ride-hailing for passengers, a separate
            Driver app, and Admin web for live operations. We connect people who need a ride with
            verified drivers, with clear ETB fares and safety tools on every trip.
          </p>
          <p>
            From Addis Ababa outward, we build technology that makes city travel faster, fairer, and
            more accessible — Telebirr and CBE Birr payouts, trip sharing, SOS, and Call 112.
          </p>
        </div>
      </section>

      <section id="mission" className="mission-panel">
        <img
          className="mission-photo"
          src="/media/photos/mission-skyline.jpg"
          alt=""
          aria-hidden="true"
        />
        <div className="mission-photo-fade" aria-hidden="true" />
        <div className="mission-card">
          <h3>Mission</h3>
          <p className="mission-tag">To build a better journey</p>
          <h3 className="mt-8">Vision</h3>
          <p className="mission-tag">To become:</p>
          <ul>
            <li>Ethiopia’s trusted one-stop ride platform</li>
            <li>The leading operator of verified driver networks in Addis</li>
            <li>A leader in safe, smart urban mobility</li>
            <li>A partner in the next chapter of transportation here</li>
          </ul>
        </div>
      </section>

      <section id="values" className="values-hero">
        <video
          className="values-hero-photo"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        >
          <source src="/media/hero-road.mp4" type="video/mp4" />
        </video>
        <div className="about-hero-scrim" aria-hidden="true" />
        <div className="about-hero-ring">
          <h2>Joy Ride Values</h2>
          <p className="mt-4 max-w-sm text-[14px] leading-6 text-white/90">
            To become a leader in the revolution in transportation for Ethiopia.
          </p>
        </div>
      </section>

      <section className="hex-panel">
        <div className="hex-network" aria-hidden="true" />
        <div className="hex-cluster">
          <div className="hex-row">
            <div className="hex">{valuesHex[0]}</div>
          </div>
          <div className="hex-row">
            <div className="hex">{valuesHex[1]}</div>
            <div className="hex">{valuesHex[2]}</div>
          </div>
          <div className="hex-row">
            <div className="hex">{valuesHex[3]}</div>
            <div className="hex">{valuesHex[4]}</div>
            <div className="hex">{valuesHex[5]}</div>
          </div>
        </div>
      </section>

      <section className="interpret-panel">
        <div className="shell">
          <h2 className="interpret-title">Interpretation of Values</h2>
          <div className="interpret-grid">
            {interpretations.map((item) => (
              <div key={item.title} className="interpret-item">
                <ValueIcon kind={item.icon} />
                <h3>{item.title}</h3>
                <ol>
                  {item.points.map((p, i) => (
                    <li key={p}>
                      {i + 1}. {p}
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
