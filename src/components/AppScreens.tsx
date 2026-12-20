import type { ReactNode } from 'react'

type Screen = {
  id: string
  label: string
  view: 'welcome' | 'signin' | 'home' | 'choose' | 'live' | 'wallet' | 'driverWelcome' | 'online' | 'job' | 'earn' | 'kyc' | 'account'
}

const passenger: Screen[] = [
  { id: 'P01', label: 'Welcome', view: 'welcome' },
  { id: 'P02', label: 'Sign in', view: 'signin' },
  { id: 'P03', label: 'Home', view: 'home' },
  { id: 'P04', label: 'Choose ride', view: 'choose' },
  { id: 'P05', label: 'Trip live', view: 'live' },
  { id: 'P06', label: 'Wallet', view: 'wallet' },
]

const driver: Screen[] = [
  { id: 'D01', label: 'Welcome', view: 'driverWelcome' },
  { id: 'D02', label: 'Online', view: 'online' },
  { id: 'D03', label: 'Incoming', view: 'job' },
  { id: 'D04', label: 'Earnings', view: 'earn' },
  { id: 'D05', label: 'KYC', view: 'kyc' },
  { id: 'D06', label: 'Account', view: 'account' },
]

function StatusBar({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`app-status ${dark ? 'dark' : ''}`}>
      <span>9:41</span>
      <span className="app-notch" />
      <span>●●</span>
    </div>
  )
}

function PhoneFrame({
  id,
  label,
  children,
  dark = false,
}: {
  id: string
  label: string
  children: ReactNode
  dark?: boolean
}) {
  return (
    <figure className="app-frame">
      <figcaption>
        {id} · {label}
      </figcaption>
      <div className={`app-phone ${dark ? 'dark' : ''}`}>
        <StatusBar dark={dark} />
        <div className="app-screen">{children}</div>
      </div>
    </figure>
  )
}

