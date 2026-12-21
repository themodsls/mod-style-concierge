import { useMemo, useState } from 'react'
import { brands } from '../data/brands'
import { PERK_REDEMPTION, spinPerks } from '../data/perks'
import { ReferralReminder } from './ReferralReminder'
import { useConcierge } from '../context/ConciergeContext'

const SIZE = 360
const RADIUS = 168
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

function wrapWheelLabel(label: string) {
  const words = label.split(' ')
  if (label.length <= 11 || words.length === 1) return [label]
  const lines: string[] = []
  let current = ''
  for (const word of words) {
    const next = current ? `${current} ${word}` : word
    if (current && next.length > 11) {
      lines.push(current)
      current = word
    } else {
      current = next
    }
  }
  if (current) lines.push(current)
  return lines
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
        const point = polar(angle, 104)
        const flip = angle > 90 && angle < 270
        return {
          perk,
          point,
          textAngle: flip ? angle + 180 : angle,
          lines: wrapWheelLabel(perk.wheelLabel),
        }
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
    <section className="border-t border-blush pt-8">
      <p className="eyebrow">Guest perk</p>
      <h2 className="mt-2 font-display text-[1.7rem] text-charcoal md:text-[2rem]">
        Spin for Your Perk
      </h2>
      <p className="mt-2 max-w-2xl font-body text-sm text-charcoal/80">
        One spin per guest. Four prizes from The Style Lounge Salon and four from The MOD Medspa.
        Walnut slices are Style Lounge. Brick slices are MOD.
      </p>

      <div className="mt-5 flex flex-col items-center gap-6 lg:flex-row lg:items-start">
        <div className="relative">
          <div className="absolute left-1/2 top-0 z-10 h-0 w-0 -translate-x-1/2 border-l-[10px] border-r-[10px] border-t-[18px] border-l-transparent border-r-transparent border-t-charcoal" />
          <svg
            width={SIZE}
            height={SIZE}
            viewBox={`0 0 ${SIZE} ${SIZE}`}
            className="wheel-spin max-w-full"
            style={{ transform: `rotate(${rotation}deg)` }}
            role="img"
            aria-label="Prize wheel with four Style Lounge prizes and four MOD Medspa prizes"
          >
            {spinPerks.map((perk, index) => (
              <path
                key={perk.id}
                d={slicePath(index, spinPerks.length)}
                fill={perk.brand === 'mod' ? '#a3492f' : '#4a2e1f'}
                stroke="#faf8f5"
                strokeWidth="2"
              />
            ))}
            {labels.map(({ perk, point, textAngle, lines }) => (
              <text
                key={`${perk.id}-label`}
                x={point.x}
                y={point.y}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#faf8f5"
                fontSize="11"
                fontFamily="Josefin Sans, sans-serif"
                transform={`rotate(${textAngle} ${point.x} ${point.y})`}
              >
                {lines.map((line, lineIndex) => (
                  <tspan
                    key={`${perk.id}-${line}`}
                    x={point.x}
                    dy={lineIndex === 0 ? `${-((lines.length - 1) * 0.5)}em` : '1.1em'}
                  >
                    {line}
                  </tspan>
                ))}
                <tspan x={point.x} dy="1.2em" fontSize="9">
                  {perk.brand === 'mod' ? 'MOD' : 'SL'}
                </tspan>
              </text>
            ))}
            <circle cx={CENTER} cy={CENTER} r="30" fill="#1e1d1b" />
            <text
              x={CENTER}
              y={CENTER}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#faf8f5"
              fontSize="11"
              fontFamily="Josefin Sans, sans-serif"
            >
              SPIN
            </text>
          </svg>
        </div>

        <div className="w-full max-w-md">
          <ul className="mb-4 space-y-1 font-body text-sm text-charcoal/80">
            {spinPerks.map((perk) => (
              <li key={`${perk.id}-list`}>
                {perk.title}
                <span className="text-charcoal/55"> · {brands[perk.brand].name}</span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={spin}
            disabled={hasSpun || spinning}
            className="btn-book w-full disabled:opacity-50"
          >
            {spinning ? 'Spinning…' : hasSpun ? 'Perk unlocked' : 'Spin the wheel'}
          </button>

          {spunPerk && (
            <div className="fade-up mt-4 border-t border-blush pt-4">
              <p className="eyebrow">{brands[spunPerk.brand].name}</p>
              <h3 className="mt-3 font-display text-3xl text-charcoal">{spunPerk.title}</h3>
              <p className="mt-2 font-body text-charcoal">
                This perk is for {brands[spunPerk.brand].name}. {spunPerk.detail}
              </p>
              <p className="mt-3 font-nav text-xs uppercase tracking-[0.12em] text-taupe">
                {PERK_REDEMPTION}
              </p>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                <a
                  href={brands[spunPerk.brand].bookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={spunPerk.brand === 'mod' ? 'btn-book' : 'btn-book-teal'}
                  data-track-detail={spunPerk.title}
                >
                  Book on Phorest
                </a>
                <button
                  type="button"
                  onClick={() =>
                    openQr(
                      `Book ${brands[spunPerk.brand].name}`,
                      brands[spunPerk.brand].bookingUrl,
                    )
                  }
                  className="text-link"
                >
                  Scan QR on Phone
                </button>
              </div>
              <ReferralReminder />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
