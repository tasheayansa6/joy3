const cards = [
  {
    id: 'safe',
    title: 'Safe Ride',
    body: 'Your Safety Our Responsibility',
    featured: true,
  },
  {
    id: 'pocket',
    title: 'Pocket Friendly',
    body: 'Clear ETB fares. No surprises.',
    featured: false,
    icon: 'ETB',
  },
  {
    id: 'cashless',
    title: 'Cashless Rides',
    body: 'Telebirr · CBE Birr · Card',
    featured: false,
    icon: 'Pay',
  },
  {
    id: 'share',
    title: 'Share Ride',
    body: 'Live trip link for family',
    featured: false,
    icon: 'Share',
  },
]

export function FeatureCards() {
  return (
    <div className="relative z-20 -mt-6 flex items-stretch gap-3 sm:-mt-10 sm:gap-4">
      <button type="button" className="card-nav hidden shrink-0 self-center sm:inline-flex" aria-label="Previous">
        ‹
      </button>
      <div className="grid flex-1 grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {cards.map((c) => (
          <article key={c.id} className="feature-card">
            <div className={`feature-card-top ${c.featured ? 'featured' : 'soft'}`}>
              {c.featured ? (
                <div className="flex flex-col items-center gap-1">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 shadow-md">
                    <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
                      <circle cx="20" cy="14" r="7" fill="#2F313F" />
                      <path d="M8 34c2-10 22-10 24 0" fill="#32BB78" />
                      <ellipse cx="20" cy="18" rx="5" ry="2.5" fill="#fff" opacity="0.9" />
                    </svg>
                  </div>
                </div>
              ) : (
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-canvas text-[13px] font-extrabold text-bolt-app shadow-sm ring-1 ring-line">
                  {c.icon}
                </div>
              )}
            </div>
            <div className="px-3 py-4 text-center sm:px-4">
              <h3 className="m-0 text-[14px] font-bold tracking-tight text-ink sm:text-[15px]">{c.title}</h3>
              <p className="mt-1.5 m-0 text-[11px] leading-snug text-muted sm:text-[12px]">{c.body}</p>
            </div>
          </article>
        ))}
      </div>
      <button type="button" className="card-nav hidden shrink-0 self-center sm:inline-flex" aria-label="Next">
        ›
      </button>
    </div>
  )
}

/** Small car mark for header logo */
export function LogoMark() {
  return (
    <svg viewBox="0 0 28 20" className="h-5 w-7" aria-hidden="true">
      <path
        d="M2 12h24c1 0 2-1 2-2l-1-3c0-1-1-2-2-2l-4-1-2-3H9L7 4 3 5C2 5 1 6 1 7L0 10c0 1 1 2 2 2z"
        fill="#32BB78"
      />
      <circle cx="7" cy="14" r="3" fill="#2F313F" />
      <circle cx="21" cy="14" r="3" fill="#2F313F" />
      <circle cx="7" cy="14" r="1.2" fill="#C5C9D0" />
      <circle cx="21" cy="14" r="1.2" fill="#C5C9D0" />
    </svg>
  )
}
