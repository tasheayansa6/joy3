/** TAXI GO–style phone + green taxi render (Bolt greens) */
export function HeroArt() {
  return (
    <div className="relative mx-auto flex h-[340px] w-full max-w-[420px] items-end justify-center sm:h-[400px]">
      {/* Phone frame */}
      <div className="absolute bottom-8 left-1/2 z-0 w-[200px] -translate-x-[62%] sm:w-[230px]">
        <div className="overflow-hidden rounded-[2rem] border-[6px] border-ink bg-canvas shadow-[0_24px_48px_rgba(47,49,63,0.18)]">
          <div className="flex h-6 items-center justify-center bg-ink">
            <div className="h-2.5 w-16 rounded-full bg-white/20" />
          </div>
          <div className="relative flex h-[280px] flex-col items-center justify-center bg-[#eef8f2] sm:h-[320px]">
            {/* 24hr badge */}
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-[3px] border-dashed border-bolt bg-canvas">
              <svg viewBox="0 0 24 24" className="absolute inset-1 h-[calc(100%-8px)] w-[calc(100%-8px)] text-bolt" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 12a8 8 0 0 1 8-8" opacity="0.5" />
                <path d="M20 12a8 8 0 0 1-8 8" opacity="0.5" />
              </svg>
              <span className="text-[18px] font-extrabold tracking-tight text-ink">24hr</span>
            </div>
            <p className="mt-4 m-0 text-[12px] font-bold uppercase tracking-[0.12em] text-bolt-app">joy ride</p>
          </div>
        </div>
      </div>

      {/* Green taxi + driver emerging from phone */}
      <svg
        viewBox="0 0 420 280"
        className="relative z-10 w-[320px] drop-shadow-[0_20px_32px_rgba(47,49,63,0.2)] sm:w-[380px]"
        aria-hidden="true"
      >
        {/* Ground shadow */}
        <ellipse cx="230" cy="258" rx="130" ry="12" fill="rgba(47,49,63,0.14)" />

        {/* Car body */}
        <path
          d="M48 175c0-8 4-16 12-20l28-14 22-48c6-14 18-22 34-22h96c16 0 28 8 34 22l18 40 48 8c18 4 30 18 30 36v28c0 10-8 18-18 18H66c-10 0-18-8-18-18v-30z"
          fill="#32BB78"
        />
        {/* Hood / roof highlight */}
        <path
          d="M118 95h120c10 0 18 5 22 14l14 32H104l14-32c4-9 12-14 22-14z"
          fill="#5AE1A0"
          opacity="0.55"
        />
        {/* Windows */}
        <path d="M130 108h48l8 28H124l6-28z" fill="#E8F6EF" />
        <path d="M190 108h55l6 28h-69l8-28z" fill="#D4EFDF" />

        {/* Side stripe */}
        <rect x="70" y="168" width="280" height="10" rx="2" fill="#2B8659" opacity="0.35" />

        {/* Door handle */}
        <rect x="195" y="178" width="22" height="5" rx="2" fill="#2F313F" opacity="0.35" />

        {/* Roof light / JOY plate */}
        <rect x="168" y="72" width="56" height="20" rx="4" fill="#2F313F" />
        <text
          x="196"
          y="86"
          textAnchor="middle"
          fill="#fff"
          fontSize="11"
          fontWeight="800"
          fontFamily="Inter,system-ui,sans-serif"
        >
          JOY
        </text>

        {/* Headlight */}
        <ellipse cx="355" cy="188" rx="10" ry="8" fill="#E8F6EF" />
        {/* Taillight */}
        <rect x="58" y="182" width="10" height="14" rx="2" fill="#EB4755" />

        {/* Driver window person */}
        <circle cx="215" cy="128" r="16" fill="#F5D0B0" />
        <ellipse cx="215" cy="122" rx="14" ry="10" fill="#2F313F" />
        <path d="M200 138c4 10 26 10 30 0" fill="#2B8659" />
        {/* Mask hint */}
        <ellipse cx="215" cy="134" rx="10" ry="5" fill="#fff" opacity="0.85" />

        {/* Wheels */}
        <circle cx="120" cy="228" r="28" fill="#2F313F" />
        <circle cx="120" cy="228" r="14" fill="#C5C9D0" />
        <circle cx="120" cy="228" r="5" fill="#2F313F" />
        <circle cx="300" cy="228" r="28" fill="#2F313F" />
        <circle cx="300" cy="228" r="14" fill="#C5C9D0" />
        <circle cx="300" cy="228" r="5" fill="#2F313F" />
      </svg>
    </div>
  )
}