function ScreenBody({ view }: { view: Screen['view'] }) {
  switch (view) {
    case 'welcome':
      return (
        <div className="app-pad">
          <p className="app-logo">joy ride</p>
          <div className="app-hero-block">Passenger · Addis Ababa</div>
          <h3>Your city. Your ride.</h3>
          <p className="app-sub">Book Express or Comfort. Pay with TeleBirr or CBE Birr.</p>
          <div className="app-spacer" />
          <div className="app-btn">Create account</div>
          <div className="app-btn ghost">Sign in</div>
        </div>
      )
    case 'signin':
      return (
        <div className="app-pad">
          <p className="app-logo">joy ride</p>
          <h3>Welcome back</h3>
          <p className="app-sub">Sign in with your Ethiopian mobile number.</p>
          <div className="app-field">
            <span>Mobile</span>
            <b>+251 9XX XXX XXX</b>
          </div>
          <div className="app-field">
            <span>Password</span>
            <b>••••••••</b>
          </div>
          <div className="app-btn">Sign in</div>
        </div>
      )
    case 'home':
      return (
        <div className="app-map-layout">
          <div className="app-map">
            <span className="app-pin" />
          </div>
          <div className="app-sheet">
            <h3>Where to?</h3>
            <div className="app-field tight">
              <b>Current · Bole</b>
            </div>
            <div className="app-field tight muted">Enter destination</div>
            <div className="app-chips">
              <span className="on">Now</span>
              <span>Airport</span>
              <span>Work</span>
            </div>
            <div className="app-btn soft">See ride options</div>
          </div>
        </div>
      )
    case 'choose':
      return (
        <div className="app-map-layout">
          <div className="app-map short">
            <span className="app-pin" />
          </div>
          <div className="app-sheet">
            <p className="app-tiny">Bole → Airport · 12 min</p>
            <div className="app-ride on">
              <div>
                <b>Comfort</b>
                <span>6 min · 4 seats</span>
              </div>
              <strong>ETB 265</strong>
            </div>
            <div className="app-ride">
              <div>
                <b>Express</b>
                <span>ETB 185</span>
              </div>
            </div>
            <div className="app-btn">Confirm Comfort</div>
          </div>
        </div>
      )
    case 'live':
      return (
        <div className="app-map-layout">
          <div className="app-map">
            <span className="app-pin" />
          </div>
          <div className="app-sheet">
            <p className="app-tiny">Driver arriving · 3 min</p>
            <div className="app-driver-row">
              <span className="app-avatar">DK</span>
              <div>
                <b>Dawit K.</b>
                <span>Corolla · AA-4521</span>
              </div>
              <em>4.96</em>
            </div>
            <div className="app-row2">
              <div className="app-btn ghost">Call</div>
              <div className="app-btn ghost">Share</div>
            </div>
            <div className="app-btn danger">SOS</div>
          </div>
        </div>
      )
    case 'wallet':
      return (
        <div className="app-pad">
          <h3>Wallet</h3>
          <p className="app-balance">ETB 420.00</p>
          <div className="app-field">
            <span>TeleBirr</span>
            <b>Linked</b>
          </div>
          <div className="app-field">
            <span>CBE Birr</span>
            <b>Linked</b>
          </div>
          <div className="app-btn">Add money</div>
        </div>
      )
    case 'driverWelcome':
      return (
        <div className="app-pad dark-tone">
          <p className="app-logo light">joy ride · DRIVER</p>
          <div className="app-hero-block driver">Driver · Addis Ababa</div>
          <h3>Earn on your schedule</h3>
          <p className="app-sub">Keep 100% of tips. Cash out to TeleBirr.</p>
          <div className="app-spacer" />
          <div className="app-btn">Apply to drive</div>
        </div>
      )
    case 'online':
      return (
        <div className="app-map-layout dark-tone">
          <div className="app-map dark">
            <span className="app-pin lime" />
          </div>
          <div className="app-sheet dark">
            <div className="app-online-pill">● Online</div>
            <h3>Waiting for jobs</h3>
            <p className="app-sub">Bole · peak demand</p>
            <div className="app-btn ghost">Go offline</div>
          </div>
        </div>
      )
    case 'job':
      return (
        <div className="app-pad dark-tone">
          <p className="app-tiny accent">New request</p>
          <h3>Bole → Airport</h3>
          <p className="app-sub">12 min · Comfort · ETB 265</p>
          <div className="app-row2">
            <div className="app-btn ghost">Decline</div>
            <div className="app-btn">Accept</div>
          </div>
        </div>
      )
    case 'earn':
      return (
        <div className="app-pad dark-tone">
          <h3>Earnings</h3>
          <p className="app-balance">ETB 8,640</p>
          <p className="app-sub">This week · 42 trips</p>
          <div className="app-field dark">
            <span>Tips</span>
            <b>ETB 640</b>
          </div>
          <div className="app-btn">Cash out · TeleBirr</div>
        </div>
      )
    case 'kyc':
      return (
        <div className="app-pad dark-tone">
          <h3>Documents</h3>
          <p className="app-sub">Required before you go online.</p>
          <div className="app-field dark">
            <span>License</span>
            <b className="ok">Verified</b>
          </div>
          <div className="app-field dark">
            <span>Insurance</span>
            <b className="warn">Review</b>
          </div>
          <div className="app-btn">Upload</div>
        </div>
      )
    case 'account':
      return (
        <div className="app-pad dark-tone">
          <div className="app-driver-row">
            <span className="app-avatar">DK</span>
            <div>
              <b>Dawit Kebede</b>
              <span>4.97 · 1,284 trips</span>
            </div>
          </div>
          <div className="app-field dark">
            <span>Vehicle</span>
            <b>Corolla · AA-4521</b>
          </div>
          <div className="app-field dark">
            <span>City</span>
            <b>Addis Ababa</b>
          </div>
        </div>
      )
  }
}

export function PassengerScreens() {
  return (
    <div className="app-rail">
      {passenger.map((s) => (
        <PhoneFrame key={s.id} id={s.id} label={s.label}>
          <ScreenBody view={s.view} />
        </PhoneFrame>
      ))}
    </div>
  )
}

export function DriverScreens() {
  return (
    <div className="app-rail">
      {driver.map((s) => (
        <PhoneFrame key={s.id} id={s.id} label={s.label} dark>
          <ScreenBody view={s.view} />
        </PhoneFrame>
      ))}
    </div>
  )
}
