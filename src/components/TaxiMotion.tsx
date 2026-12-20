/** Circular taxi photo + motion rings (DiDi-style center) */
export function TaxiMotionCircle({
  size = 'lg',
  label = 'joy ride',
  src = '/media/photos/taxi-yellow.jpg',
}: {
  size?: 'lg' | 'md'
  label?: string
  src?: string
}) {
  const dim = size === 'lg' ? 'min(340px, 72vw)' : 'min(280px, 60vw)'
  return (
    <div className="taxi-orb" style={{ width: dim, height: dim }}>
      <div className="taxi-orb-spin" aria-hidden="true">
        <svg viewBox="0 0 200 200" className="h-full w-full">
          <circle cx="100" cy="100" r="92" fill="none" stroke="#ececec" strokeWidth="1" />
          <circle
            cx="100"
            cy="100"
            r="78"
            fill="none"
            stroke="#ff7f41"
            strokeWidth="1.2"
            strokeDasharray="6 10"
            className="taxi-orb-dash"
          />
        </svg>
      </div>
      <div className="taxi-orb-photo-wrap">
        <img src={src} alt="" className="taxi-orb-photo" />
      </div>
      <p className="taxi-orb-label">{label}</p>
    </div>
  )
}

/** Giant faint rotating ring behind carousels */
export function TaxiBgRing() {
  return (
    <div className="taxi-bg-ring" aria-hidden="true">
      <svg viewBox="0 0 600 600" className="h-full w-full">
        <circle cx="300" cy="300" r="260" fill="none" stroke="#dedede" strokeWidth="1" />
        <circle
          cx="300"
          cy="300"
          r="220"
          fill="none"
          stroke="#ececec"
          strokeWidth="1"
          strokeDasharray="4 14"
          className="taxi-bg-dash"
        />
        <g className="taxi-bg-orbit">
          <circle cx="300" cy="40" r="5" fill="#ff7f41" opacity="0.55" />
          <circle cx="560" cy="300" r="4" fill="#ff7f41" opacity="0.35" />
          <circle cx="300" cy="560" r="5" fill="#ff7f41" opacity="0.45" />
          <circle cx="40" cy="300" r="4" fill="#ff7f41" opacity="0.3" />
        </g>
      </svg>
    </div>
  )
}
