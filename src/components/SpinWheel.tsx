import { useMemo, useState } from 'react'
import { brands } from '../data/brands'
import { PERK_REDEMPTION, spinPerks } from '../data/perks'
import { useConcierge } from '../context/ConciergeContext'

const SIZE = 320
const RADIUS = 150
const CENTER = SIZE / 2

function polar(angle: number, radius: number) {
  const rad = ((angle - 90) * Math.PI) / 180
  return {
    x: CENTER + radius * Math.cos(rad),
    y: CENTER + radius * Math.sin(rad),
  }
}

function slicePath(index: number, total: number) {
  const start = (index * 360) / total
  const end = ((index + 1) * 360) / total
  const a = polar(start, RADIUS)
  const b = polar(end, RADIUS)
  return `M ${CENTER} ${CENTER} L ${a.x} ${a.y} A ${RADIUS} ${RADIUS} 0 0 1 ${b.x} ${b.y} Z`
}

export function SpinWheel() {
  const { hasSpun, spunPerk, setSpunPerk, openQr } = useConcierge()
  const [rotation, setRotation] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const slice = 360 / spinPerks.length

  const labels = useMemo(
    () =>
      spinPerks.map((perk, index) => {
        const angle = index * slice + slice / 2
        const point = polar(angle, 92)
        return { perk, angle, point }
      }),
    [slice],
  )

  const spin = () => {
    if (hasSpun || spinning) return
    const winner = Math.floor(Math.random() * spinPerks.length)
    const extra = 5 * 360
    const target = extra + (360 - (winner * slice + slice / 2))
    setSpinning(true)
    setRotation((current) => current + target)
    window.setTimeout(() => {
      setSpunPerk(spinPerks[winner])
      setSpinning(false)
    }, 4600)
  }

  return (
    <section className="border border-nude bg-ivory p-4 md:p-6">
      <p className="font-nav text-xs uppercase tracking-[0.2em] text-gold">Sister-brand perk</p>
      <h2 className="mt-1 font-display text-3xl text-charcoal md:text-4xl">
        Spin for Your Sister-Brand Perk
      </h2>
      <p className="mt-2 max-w-2xl font-body text-sm text-charcoal/80">
        One spin per guest. Slices alternate The MOD Medspa and The Style Lounge Salon.
      </p>

      <div className="mt-5 flex flex-col items-center gap-6 lg:flex-row lg:items-start">
        <div className="relative">
          <div className="absolute left-1/2 top-0 z-10 h-0 w-0 -translate-x-1/2 border-l-[10px] border-r-[10px] border-t-[18px] border-l-transparent border-r-transparent border-t-gold" />
          <svg
            width={SIZE}
            height={SIZE}
            viewBox={`0 0 ${SIZE} ${SIZE}`}
            className="wheel-spin max-w-full"
            style={{ transform: `rotate(${rotation}deg)` }}
          >
            {spinPerks.map((perk, index) => (
              <path
                key={perk.id}
                d={slicePath(index, spinPerks.length)}
                fill={perk.brand === 'mod' ? '#DDC0AF' : '#B3D9D2'}
                stroke="#FCF8F5"
                strokeWidth="2"
              />
            ))}
            {labels.map(({ perk, angle, point }) => (
              <text
                key={`${perk.id}-label`}
                x={point.x}
                y={point.y}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#373938"
                fontSize="11"
                fontFamily="Josefin Sans, sans-serif"
                transform={`rotate(${angle} ${point.x} ${point.y})`}
              >
                {perk.brand === 'mod' ? 'MOD' : 'SL'}
              </text>
            ))}
            <circle cx={CENTER} cy={CENTER} r="28" fill="#373938" />
            <text
              x={CENTER}
              y={CENTER}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#FCF8F5"
              fontSize="11"
              fontFamily="Josefin Sans, sans-serif"
            >
              SPIN
            </text>
          </svg>
        </div>

        <div className="w-full max-w-md">
          <button
            type="button"
            onClick={spin}
            disabled={hasSpun || spinning}
            className="tap w-full border border-charcoal bg-charcoal font-nav text-sm uppercase tracking-[0.18em] text-cream disabled:opacity-50"
          >
            {spinning ? 'Spinning…' : hasSpun ? 'Perk unlocked' : 'Spin the wheel'}
          </button>

          {spunPerk && (
            <div className="fade-up mt-4 border border-nude bg-cream p-4">
              <span
                className={`px-2 py-1 font-nav text-[11px] uppercase tracking-[0.16em] ${
                  spunPerk.brand === 'mod' ? 'bg-nude' : 'bg-mint'
                }`}
              >
                {brands[spunPerk.brand].shortName}
              </span>
              <h3 className="mt-3 font-display text-3xl text-charcoal">{spunPerk.title}</h3>
              <p className="mt-2 font-body text-charcoal">{spunPerk.detail}</p>
              <p className="mt-3 font-nav text-xs uppercase tracking-[0.12em] text-gold">
                {PERK_REDEMPTION}
              </p>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                <a
                  href={brands[spunPerk.brand].bookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="tap flex items-center justify-center bg-charcoal font-nav text-xs uppercase tracking-[0.14em] text-cream"
                >
                  Book on Phorest
                </a>
                <button
                  type="button"
                  onClick={() =>
                    openQr(
                      `Book ${brands[spunPerk.brand].shortName}`,
                      brands[spunPerk.brand].bookingUrl,
                    )
                  }
                  className="tap border border-tan font-nav text-xs uppercase tracking-[0.14em]"
                >
                  Scan QR on Phone
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
