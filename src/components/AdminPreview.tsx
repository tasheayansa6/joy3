import { useState } from 'react'

type Tab = 'dashboard' | 'rides' | 'drivers' | 'riders' | 'safety' | 'payments' | 'cities' | 'reports' | 'settings'

const nav: { id: Tab; label: string; end?: boolean }[] = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'rides', label: 'Rides' },
  { id: 'drivers', label: 'Drivers' },
  { id: 'riders', label: 'Riders' },
  { id: 'safety', label: 'Safety' },
  { id: 'payments', label: 'Payments' },
  { id: 'cities', label: 'Cities' },
  { id: 'reports', label: 'Reports' },
  { id: 'settings', label: 'Settings' },
]

type Tone = 'ok' | 'warn' | 'bad' | 'info'
type Cell = string | { tone: Tone; label: string }

function StatusBadge({ tone, children }: { tone: Tone; children: string }) {
  return <span className={`jr-admin-badge ${tone}`}>{children}</span>
}

function Kpi({ label, value }: { label: string; value: string }) {
  return (
    <div className="jr-admin-kpi">
      <p>{label}</p>
      <b>{value}</b>
    </div>
  )
}

function AdminTable({ headers, rows }: { headers: string[]; rows: Cell[][] }) {
  return (
    <div className="jr-admin-table-wrap">
      <table className="jr-admin-table">
        <thead>
          <tr>
            {headers.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j}>
                  {typeof cell === 'string' ? cell : <StatusBadge tone={cell.tone}>{cell.label}</StatusBadge>}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const titles: Record<Tab, string> = {
  dashboard: 'Dashboard · Addis Ababa live',
  rides: 'Rides',
  drivers: 'Drivers · KYC queue',
  riders: 'Riders',
  safety: 'Safety & SOS',
  payments: 'Payments · TeleBirr / CBE',
  cities: 'Cities',
  reports: 'Reports',
  settings: 'Settings',
}

function Panel({ tab }: { tab: Tab }) {
  if (tab === 'drivers') {
    return (
      <>
        <div className="jr-admin-kpis">
          <Kpi label="Active drivers" value="1,248" />
          <Kpi label="Online now" value="412" />
          <Kpi label="Pending KYC" value="14" />
          <Kpi label="Avg rating" value="4.92" />
        </div>
        <AdminTable
          headers={['Driver', 'Vehicle', 'City', 'Docs', 'Action']}
          rows={[
            ['Abel Tesfaye', 'Hyundai i10 · AA-8821', 'Addis Ababa', { tone: 'warn', label: 'Insurance' }, 'Review'],
            ['Liya Mekonnen', 'Suzuki Dzire · AA-1102', 'Adama', { tone: 'ok', label: 'Complete' }, 'Approve'],
            ['Henok Alemu', 'Toyota Vitz · AA-3340', 'Addis Ababa', { tone: 'bad', label: 'License expired' }, 'Reject'],
            ['Dawit Kebede', 'Toyota Corolla · AA-4521', 'Addis Ababa', { tone: 'ok', label: 'Complete' }, 'View'],
          ]}
        />
      </>
    )
  }

  if (tab === 'safety') {
    return (
      <>
        <div className="jr-admin-kpis">
          <Kpi label="Live SOS" value="2" />
          <Kpi label="112 called" value="1" />
          <Kpi label="Trip shares today" value="86" />
          <Kpi label="Avg response" value="48s" />
        </div>
        <AdminTable
          headers={['Case', 'Ride', 'Who', 'Type', 'Status']}
          rows={[
            ['SOS-102', '#88418', 'Yonas B. (rider)', 'Panic', { tone: 'bad', label: 'Live · dispatcher' }],
            ['SOS-101', '#88390', 'Hanna T. (driver)', 'Accident', { tone: 'warn', label: 'Follow-up' }],
            ['SOS-099', '#88211', 'Selam B. (rider)', 'Share trip', { tone: 'ok', label: 'Closed' }],
          ]}
        />
        <p className="jr-admin-note">Emergency protocol: Call 112 · keep the trip open · notify trusted contacts.</p>
      </>
    )
  }

  if (tab === 'payments') {
    return (
      <>
        <div className="jr-admin-kpis">
          <Kpi label="Pending payouts" value="ETB 240k" />
          <Kpi label="Failed" value="11" />
          <Kpi label="Refunds today" value="ETB 8.4k" />
          <Kpi label="Take rate" value="18%" />
        </div>
        <AdminTable
          headers={['Driver', 'Amount', 'Rail', 'Status']}
          rows={[
            ['Dawit Kebede', 'ETB 8,640', 'TeleBirr', { tone: 'ok', label: 'Paid' }],
            ['Hanna Tesfaye', 'ETB 5,120', 'CBE Birr', { tone: 'warn', label: 'Queued' }],
            ['Liya Mekonnen', 'ETB 3,400', 'TeleBirr', { tone: 'bad', label: 'Failed' }],
          ]}
        />
      </>
    )
  }

  if (tab === 'riders') {
    return (
      <AdminTable
        headers={['Rider', 'Phone', 'City', 'Trips', 'Status']}
        rows={[
          ['Selam Bekele', '+251 911…', 'Addis', '128', { tone: 'ok', label: 'Active' }],
          ['Kidus Mengistu', '+251 922…', 'Addis', '46', { tone: 'ok', label: 'Active' }],
          ['Meron Girma', '+251 910…', 'Adama', '12', { tone: 'warn', label: 'Review' }],
        ]}
      />
    )
  }

  if (tab === 'cities') {
    return (
      <AdminTable
        headers={['City', 'Drivers', 'Rides today', 'Status']}
        rows={[
          ['Addis Ababa', '980', '2,841', { tone: 'ok', label: 'Live' }],
          ['Adama', '86', '210', { tone: 'ok', label: 'Live' }],
          ['Jimma', '—', '—', { tone: 'warn', label: 'Coming' }],
        ]}
      />
    )
  }

  if (tab === 'reports') {
    return (
      <div className="jr-admin-kpis">
        <Kpi label="NPS" value="62" />
        <Kpi label="Driver hours" value="18.4k" />
        <Kpi label="Airport share" value="11%" />
        <Kpi label="Week vs last" value="+8%" />
      </div>
    )
  }

  if (tab === 'settings') {
    return (
      <div className="jr-admin-kpis">
        <Kpi label="Roles" value="Admin · Safety · Pay" />
        <Kpi label="SOS SLA" value="60 seconds" />
        <Kpi label="KYC SLA" value="24 hours" />
        <Kpi label="City" value="Addis Ababa" />
      </div>
    )
  }

  // dashboard + rides share the live rides table
  return (
    <>
      <div className="jr-admin-kpis">
        <Kpi label="Rides today" value="3,482" />
        <Kpi label="GMV (ETB)" value="1.12M" />
        <Kpi label="Cancel rate" value="6.4%" />
        <Kpi label="SOS open" value="2" />
      </div>
      <AdminTable
        headers={['Ride', 'Rider', 'Driver', 'Route', 'Fare', 'Status']}
        rows={[
          ['#88421', 'Selam B.', 'Dawit K.', 'Bole → Airport', 'ETB 265', { tone: 'info', label: 'En route' }],
          ['#88420', 'Kidus M.', 'Hanna T.', 'CMC → Mexico', 'ETB 210', { tone: 'ok', label: 'Completed' }],
          ['#88419', 'Meron G.', '—', 'Piassa → Sarbet', 'ETB 195', { tone: 'warn', label: 'Matching' }],
          ['#88418', 'Yonas B.', 'Abel S.', 'Kazanchis → Bole', 'ETB 240', { tone: 'bad', label: 'SOS' }],
        ]}
      />
    </>
  )
}

export function AdminPreview() {
  const [tab, setTab] = useState<Tab>('dashboard')

  return (
    <div className="jr-admin" aria-label="Joy Ride Admin web">
      <aside className="jr-admin-side">
        <p className="jr-admin-brand">
          joy ride <span>ADMIN</span>
        </p>
        <nav className="jr-admin-nav" aria-label="Admin">
          {nav.map((item) => (
            <button
              key={item.id}
              type="button"
              className={tab === item.id ? 'on' : ''}
              onClick={() => setTab(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      <div className="jr-admin-main">
        <header className="jr-admin-top">
          <div>
            <b>{titles[tab]}</b>
            <p>Joy Ride Ethiopia PLC · operations</p>
          </div>
          <span className="jr-admin-online">● 412 drivers online</span>
        </header>

        <nav className="jr-admin-mobile-nav" aria-label="Admin sections">
          {nav.map((item) => (
            <button
              key={item.id}
              type="button"
              className={tab === item.id ? 'on' : ''}
              onClick={() => setTab(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="jr-admin-content">
          <Panel tab={tab} />
        </div>
      </div>
    </div>
  )
}
