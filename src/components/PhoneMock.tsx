/** Decorative phone frame — PeaceRide-style app-first visual */
export function PhoneMock() {
  return (
    <div className="relative mx-auto w-[280px] sm:w-[300px]">
      <div className="absolute -left-16 top-24 z-10 hidden w-44 rounded-2xl border border-line bg-white p-3 shadow-[0_16px_40px_rgba(20,10,18,0.12)] sm:block">
        <p className="m-0 text-[11px] font-extrabold uppercase tracking-[0.08em] text-brand">Live trip</p>
        <p className="mt-1 m-0 text-[14px] font-bold text-ink">Driver found</p>
        <p className="m-0 text-[12px] text-muted">Dawit · AA-4521 · 3 min</p>
      </div>

      <div className="overflow-hidden rounded-[2rem] border-[6px] border-ink bg-soft shadow-[0_30px_80px_rgba(130,0,118,0.28)]">
        <div className="flex h-7 items-end justify-between bg-white px-5 pb-1 text-[11px] font-bold">
          <span>9:41</span>
          <span className="h-4 w-20 rounded-full bg-ink/90" />
          <span>●●●</span>
        </div>
        <div className="relative h-[420px] bg-[linear-gradient(#e8e2e5_1px,transparent_1px)_0_0/32px_32px,linear-gradient(90deg,#e8e2e5_1px,transparent_1px)_0_0/32px_32px,#ede8eb]">
          <div className="absolute left-1/2 top-[42%] h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_0_10px_rgba(255,0,191,0.22)]" />
          <div className="absolute inset-x-0 bottom-0 rounded-t-3xl bg-white p-4 shadow-[0_-12px_40px_rgba(20,10,18,0.1)]">
            <p className="m-0 text-[20px] font-extrabold tracking-tight text-ink">Where to?</p>
            <div className="mt-3 rounded-xl bg-soft px-3 py-3 text-[13px] font-semibold text-ink">
              Current · Bole Medhanialem
            </div>
            <div className="mt-2 rounded-xl bg-soft px-3 py-3 text-[13px] text-muted">
              Enter destination
            </div>
            <div className="mt-3 flex gap-2">
              <span className="rounded-full bg-ink px-3 py-1.5 text-[11px] font-bold text-white">Now</span>
              <span className="rounded-full bg-soft px-3 py-1.5 text-[11px] font-bold text-brand">Airport</span>
              <span className="rounded-full bg-soft px-3 py-1.5 text-[11px] font-bold text-brand">Work</span>
            </div>
            <button type="button" className="btn-brand mt-4 w-full !h-11 !text-[14px]">
              See ride options
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
